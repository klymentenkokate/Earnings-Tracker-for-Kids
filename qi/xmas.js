// KLAXON DE NAVIDAD (24 Dec 2026) - family team game on one screen, on top of the Klaxon Quiz look and sounds (qi.js).
// Two teams answer by holding up fingers after 3-2-1; the obvious wrong answer sets off the klaxon (-10), the truth is +10.
// One x2 snowflake per team, the last question counts double. No money. A child plays: questions are only about snow,
// songs, animals, lights and food - never about who brings the presents or whether anything at Christmas is real.
const XM_Q = [   // o = [right, trap, other, other]; the order on screen is shuffled
  { e: '❄️', q: '¿Cuántas puntas tiene normalmente un copo de nieve?', en: 'How many points does a snowflake normally have?',
    o: ['6', '8', '5', '12'],
    f: 'El agua se congela formando hexágonos, por eso los copos tienen seis lados o seis puntas. ¡Los copos de papel con ocho puntas están mal hechos!', fe: 'Water freezes in hexagons, so snowflakes have six sides or six arms.' },
  { e: '🌺', q: 'En la flor de Pascua, ¿qué son esas partes rojas tan grandes?', en: 'What are the big red parts of a poinsettia?',
    o: ['Hojas', 'Pétalos', 'Frutos', 'Raíces'],
    f: 'Son hojas que se vuelven rojas. Las flores de verdad son las bolitas amarillas diminutas del centro.', fe: 'They are leaves that turn red. The real flowers are the tiny yellow bits in the middle.' },
  { e: '🚀', q: '¿Qué canción tocaron unos astronautas en el espacio en diciembre de 1965?', en: 'Which song did astronauts play in space in December 1965?',
    o: ['Jingle Bells', 'Noche de Paz', 'Cumpleaños feliz', 'Estrellita, ¿dónde estás?'],
    f: 'La tocaron en la nave Gemini 6 con una armónica y unos cascabeles que habían llevado a escondidas. ¡Fue el primer concierto en el espacio!', fe: 'They played it aboard Gemini 6 on a harmonica and small bells they had smuggled on board.' },
  { e: '🦌', q: '¿De qué color brillan los ojos de un reno en invierno?', en: 'What colour do a reindeer\'s eyes shine in winter?',
    o: ['Azules', 'Dorados', 'Rojos', 'Verdes'],
    f: 'En verano brillan dorados, pero en invierno el fondo del ojo cambia a azul. Así ven mejor en la oscuridad del Ártico.', fe: 'They shine gold in summer, but the back of the eye turns blue in winter, which helps them see in the Arctic dark.' },
  { e: '🎸', q: '¿En qué idioma se escribió «Noche de Paz»?', en: 'In which language was "Silent Night" written?',
    o: ['Alemán', 'Inglés', 'Español', 'Latín'],
    f: 'Se cantó por primera vez en un pueblo de Austria el 24 de diciembre de 1818. ¡Y la acompañaron con una guitarra!', fe: 'It was first sung in an Austrian village on 24 December 1818, with a guitar.' },
  { e: '🍗', q: '¿Qué cenan muchas familias de Japón en Navidad?', en: 'What do many families in Japan eat at Christmas?',
    o: ['Pollo frito', 'Sushi', 'Pavo relleno', 'Sopa de fideos'],
    f: 'Es una costumbre desde los años 70. Mucha gente encarga su cubo de pollo frito con semanas de antelación.', fe: 'It has been a custom since the 1970s. Many people order their bucket of fried chicken weeks ahead.' },
  { e: '🏝️', q: 'En el mapa hay una isla que se llama Isla de Navidad. ¿Por qué animal es famosa?', en: 'There is an island called Christmas Island. Which animal is it famous for?',
    o: ['Cangrejos rojos', 'Renos', 'Pingüinos', 'Osos polares'],
    f: 'Está en el océano Índico y hace calor todo el año. Millones de cangrejos rojos cruzan la isla hacia el mar, y hasta hay puentes para ellos.', fe: 'It is in the warm Indian Ocean. Millions of red crabs march to the sea, and they even have their own bridges.' },
  { e: '💡', q: 'En 1882 alguien encendió el primer árbol con luces eléctricas. ¿Quién fue?', en: 'Who lit the first Christmas tree with electric lights, in 1882?',
    o: ['Edward Johnson', 'Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell'],
    f: 'Edward Johnson trabajaba con Edison. Puso 80 bombillas rojas, blancas y azules en su árbol, ¡y además el árbol giraba!', fe: 'Edward Johnson worked with Edison. He put 80 red, white and blue bulbs on a tree that also turned.' },
  { e: '🕷️', q: 'En Ucrania, ¿qué adorno del árbol de Navidad da buena suerte?', en: 'Which Christmas tree decoration brings good luck in Ukraine?',
    o: ['Una araña', 'Una campana', 'Una herradura', 'Un gato'],
    f: 'Se cuelgan arañitas y telarañas brillantes. Un cuento habla de una familia pobre que se despertó con el árbol cubierto de telarañas de plata.', fe: 'People hang sparkly little spiders and webs, after a folk tale about a tree covered in silver webs.' },
  { e: '⛄', q: 'En 2008 un pueblo hizo una mujer de nieve gigante llamada Olympia. ¿Cuánto medía?', en: 'In 2008 a town built a giant snowwoman called Olympia. How tall was she?',
    o: ['37 metros', '10 metros', '18 metros', '95 metros'],
    f: '¡Como un edificio de doce pisos! La hicieron en Bethel, en Estados Unidos. Tenía árboles por brazos y esquís por pestañas.', fe: 'As tall as a twelve-storey building! She had trees for arms and skis for eyelashes.' },
  { e: '🔔', q: '¿Cuántas veces dice «Christmas» la letra original de «Jingle Bells»?', en: 'How many times do the original words of "Jingle Bells" say "Christmas"?',
    o: ['Ninguna', 'Más de diez', 'Una', 'Cinco'],
    f: '¡Cantadla y comprobadlo! Solo habla de ir en trineo por la nieve, de cascabeles y de reírse mucho.', fe: 'Sing it and check! It is only about a sleigh ride, bells and laughing.' },
  { e: '🎁', q: 'En la canción «Los doce días de Navidad» el primer día llega 1 regalo, el segundo 1 + 2, el tercero 1 + 2 + 3… ¿Cuántos regalos hay en total?', en: 'In "The Twelve Days of Christmas", how many gifts are there in total after all twelve days?',
    o: ['364', '78', '144', '12'],
    f: '78 son solo los del último día. Si sumas los doce días salen 364: ¡casi uno para cada día del año!', fe: '78 is only the last day. Add up all twelve days and you get 364, almost one for each day of the year.' },
];
const XM_Q2 = [   // game 2, same shape
  { e: '🌲', q: '¿Cuántos años suele tener un árbol de Navidad de dos metros?', en: 'How old is a two-metre Christmas tree, usually?',
    o: ['Unos 8 años', '1 año', '3 años', 'Unos 50 años'],
    f: 'Un abeto crece despacio, más o menos lo que mide una regla cada año. ¡Tu árbol puede tener casi tu edad!', fe: 'Fir trees grow slowly, roughly a ruler\'s length a year. Your tree may be almost as old as you!' },
  { e: '🌰', q: '¿Qué hace una piña de pino si la metes en agua?', en: 'What does a pine cone do if you put it in water?',
    o: ['Se cierra', 'Se abre', 'Cambia a verde', 'Nada'],
    f: 'Mojada se cierra y seca se abre. Así protege sus semillas de la lluvia y las suelta cuando hace buen tiempo. ¡Probadlo en casa!', fe: 'Wet cones close and dry cones open, so the seeds stay safe in the rain and fly out in dry weather. Try it!' },
  { e: '🍇', q: 'En Nochevieja, ¿cuánto tiempo tienes para comerte las doce uvas?', en: 'On New Year\'s Eve in Spain, how long do you have to eat the twelve grapes?',
    o: ['36 segundos', '12 segundos', '60 segundos', '2 minutos'],
    f: 'El reloj de la Puerta del Sol da una campanada cada tres segundos. Doce por tres: ¡36!', fe: 'The clock in Madrid\'s Puerta del Sol strikes every three seconds. Twelve times three is 36.' },
  { e: '🌨️', q: 'En un montón de nieve recién caída, ¿cuánto es aire?', en: 'How much of a pile of fresh snow is air?',
    o: ['Casi todo', 'Casi nada', 'La mitad', 'Un cuarto'],
    f: 'Hasta un 90 % puede ser aire atrapado entre los copos. Por eso abriga tanto que algunos animales duermen debajo de la nieve.', fe: 'Up to 90% can be air trapped between the flakes. That is why snow keeps heat in and some animals sleep under it.' },
  { e: '🌿', q: '¿Dónde crece el muérdago?', en: 'Where does mistletoe grow?',
    o: ['Encima de otros árboles', 'En el suelo del bosque', 'Dentro de los ríos', 'En cuevas'],
    f: 'Clava sus raíces en una rama y le roba el agua al árbol. Los pájaros lo llevan de árbol en árbol, porque sus semillas son muy pegajosas.', fe: 'It pushes its roots into a branch and takes the tree\'s water. Birds spread its very sticky seeds.' },
  { e: '⚽', q: 'Si nieva durante un partido, ¿qué color de balón se usa muchas veces?', en: 'If it snows during a football match, what colour ball is often used?',
    o: ['Naranja', 'Blanco', 'Azul', 'Negro'],
    f: 'Un balón blanco sobre la nieve casi desaparece. El naranja se ve enseguida desde todo el campo.', fe: 'A white ball almost disappears on snow. An orange one is easy to spot from anywhere on the pitch.' },
  { e: '🎶', q: 'Hace 500 años, ¿de qué hablaban muchos villancicos?', en: '500 years ago, what were many Spanish "villancicos" about?',
    o: ['Del amor y la vida del campo', 'De la Navidad', 'De piratas', 'De batallas en el mar'],
    f: 'Eran canciones de la gente de las villas, los pueblos. De ahí viene la palabra. Más tarde se quedaron con la Navidad.', fe: 'They were songs of village people, which is where the word comes from. Later they became Christmas songs.' },
  { e: '🌳', q: 'Cada año llega a Londres un árbol gigante de regalo. ¿Qué país lo envía?', en: 'Every year London is given a giant Christmas tree. Which country sends it?',
    o: ['Noruega', 'Inglaterra', 'Canadá', 'Finlandia'],
    f: 'La ciudad de Oslo lo envía desde 1947 para dar las gracias por la ayuda durante la guerra. Se pone en Trafalgar Square.', fe: 'The city of Oslo has sent it since 1947 as a thank-you for help during the war. It stands in Trafalgar Square.' },
  { e: '🪶', q: 'Hace más de cien años ya había árboles de Navidad artificiales. ¿De qué eran?', en: 'What were artificial Christmas trees made of more than 100 years ago?',
    o: ['Plumas de ganso', 'Plástico', 'Papel', 'Lana'],
    f: 'En Alemania teñían plumas de ganso de verde y las ataban a ramas de alambre. ¡Parecían abetos de verdad!', fe: 'In Germany people dyed goose feathers green and tied them to wire branches.' },
  { e: '🍫', q: '¿Cómo tomaban el chocolate los aztecas?', en: 'How did the Aztecs drink their chocolate?',
    o: ['Amargo y con chile', 'Caliente y con azúcar', 'Con leche y miel', 'Con nata'],
    f: 'Era una bebida amarga, con mucha espuma y a veces picante. El azúcar se lo añadieron después en Europa.', fe: 'It was a bitter, frothy and sometimes spicy drink. Sugar was added later in Europe.' },
  { e: '🎆', q: '¿Qué país celebra primero el Año Nuevo?', en: 'Which country celebrates New Year first?',
    o: ['Kiribati', 'Australia', 'Japón', 'España'],
    f: 'Kiribati es un país de islas en el Pacífico. Allí empieza el año 13 horas antes que en Madrid.', fe: 'Kiribati is a country of islands in the Pacific. Its New Year starts 13 hours before Madrid\'s.' },
  { e: '🤗', q: 'Sois seis en la familia y cada uno da un abrazo a cada uno de los demás. ¿Cuántos abrazos hay en total?', en: 'Six people each hug everyone else once. How many hugs is that?',
    o: ['15', '30', '36', '12'],
    f: '5 + 4 + 3 + 2 + 1 = 15. En cada abrazo hay dos personas, así que no se cuenta dos veces. ¡Ahora comprobadlo de verdad!', fe: '5 + 4 + 3 + 2 + 1 = 15. Each hug has two people in it, so it only counts once. Now check it for real!' },
];
const XM_FILMS = { '❄️': 'xm-copos.mp4', '🏝️': 'xm-cangrejos.mp4', '💡': 'xm-luces.mp4', '🚀': 'xm-jingle-bells.mp4', '🦌': 'xm-renos.mp4', '🕷️': 'xm-arana.mp4', '🌰': 'xm-pina.mp4', '⛄': 'xm-olympia.mp4', '🍇': 'xm-uvas.mp4', '⚽': 'xm-balon.mp4', '🎆': 'xm-kiribati.mp4', '🌨️': 'xm-nieve-aire.mp4', '🌺': 'xm-flor-pascua.mp4', '🌿': 'xm-muerdago.mp4', '🎁': 'xm-364.mp4', '🤗': 'xm-abrazos.mp4', '🌲': 'xm-edad-arbol.mp4', '🎸': 'xm-noche-de-paz.mp4', '🍗': 'xm-pollo.mp4', '🔔': 'xm-sin-christmas.mp4', '🎶': 'xm-villancicos.mp4', '🌳': 'xm-londres.mp4', '🪶': 'xm-plumas.mp4', '🍫': 'xm-chocolate.mp4', '🛼': 'xm-patines-caracas.mp4', '🐐': 'xm-cabra-paja.mp4', '🦃': 'xm-pavo.mp4', '🐧': 'xm-pinguino.mp4', '🛁': 'xm-carpa.mp4', '🪘': 'xm-zambomba.mp4', '🐾': 'xm-cuernos.mp4', '🍎': 'xm-manzanas.mp4', '📅': 'xm-etiopia.mp4', '🍯': 'xm-turron.mp4', '🍃': 'xm-abeto.mp4', '💿': 'xm-disco.mp4', '📺': 'xm-pato-suecia.mp4', '🥣': 'xm-almendra.mp4', '🫣': 'xm-caganer.mp4', '🧊': 'xm-hotel-hielo.mp4', '📆': 'xm-sabado.mp4', '🧤': 'xm-manoplas.mp4', '🏮': 'xm-filipinas.mp4', '🧨': 'xm-crackers.mp4', '🛎️': 'xm-108-campanadas.mp4', '🍽️': 'xm-platos.mp4', '🧳': 'xm-maleta.mp4', '🗽': 'xm-bola-nueva-york.mp4', '🎇': 'xm-colores-fuegos.mp4', '🛰️': 'xm-estacion-espacial.mp4', '🏛️': 'xm-marzo.mp4', '🌊': 'xm-samoa.mp4', '🩲': 'xm-rojo.mp4', '💓': 'xm-latidos.mp4' };   // emoji of the question -> film in qi/films/ (the button appears when the film is ready)
const XM_Q3 = [   // "Nuevas": added one by one, each together with its film
  { e: '🛼', q: 'En Caracas, la capital de Venezuela, ¿cómo va mucha gente a misa antes de Navidad?', en: 'In Caracas, Venezuela, how do many people go to church before Christmas?',
    o: ['En patines', 'En coche', 'En burro', 'En barca'],
    f: 'Salen a patinar de madrugada, del 16 al 24 de diciembre. ¡Hasta se cierran calles al tráfico para los patinadores!', fe: 'They roller-skate there before dawn, from 16 to 24 December. Streets are even closed to cars!' },
  { e: '🐐', q: 'En una ciudad de Suecia ponen cada Navidad un animal gigante de paja. ¿Cuál es?', en: 'A Swedish town builds a giant straw animal every Christmas. Which one?',
    o: ['Una cabra', 'Un reno', 'Un caballo', 'Un oso'],
    f: 'La cabra de Gävle mide 13 metros. Arde tan fácil que la vigilan con cámaras y guardias. ¡Y en 2023 se la comieron los pájaros!', fe: 'The Gävle goat is 13 metres tall. It burns so easily that cameras and guards watch it. In 2023 birds pecked it to pieces!' },
  { e: '🦃', q: 'En inglés, pavo se dice «turkey», como Turquía. ¿De dónde vienen los pavos?', en: 'Turkeys share their English name with a country. Where do they come from?',
    o: ['De México', 'De Turquía', 'De la India', 'De Francia'],
    f: 'En México ya los criaban hace 2.000 años. Los ingleses creyeron que eran turcos, ¡y los turcos los llaman «hindi», de la India!', fe: 'People in Mexico kept them 2,000 years ago. The English thought they were Turkish, and in Turkey they are called "hindi", from India!' },
  { e: '🐧', q: '¿Qué le lleva un pingüino de Adelia a su pareja?', en: 'What does an Adélie penguin bring to its mate?',
    o: ['Una piedrecita', 'Un pez', 'Una pluma', 'Una concha'],
    f: 'Con las piedras hacen el nido, para que los huevos no toquen el agua helada. ¡Y algunos vecinos las roban!', fe: 'They build the nest with pebbles so the eggs stay out of the icy water. Some neighbours steal them!' },
  { e: '🛁', q: 'En Chequia, ¿dónde guardaban muchas familias el pescado de Navidad unos días antes?', en: 'In Czechia, where did many families keep their Christmas fish for a few days?',
    o: ['En la bañera', 'En la nevera', 'En el jardín', 'Debajo de la cama'],
    f: 'Compraban una carpa viva y la dejaban nadando en la bañera. ¡Nadie se podía bañar, y los niños le ponían nombre!', fe: 'They bought a live carp and let it swim in the bathtub. Nobody could have a bath, and the children gave it a name!' },
  { e: '🪘', q: '¿Cómo se toca una zambomba?', en: 'How do you play a zambomba?',
    o: ['Frotando el palo', 'Dándole golpes', 'Soplando', 'Agitándola'],
    f: 'La mano se pega y resbala en el palo, el palo tiembla y hace temblar la piel. ¡Funciona como el arco de un violín!', fe: 'Your hand sticks and slips on the stick, which makes the skin shake. It works like a violin bow!' },
  { e: '🐾', q: 'En pleno invierno, ¿qué renos adultos llevan cuernos grandes?', en: 'In the middle of winter, which adult reindeer still have their antlers?',
    o: ['Las hembras', 'Los machos', 'Todos', 'Ninguno'],
    f: 'A los machos se les caen al empezar el invierno. Las hembras los llevan hasta la primavera para defender su comida.', fe: 'Males drop theirs as winter starts. Females keep them until spring to defend their food.' },
  { e: '🍎', q: '¿Qué se colgaba en los primeros árboles de Navidad, antes de que hubiera bolas?', en: 'What did people hang on the first Christmas trees, before there were baubles?',
    o: ['Manzanas', 'Bolas de nieve', 'Velas de colores', 'Campanas'],
    f: 'También colgaban galletas y nueces. Luego unos vidrieros de Lauscha, en Alemania, hicieron frutas y bolas de cristal.', fe: 'They hung biscuits and nuts too. Later, glassblowers in Lauscha, Germany, made glass fruit and baubles.' },
  { e: '📅', q: 'En Etiopía, ¿qué día es Navidad?', en: 'In Ethiopia, what day is Christmas?',
    o: ['El 7 de enero', 'El 25 de diciembre', 'El 1 de mayo', 'El 31 de octubre'],
    f: 'Usan otro calendario, ¡con 13 meses! Y allí todavía están en el año 2019.', fe: 'They use another calendar, with 13 months! And there it is still the year 2019.' },
  { e: '🍯', q: 'El turrón duro y el blando llevan casi lo mismo. ¿Qué tiene de especial el blando?', en: 'Hard and soft turrón have almost the same ingredients. What is special about the soft one?',
    o: ['Está molido', 'Lleva mantequilla', 'Lleva leche', 'No lleva miel'],
    f: 'Al triturarlo, las almendras sueltan su aceite y queda cremoso. El blando es el de Jijona y el duro, el de Alicante.', fe: 'Grinding makes the almonds release their oil, so it turns creamy. The soft one is from Jijona, the hard one from Alicante.' },
  { e: '🍃', q: 'Un abeto siempre está verde. ¿Se le caen las hojas?', en: 'A fir tree is always green. Does it lose its leaves?',
    o: ['Sí, poquito a poco', 'No, nunca', 'Todas en otoño', 'Solo de noche'],
    f: 'Cada aguja es una hoja y vive varios años. Cuando una se cae, ya han crecido otras nuevas.', fe: 'Each needle is a leaf and lives for several years. When one falls, new ones have already grown.' },
  { e: '💿', q: '¿Cuál es el disco de una sola canción más vendido de la historia?', en: 'What is the best-selling single of all time?',
    o: ['White Christmas', 'Last Christmas', 'Jingle Bells', 'Feliz Navidad'],
    f: 'La cantaba Bing Crosby y salió en 1942. Se calcula que vendió unos 50 millones de discos.', fe: 'Bing Crosby sang it and it came out in 1942. It is thought to have sold about 50 million copies.' },
  { e: '📺', q: 'En Suecia, el 24 de diciembre a las tres de la tarde, medio país mira la tele. ¿Qué ponen?', en: 'In Sweden, at 3 pm on 24 December, a huge part of the country watches TV. What is on?',
    o: ['Dibujos del pato Donald', 'Un partido de hockey', 'Un concierto de villancicos', 'Las noticias'],
    f: 'Lo ven más de tres millones de personas, casi siempre con los mismos dibujos, desde hace más de sesenta años.', fe: 'More than three million people watch it, almost always the same cartoons, for over sixty years.' },
  { e: '🥣', q: 'En Dinamarca esconden algo en el arroz con leche de Navidad, y quien lo encuentra gana un premio. ¿Qué es?', en: 'In Denmark something is hidden in the Christmas rice pudding, and the finder wins a prize. What is it?',
    o: ['Una almendra', 'Una moneda', 'Un anillo', 'Una aceituna'],
    f: 'El premio suele ser un cerdito de mazapán. ¡Y el que la encuentra disimula, para que los demás sigan comiendo!', fe: 'The prize is often a marzipan pig. The finder keeps quiet so that everyone else goes on eating!' },
  { e: '🫣', q: 'En muchos belenes de Cataluña hay un pastor medio escondido. ¿Qué está haciendo?', en: 'Many nativity scenes in Catalonia have a half-hidden shepherd. What is he doing?',
    o: ['Caca', 'Dormir', 'Comer turrón', 'Tocar la flauta'],
    f: 'Es el caganer. Se dice que abona la tierra y trae buena suerte. ¡Los niños juegan a buscarlo por todo el belén!', fe: 'He is the caganer, and he is having a poo! People say he feeds the soil and brings good luck. Children love searching for him.' },
  { e: '🧊', q: 'En Suecia hay un hotel hecho de hielo y nieve. ¿Qué le pasa cada primavera?', en: 'Sweden has a hotel made of ice and snow. What happens to it every spring?',
    o: ['Se derrite y vuelve al río', 'Lo tapan para que dure', 'Lo guardan en un congelador', 'Lo pintan de verde'],
    f: 'El hielo sale del río Torne y, al derretirse, vuelve a él. En invierno construyen otro hotel distinto.', fe: 'The ice comes from the Torne river and melts back into it. Next winter they build a different hotel.' },
  { e: '📆', q: 'Este año, Navidad ha caído en viernes. ¿En qué día caerá el año que viene?', en: 'This year Christmas Day was a Friday. What day will it be next year?',
    o: ['Sábado', 'Viernes', 'Domingo', 'Jueves'],
    f: 'Un año tiene 52 semanas justas y sobra 1 día. Por eso todo se mueve un día: ¡también tu cumpleaños!', fe: 'A year is exactly 52 weeks plus 1 day, so every date moves on by one day. Your birthday too!' },
  { e: '🧤', q: '¿Qué calienta más las manos en la nieve?', en: 'What keeps your hands warmer in the snow?',
    o: ['Las manoplas', 'Los guantes', 'Las dos igual', 'Unos mitones sin dedos'],
    f: 'En la manopla los dedos están juntos y se dan calor unos a otros. En el guante, cada dedo se enfría solo.', fe: 'In a mitten your fingers sit together and share their heat. In a glove each finger cools down on its own.' },
  { e: '🏮', q: 'En Filipinas la Navidad es larguísima. ¿En qué mes empiezan a sonar los villancicos?', en: 'Christmas is very long in the Philippines. In which month do the carols start?',
    o: ['Septiembre', 'Diciembre', 'Noviembre', 'Octubre'],
    f: 'Empieza con los meses que en inglés acaban en «ber»: September, October, November y December. ¡Cuatro meses de fiesta!', fe: 'It starts with the "ber" months: September, October, November and December. Four months of celebrating!' },
  { e: '🧨', q: 'En Inglaterra, en Navidad, dos personas tiran de un tubo de papel y hace ¡crac! ¿Qué vendía su inventor?', en: 'In England, two people pull a paper tube at Christmas and it goes crack! What did its inventor sell?',
    o: ['Caramelos', 'Petardos', 'Juguetes', 'Periódicos'],
    f: 'Tom Smith era un pastelero de Londres. Envolvía los dulces en papel, y luego les añadió un mensaje y el ¡crac!', fe: 'Tom Smith was a London confectioner. He wrapped his sweets in paper, then added a message and the crack!' },
  { e: '🛎️', q: 'En Japón, los templos tocan la campana para despedir el año. ¿Cuántas veces?', en: 'In Japan, temples ring a bell to say goodbye to the year. How many times?',
    o: ['108', '12', '24', '365'],
    f: 'Según el budismo hay 108 cosas que nos molestan por dentro, y cada campanada se lleva una. ¡Son 9 veces nuestras 12!', fe: 'In Buddhism there are 108 worries inside us, and each ring takes one away. That is 9 times our 12!' },
  { e: '🍽️', q: 'En Dinamarca, en Nochevieja, algunos lanzan algo contra la puerta de sus amigos. ¿Qué es?', en: 'In Denmark, on New Year\'s Eve, some people throw something at their friends\' door. What is it?',
    o: ['Platos viejos', 'Bolas de nieve', 'Tartas', 'Zapatos'],
    f: 'Es para desear buena suerte: cuantos más platos rotos en tu puerta, ¡más amigos! Y a medianoche saltan desde una silla.', fe: 'It is for good luck: the more broken plates at your door, the more friends you have! At midnight they jump off a chair.' },
  { e: '🧳', q: 'En Colombia, a medianoche, mucha gente sale corriendo a la calle con una cosa. ¿Con qué?', en: 'In Colombia, at midnight, many people run out into the street with something. What is it?',
    o: ['Una maleta vacía', 'Un paraguas', 'Una almohada', 'Una escoba'],
    f: 'Dan una vuelta a la manzana con la maleta para que el año nuevo traiga muchos viajes.', fe: 'They run around the block with the suitcase so that the new year brings lots of trips.' },
  { e: '🗽', q: 'En Nueva York, a medianoche, baja una bola brillante delante de miles de personas. ¿Cuánto pesa?', en: 'In New York a shining ball comes down at midnight in front of thousands of people. How heavy is it?',
    o: ['Más de 5.000 kilos', 'Unos 50 kilos', 'Unos 500 kilos', 'Más de 50.000 kilos'],
    f: 'Pesa unos 5.600 kilos, casi como un elefante, y lleva 5.280 cristales. La primera bajó en 1907.', fe: 'It weighs about 5,600 kilos, almost like an elephant, and has 5,280 crystals. The first one came down in 1907.' },
  { e: '🎇', q: '¿Qué les da el color a los fuegos artificiales?', en: 'What gives fireworks their colours?',
    o: ['Metales', 'Pintura', 'Bombillas de colores', 'Purpurina'],
    f: 'Cada metal brilla de un color al quemarse: estroncio rojo, sodio amarillo, bario verde y cobre azul.', fe: 'Each metal glows its own colour as it burns: strontium red, sodium yellow, barium green and copper blue.' },
  { e: '🛰️', q: 'En la Estación Espacial, ¿a qué hora celebran los astronautas el Año Nuevo?', en: 'On the Space Station, when do the astronauts celebrate New Year?',
    o: ['A la misma hora que Canarias', 'A la misma hora que Madrid', 'A la misma hora que Nueva York', 'Nunca: allí no hay hora'],
    f: 'Usan la hora de Londres, que en invierno es la de Canarias. ¡Y dan 16 vueltas a la Tierra cada día!', fe: 'They use London time, which in winter is the same as in the Canary Islands. And they go round the Earth 16 times a day!' },
  { e: '🏛️', q: 'Hace mucho, en la antigua Roma, ¿en qué mes empezaba el año?', en: 'Long ago, in ancient Rome, which month did the year start in?',
    o: ['Marzo', 'Enero', 'Septiembre', 'Julio'],
    f: 'Por eso septiembre es el «siete», octubre el «ocho», noviembre el «nueve» y diciembre el «diez». ¡Contad desde marzo!', fe: 'That is why September means "seven", October "eight", November "nine" and December "ten". Count from March!' },
  { e: '🌊', q: 'En 2011, en las islas de Samoa pasó algo muy raro el 30 de diciembre. ¿Qué pasó?', en: 'In 2011 something very strange happened to 30 December in Samoa. What was it?',
    o: ['Que no existió', 'Que nevó', 'Que duró dos días', 'Que se fue la luz'],
    f: 'Samoa cambió de lado en la línea de la fecha: se acostaron el jueves 29 y se despertaron el sábado 31.', fe: 'It never existed! Samoa switched sides of the date line: people went to bed on Thursday 29 and woke up on Saturday 31.' },
  { e: '🩲', q: 'En España y en Italia, mucha gente se pone algo rojo en Nochevieja. ¿Qué es?', en: 'In Spain and Italy many people wear something red on New Year\'s Eve. What is it?',
    o: ['La ropa interior', 'Los zapatos', 'Un sombrero', 'Los guantes'],
    f: 'Dicen que trae suerte. En Colombia y Perú la prefieren amarilla, y en Brasil se visten enteros de blanco.', fe: 'Red underwear is said to bring luck. In Colombia and Peru they like yellow, and in Brazil people dress all in white.' },
  { e: '💓', q: 'En un año entero, ¿cuántas veces ha latido tu corazón, más o menos?', en: 'In one whole year, about how many times has your heart beaten?',
    o: ['40 millones', '1 millón', '400.000', '4.000 millones'],
    f: 'Unos 80 latidos por minuto, 115.000 al día… ¡y sin parar a descansar ni una noche!', fe: 'About 80 beats a minute, 115,000 a day, and it never stops to rest, not even at night!' },
];
const XM_GAMES = [XM_Q, XM_Q2, XM_Q3];
const XM_T = [{ n: 'Cangrejos', e: '🦀' }, { n: 'Campeones', e: '🏆' }];
let xm = null, xmSel = null;
// every answered question is remembered (state.xmSeen) and skipped next time; a finished old game counts as answered
const xmSeen = q => (state.xmSeen || []).includes(q.e) || (state.xmPlayed || []).some(g => XM_GAMES[g].includes(q));
const xmLeft = g => XM_GAMES[g].filter(q => !xmSeen(q));

