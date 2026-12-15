"""Upload the tracker's films and audio to the Cloudflare Pages site kid-films (15 Dec 2026).

GitHub Pages allows 1 GB and the media is ~5.5 GB, so the media lives on Cloudflare and the site loads it
from MEDIA_BASE (index.html). Media files are git-ignored: they stay in this folder, where every pipeline
writes them, and this script is the only way they go live.

    python media_sync.py            # upload what changed (also run by .git/hooks/pre-push before every push)
    python media_sync.py --dry      # list what would be uploaded

Only media in use is uploaded: a file whose name appears in the site's code/data (or a qi/au sound).
A replaced film keeps its file name, so the old version is simply overwritten, never kept.
Files over Cloudflare's 25 MB limit are re-encoded to ~23 MB in the staging folder (the original stays).
Credentials: CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID in Documents/TALENT FLOW agents/.env (personal account).
"""
import json, os, re, shutil, subprocess, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STAGE = ROOT.parent / "kid-films-stage"          # hard links (no extra disk) + re-encoded big files
PROJECT = "kid-films"
ENV = Path.home() / "Documents" / "TALENT FLOW agents" / ".env"
MEDIA_RE = re.compile(r"\.(mp4|webm|mp3|m4a|wav|ogg)$", re.I)
MAX = 25 * 1024 * 1024
SKIP_DIRS = {".git", "node_modules", "_gen"}

# Cloudflare Pages ignores Range requests (always 200 + the whole file); Safari on iPhone/iPad will not play
# video without 206 answers. This worker slices the static file itself.
WORKER = """const SIZES = __SIZES__;
export default {
  async fetch(req, env) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405 });
    const res = await env.ASSETS.fetch(new Request(req.url, { method: 'GET' }));
    const h = new Headers(res.headers);
    h.set('Access-Control-Allow-Origin', '*'); h.set('Accept-Ranges', 'bytes'); h.set('Cache-Control', 'public, max-age=300');
    const total = SIZES[decodeURIComponent(new URL(req.url).pathname).slice(1)] || Number(res.headers.get('Content-Length')) || 0;
    const m = /^bytes=(\\d*)-(\\d*)$/.exec((req.headers.get('Range') || '').trim());
    if (!res.ok || !m || !total || (m[1] === '' && m[2] === '')) {
      if (req.method === 'HEAD') { if (res.body) res.body.cancel(); return new Response(null, { status: res.status, headers: h }); }
      return new Response(res.body, { status: res.status, headers: h });
    }
    let start, end;
    if (m[1] === '') { start = Math.max(0, total - Number(m[2])); end = total - 1; }
    else { start = Number(m[1]); end = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1); }
    if (start > end || start >= total) {
      if (res.body) res.body.cancel(); h.set('Content-Range', `bytes */${total}`);
      return new Response(null, { status: 416, headers: h });
    }
    const len = end - start + 1;
    h.set('Content-Range', `bytes ${start}-${end}/${total}`); h.set('Content-Length', String(len));
    if (req.method === 'HEAD') { res.body.cancel(); return new Response(null, { status: 206, headers: h }); }
    let pos = 0;
    const cut = new TransformStream({
      transform(chunk, ctl) {
        const s = pos, e = pos + chunk.byteLength; pos = e;
        if (e > start && s <= end) ctl.enqueue(chunk.subarray(Math.max(0, start - s), Math.min(chunk.byteLength, end + 1 - s)));
        if (e > end) ctl.terminate();
      }
    });
    const { readable, writable } = new FixedLengthStream(len);
    res.body.pipeThrough(cut).pipeTo(writable).catch(() => {});
    return new Response(readable, { status: 206, headers: h });
  }
};
"""


def media_in_use():
    # the COMMITTED code decides (HEAD = what is being pushed): unreviewed school units sit in the same folders
    git = lambda *a: subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
                                    errors="ignore", check=True).stdout
    names = [f for f in git("ls-files").split("\n") if f.endswith((".html", ".js"))]
    code = "\n".join(git("show", f"HEAD:{f}") for f in names)
    out = []
    for p in ROOT.rglob("*"):
        if not p.is_file() or not MEDIA_RE.search(p.name) or SKIP_DIRS & set(p.relative_to(ROOT).parts):
            continue
        rel = p.relative_to(ROOT).as_posix()
        if rel.startswith("qi/au/") or p.name in code:
            out.append(rel)
    return sorted(out)


def shrink(src, dst):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)],
                               capture_output=True, text=True, check=True).stdout.strip())
    vk = int(23 * 1024 * 1024 * 8 / dur / 1000) - 160          # kbit/s for video, leaving 128k audio + margin
    tmp = dst.with_suffix(".tmp.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-c:v", "libx264", "-preset", "medium",
                    "-b:v", f"{vk}k", "-maxrate", f"{vk * 2}k", "-bufsize", f"{vk * 2}k", "-c:a", "aac", "-b:a", "128k",
                    "-movflags", "+faststart", str(tmp)], check=True)
    if tmp.stat().st_size >= MAX:
        raise SystemExit(f"still too big after re-encode: {src}")
    tmp.replace(dst)


def build_stage(files):
    keep = set()
    for rel in files:
        src, dst = ROOT / rel, STAGE / rel
        keep.add(dst)
        dst.parent.mkdir(parents=True, exist_ok=True)
        big = src.stat().st_size >= MAX
        if dst.exists():
            if big and dst.stat().st_mtime >= src.stat().st_mtime and dst.stat().st_size < MAX:
                continue                                        # already re-encoded from this version
            if not big and os.path.samefile(src, dst):
                continue                                        # same hard link = same file
            dst.unlink()
        if big:
            print("re-encoding (over 25 MB):", rel, flush=True)
            shrink(src, dst)
        else:
            try:
                os.link(src, dst)
            except OSError:
                shutil.copy2(src, dst)
    for p in list(STAGE.rglob("*")):                            # drop files no longer in use
        if p.is_file() and p not in keep and p.name not in ("_headers", "_worker.js"):
            p.unlink()
    sizes = {p.relative_to(STAGE).as_posix(): p.stat().st_size for p in STAGE.rglob("*") if p.is_file() and MEDIA_RE.search(p.name)}
    (STAGE / "_worker.js").write_text(WORKER.replace("__SIZES__", json.dumps(sizes, separators=(",", ":"))), encoding="utf-8")
    (STAGE / "_headers").write_text("/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=300\n")


def main():
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    files = media_in_use()
    size = sum((ROOT / f).stat().st_size for f in files)
    print(f"{len(files)} media files in use, {size / 1e9:.2f} GB", flush=True)
    if "--dry" in sys.argv:
        return
    build_stage(files)
    env = dict(os.environ)
    for line in ENV.read_text(encoding="utf-8").splitlines():
        m = re.match(r"\s*(CLOUDFLARE_API_TOKEN|CLOUDFLARE_ACCOUNT_ID)\s*=\s*(.+?)\s*$", line)
        if m:
            env[m.group(1)] = m.group(2).strip("'\"")
    t = time.time()
    npx = shutil.which("npx") or "npx"
    r = subprocess.run([npx, "-y", "wrangler@4", "pages", "deploy", str(STAGE), "--project-name", PROJECT,
                        "--branch", "main", "--commit-dirty=true"], env=env, text=True, encoding="utf-8", errors="replace", capture_output=True)
    print((r.stdout + r.stderr).strip()[-1500:])
    if r.returncode:
        raise SystemExit("media upload FAILED - not pushing")
    print(f"media live on https://{PROJECT}.pages.dev in {time.time() - t:.0f}s")


if __name__ == "__main__":
    main()