function xmShow(html, cls = '') {
  qiShow(html, 'xm ' + cls);
  const l = document.querySelector('#lights'); if (l) { const d = document.createElement('div'); d.className = 'xm-lights'; d.innerHTML = l.innerHTML; qiRoot().appendChild(d); }
}
function xmasCard() {   // button above the balance, 24 Dec - 7 Jan
  const d = todayStr(); return d >= '2026-12-24' && d <= '2027-01-07' ? `<button class="xm-open" onclick="openXmas()"><span>📢</span><span><strong>Klaxon de Navidad</strong><small>Juego en equipos para toda la familia</small></span><span>▶</span></button>` : '';
}
function openXmas() {
  xm = null;
  const saved = (state.xmNames || []); const names = [0, 1, 2, 3, 4, 5].map(i => saved[i] ?? (i ? '' : state.name || ''));
  const col = t => `<div class="xm-team t${t}"><div class="xm-tn">${XM_T[t].e} ${XM_T[t].n}</div>${[0, 1, 2].map(j => `<input maxlength="14" value="${qiE(names[t * 3 + j])}" placeholder="Nombre" aria-label="${XM_T[t].n}, jugador ${j + 1}">`).join('')}</div>`;
  xmShow(`<div class="qi-card"><div class="qi-logo">📢 KLAXON DE NAVIDAD</div>
    <div class="xm-teams">${col(0)}${col(1)}</div>
    <div class="qi-row"><button class="qi-btn ghost" onclick="xmMix()">🎲 Mezclar equipos</button>${[2, 0, 1].filter(g => XM_GAMES[g].length).map(g => `<button class="qi-btn ghost xm-g ${xmGame() === g ? 'on' : ''}" data-g="${g}" onclick="xmPickGame(${g})">${g === 2 ? '✨ Nuevas' : 'Juego ' + (g + 1)}${xmLeft(g).length ? ` (${xmLeft(g).length})` : ' ✓'}</button>`).join('')}</div>
    <div class="qi-rules"><div><b>+10</b> respuesta correcta</div><div class="neg"><b>−10</b> la respuesta obvia 📢</div><div><b>❄️ ×2</b> una vez por equipo</div></div>
    <div class="qi-hint">Cada equipo habla en secreto. A la de tres, los capitanes enseñan 1, 2, 3 o 4 dedos.</div>
    <button class="qi-btn big" onclick="xmStart()">¡Empezar! ▶</button></div>`);
}
const xmGame = () => xmSel ?? ([2, 0, 1].find(g => xmLeft(g).length) ?? 0);
function xmPickGame(g) { xmSel = g; document.querySelectorAll('.xm-g').forEach(b => b.classList.toggle('on', +b.dataset.g === g)); qiSound('pop'); }
const xmInputs = () => [...document.querySelectorAll('.xm-team input')];
function xmMix() { const i = xmInputs(), v = shuffle(i.map(x => x.value)); i.forEach((x, k) => { x.value = v[k]; }); qiSound('pop'); }
function xmStart() {
  const v = xmInputs().map(x => x.value.trim()); state.xmNames = v; save();
  const Q = xmLeft(xmGame()).length ? xmLeft(xmGame()) : XM_GAMES[xmGame()], last = Q.length - 1;
  xm = { teams: [0, 1].map(t => ({ names: v.slice(t * 3, t * 3 + 3).filter(Boolean), score: 0, joker: true })), qs: shuffle(Q.slice(0, last)).concat(Q[last]), n: -1 };
  document.documentElement.requestFullscreen?.().catch(() => {});
  xmNext();
}
const xmHead = () => `<div class="xm-head"><span class="t0">${XM_T[0].e} ${xm.teams[0].score}</span><small>${xm.n + 1} de ${xm.qs.length}</small><span class="t1">${xm.teams[1].score} ${XM_T[1].e}</span></div>`;
function xmNext() {
  if (++xm.n >= xm.qs.length) return xmFinal();
  const q = xm.qs[xm.n]; xm.opts = shuffle([0, 1, 2, 3]); xm.pick = [null, null]; xm.x2 = [false, false];
  qiSound('pop'); xmQuestion(q);
}
function xmQuestion(q) {
  const last = xm.n === xm.qs.length - 1;
  const cap = t => { const a = xm.teams[t].names; return a.length ? qiE(a[xm.n % a.length]) : XM_T[t].n; };
  xmShow(`<div>${xmHead()}${last ? '<div class="xm-last">¡Última pregunta! Vale doble</div>' : ''}
    <div class="qi-q">${q.e} ${qiE(q.q)}</div><div class="qi-qes">${qiE(q.en)}</div>
    <div class="xm-opts">${xm.opts.map((o, i) => `<div><b>${i + 1}</b>${qiE(q.o[o])}</div>`).join('')}</div>
    <div class="xm-act" id="xm-act"><div class="qi-hint">Capitanes: ${XM_T[0].e} <b>${cap(0)}</b> contra ${XM_T[1].e} <b>${cap(1)}</b></div>
      <button class="qi-btn big" onclick="xmCount()">3, 2, 1… ¡dedos! ✋</button></div></div>`);
}
function xmCount() {
  let s = 3; const g = xm, n = xm.n;
  (function step() {
    const b = document.getElementById('xm-act'); if (!b || xm !== g || xm.n !== n) return;
    if (s > 0) { b.innerHTML = `<div class="qi-count">${s--}</div>`; qiSound('tick'); setTimeout(step, 850); }
    else { qiSound('chime'); xmPicks(); }
  })();
}
function xmPicks() {
  const b = document.getElementById('xm-act'); if (!b) return; const last = xm.n === xm.qs.length - 1;
  b.innerHTML = '<div class="xm-rows">' + [0, 1].map(t => `<div class="xm-row t${t}"><span>${XM_T[t].e}</span>${[0, 1, 2, 3].map(i => `<button class="${xm.pick[t] === i ? 'on' : ''}" onclick="xmPick(${t},${i})" aria-label="${XM_T[t].n}: respuesta ${i + 1}">${i + 1}</button>`).join('')}
    ${!last && xm.teams[t].joker ? `<button class="x2 ${xm.x2[t] ? 'on' : ''}" onclick="xmX2(${t})">❄️×2</button>` : ''}</div>`).join('')
    + `</div><button class="qi-btn big" ${xm.pick.includes(null) ? 'disabled' : ''} onclick="xmReveal()">¿Suena el klaxon? 📢</button>`;
  if (window.twemoji) twemoji.parse(b, { folder: 'svg', ext: '.svg' });
}
function xmPick(t, i) { xm.pick[t] = i; qiSound('pop'); xmPicks(); }
function xmX2(t) { xm.x2[t] = !xm.x2[t]; qiSound('pop'); xmPicks(); }
function xmReveal() {
  if (xm.done === xm.n) return; xm.done = xm.n; if (!xmSeen(xm.qs[xm.n])) { state.xmSeen = (state.xmSeen || []).concat(xm.qs[xm.n].e); save(); }
  const g = xm, q = xm.qs[xm.n], last = xm.n === xm.qs.length - 1;
  xm.delta = [0, 1].map(t => { const o = xm.opts[xm.pick[t]], m = (last ? 2 : 1) * (xm.x2[t] ? 2 : 1); if (xm.x2[t]) xm.teams[t].joker = false; const d = (o === 0 ? 10 : o === 1 ? -10 : 0) * m; xm.teams[t].score += d; return d; });
  const hit = [0, 1].filter(t => xm.delta[t] < 0);
  if (!hit.length) return xmTruth();
  qiSound('klaxon');
  xmShow(`<div><div class="qi-klax-top">📢 KLAXON!</div><div class="qi-trap">${qiE(q.o[1])}</div>
    <div class="xm-hit">${hit.map(t => `${XM_T[t].e} ${XM_T[t].n} <b>−${-xm.delta[t]}</b>`).join('<br>')}</div>
    <button class="qi-btn big white" onclick="xmTruth()">¿Y la verdad? →</button></div>`, 'klax');
}
function xmTruth() {
  const q = xm.qs[xm.n]; qiSound('fanfare');
  xmShow(`<div>${xmHead()}<div class="qi-ans">${q.e} ${qiE(q.o[0])}</div>
    <div class="qi-fact">${qiE(q.f)}<div class="qi-fact-es">${qiE(q.fe)}</div></div>
    <div class="xm-deltas">${[0, 1].map(t => `<span class="t${t}">${XM_T[t].e} ${xm.delta[t] > 0 ? '+' : xm.delta[t] < 0 ? '−' : ''}${Math.abs(xm.delta[t])}</span>`).join('')}</div>
    <div class="qi-row">${XM_FILMS[q.e] ? '<button class="qi-btn big" onclick="xmFilm()">▶ Ver el vídeo</button>' : ''}<button class="qi-btn big ${XM_FILMS[q.e] ? 'ghost' : ''}" onclick="xmNext()">${xm.n === xm.qs.length - 1 ? 'Resultado final 🏆' : 'Siguiente →'}</button></div></div>`, 'truth');
}
function xmFilm() {
  xmShow(`<div class="qi-film"><video id="qi-vid" src="${MEDIA_BASE}qi/films/${XM_FILMS[xm.qs[xm.n].e]}" controls autoplay playsinline></video>
    <button class="qi-btn big" onclick="qiStopMedia();xmNext()">${xm.n === xm.qs.length - 1 ? 'Resultado final 🏆' : 'Siguiente →'}</button></div>`, 'film');
  document.getElementById('qi-vid').play().catch(() => {});
}
function xmFinal() {
  const [a, b] = xm.teams.map(t => t.score), w = a === b ? -1 : a > b ? 0 : 1; qiSound('fanfare');
  xmSel = null;
  const mail = window.openLetter && (state.letters || []).some(l => l.delivered && !l.signed);
  const who = w < 0 ? '' : xm.teams[w].names.map(qiE).join(', ');
  xmShow(`<div><div class="qi-logo">${w < 0 ? '🤝 ¡Empate!' : `¡Ganan los ${XM_T[w].n}! ${XM_T[w].e}`}</div>
    ${who ? `<div class="qi-sub">¡Bravo, ${who}!</div>` : ''}<div class="xm-deltas big"><span class="t0">${XM_T[0].e} ${a}</span><span class="t1">${XM_T[1].e} ${b}</span></div>
    <div class="qi-hint">${w < 0 ? 'Toca abrazo de toda la familia.' : 'El otro equipo elige el próximo villancico… ¡y lo cantáis todos!'}</div>
    ${mail ? `<button class="qi-btn big" onclick="qiClose();openLetter()">💌 ¡Ha llegado una carta!</button>` : ''}
    <div class="qi-row"><button class="qi-btn ${mail ? 'ghost' : 'big'}" onclick="openXmas()">Otra partida 🎲</button><button class="qi-btn ghost" onclick="qiClose()">Salir</button></div></div>`);
  const r = document.createElement('div'); r.className = 'xm-rain'; r.setAttribute('aria-hidden', 'true');
  r.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#FFD43B', '#ff6b6b', '#51cf66', '#74c0fc', '#fff'][i % 5]};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(3 + Math.random() * 3).toFixed(2)}s"></i>`).join(''); qiRoot().appendChild(r);
}
(function () {
  const s = document.createElement('style'); s.textContent = `
  .xm-open{display:flex;align-items:center;gap:16px;width:100%;max-width:580px;margin:0 auto 16px;padding:13px 20px;border:0;border-radius:20px;background:#14532d;color:#fff;font-family:'Nunito',sans-serif;text-align:left;cursor:pointer;box-shadow:0 5px 0 #0b3520}
  .xm-open:hover{background:#196838}.xm-open span:first-child{font-size:2.1rem}.xm-open span:nth-child(2){flex:1}.xm-open strong{display:block;font:400 1.25rem 'Fredoka One',cursive;color:#FFD43B}.xm-open small{font-weight:700;font-size:.84rem}
  #qi-root.xm{background:#12284c;padding-top:76px;align-items:safe center}#qi-root.xm.truth{background:#14532d}#qi-root.xm.klax{background:#E03131}#qi-root.xm.film{background:#000}.xm .qi-film video{max-height:68vh;width:min(100%,calc(68vh * 16 / 9))}
  #qi-root.xm>.xm-lights{position:absolute;top:0;left:0;right:0;max-width:none;height:66px;display:block;overflow:hidden;pointer-events:none}
  #qi-root.xm .qi-x{top:auto;bottom:14px}
  .xm .qi-logo{font-size:clamp(32px,5.2vw,84px)}.xm .qi-q{font-size:clamp(24px,3.5vw,58px);padding:2.4vh 3vw}.xm .qi-qes{font-size:clamp(15px,1.6vw,26px)}
  .xm .qi-trap{font-size:clamp(46px,9vw,150px)}.xm .qi-ans{font-size:clamp(36px,6vw,100px)}.xm .qi-card{display:flex;flex-direction:column;align-items:center;gap:min(2vh,16px)}
  .xm-teams{display:grid;grid-template-columns:1fr 1fr;gap:16px;width:100%;max-width:820px}
  .xm-team{display:flex;flex-direction:column;gap:8px;padding:14px;border-radius:20px;background:#1864ab}.xm-team.t1{background:#a61e2b}
  .xm-tn{font-weight:900;font-size:clamp(17px,2vw,30px)}.xm-team input{width:100%;min-width:0;border:0;border-radius:12px;padding:10px 12px;font:800 clamp(16px,1.6vw,24px) 'Nunito',sans-serif;color:#12284c;text-align:center}
  .xm-head{display:flex;align-items:center;justify-content:center;gap:18px;font-weight:900;font-size:clamp(20px,2.4vw,38px)}.xm-head small{font-size:.65em;opacity:.85}
  .xm-head span,.xm-deltas span{padding:4px 18px;border-radius:50px;background:#1864ab;white-space:nowrap}.xm-head .t1,.xm-deltas .t1{background:#a61e2b}
  .xm-last{font-weight:900;color:#FFD43B;font-size:clamp(18px,2vw,32px)}
  .xm-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%;max-width:1100px}
  .xm-opts div{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:18px;background:#ffffff1f;font-weight:800;font-size:clamp(17px,2.2vw,36px);line-height:1.15;text-align:left}
  .xm-opts b{flex:none;display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;background:#FFD43B;color:#12284c}
  .xm-act{display:flex;flex-direction:column;align-items:center;gap:12px;min-height:150px;justify-content:center}
  .xm-rows{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
  @media(min-width:900px) and (max-height:820px){#qi-root.xm{padding-top:66px;padding-bottom:8px}#qi-root.xm>div{gap:10px}.xm .qi-q{font-size:clamp(22px,2.7vw,40px);padding:1.8vh 3vw}.xm-opts div{padding:8px 16px;font-size:clamp(17px,1.9vw,28px)}.xm-act{min-height:135px}}
  .xm-row{display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:18px;background:#1864ab;font-size:clamp(20px,2.2vw,34px)}.xm-row.t1{background:#a61e2b}
  .xm-row button{min-width:46px;height:46px;border:0;border-radius:12px;background:#ffffff38;color:#fff;font:900 20px 'Nunito',sans-serif;cursor:pointer}.xm-row button.on{background:#FFD43B;color:#12284c}.xm-row .x2{padding:0 10px;font-size:16px}
  .xm-hit,.xm-deltas{font-weight:900;font-size:clamp(22px,3vw,48px)}.xm-deltas{display:flex;gap:16px}.xm-deltas.big{font-size:clamp(30px,5vw,80px)}
  .xm button:focus-visible,.xm-open:focus-visible{outline:3px solid #74c0fc;outline-offset:2px}
  #qi-root>.xm-rain{position:fixed;inset:0;max-width:none;display:block;overflow:hidden;pointer-events:none}.xm-rain i{position:absolute;top:-20px;width:11px;height:16px;border-radius:2px;animation:xmFall 4s linear infinite}
  @keyframes xmFall{to{transform:translateY(110vh) rotate(720deg)}}@media(prefers-reduced-motion:reduce){.xm-rain{display:none!important}}
  @media(max-width:560px){.xm .qi-btn.big{padding:13px 22px}.xm-opts{gap:8px}.xm-opts div{padding:9px 10px;gap:9px}.xm-row{gap:6px;padding:7px 9px}.xm-row button{min-width:42px}}`;
  document.head.appendChild(s);
})();
