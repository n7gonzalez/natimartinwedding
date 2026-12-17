/* English / Español
   Both pages (index.html and full-website.html) use this file. The English words live in the pages;
   their Spanish (Latin American) versions live in the list below, as  "English": "Español".
   IMPORTANT: if you change English words in a page, change the same words here too.
   Anything that has no match here simply stays in English.
   Share a link that opens in Spanish by adding ?lang=es to the address. */
(() => {
  const ES = {
    // Envelope (both pages)
    "open me": "ábreme",
    "A letter from": "Una carta de",
    "Skip animation": "Saltar animación",
    "Open the envelope": "Abrir el sobre",

    // Save the Date
    "Save the date": "Reserva la fecha",
    "11 · 26 · 2027": "26 · 11 · 2027",
    "Friday, November 26, 2027": "Viernes, 26 de noviembre de 2027",
    "Countdown": "Cuenta regresiva",
    "days": "días",
    "hours": "horas",
    "minutes": "minutos",
    "Formal invitation to follow": "Pronto recibirás la invitación formal",
    "Share your address": "Envíanos tu dirección",
    "Add to calendar": "Agregar al calendario",
    "Replay the envelope": "Ver el sobre otra vez",

    // Menu
    "Wedding": "Boda",
    "Our Story": "Nuestra Historia",
    "Schedule": "Programa",
    "The Garden": "El Jardín",
    "What to Wear": "Vestimenta",
    "Travel": "Viaje",
    "Gallery": "Galería",
    "Registry": "Regalos",
    "FAQs": "Preguntas",
    "RSVP": "Confirmar",
    "RSVP button": "Confirmar asistencia",  // the buttons that open the RSVP form

    // Top of the page
    "We're getting married": "¡Nos casamos!",
    "Friday, November 26, 2027 · Secret Gardens Miami": "Viernes, 26 de noviembre de 2027 · Secret Gardens Miami",
    "See the schedule": "Ver el programa",

    // Our love story
    "November 2022": "Noviembre de 2022",
    "Natalia and Martin both studied mechanical engineering at the University of Florida, walking the same halls for years without ever sharing a class. But Martin noticed her all along, and a string of lighthearted messages kept them in each other’s orbit.":
      "Natalia y Martin estudiaron ingeniería mecánica en la Universidad de Florida y caminaron por los mismos pasillos durante años sin compartir ni una sola clase. Pero Martin siempre se fijó en ella, y un ir y venir de mensajes alegres los mantuvo cerca el uno del otro.",
    "On his way home from Taiwan, Martin stopped in San Diego and messaged Natalia for recommendations. She offered to show him around herself, and they spent twelve dreamy hours wandering the city. A month later, back home in Miami, they had their first real date.":
      "De regreso a casa desde Taiwán, Martin hizo una parada en San Diego y le escribió a Natalia para pedirle recomendaciones. Ella se ofreció a mostrarle la ciudad, y pasaron doce horas de ensueño recorriéndola juntos. Un mes después, de vuelta en Miami, tuvieron su primera cita de verdad.",
    "Work took Martin to Phoenix while Natalia continued her doctorate in San Diego. Every month they gladly crossed the five hours of desert between them, until Martin packed up and followed his heart to San Diego for good.":
      "El trabajo llevó a Martin a Phoenix mientras Natalia continuaba su doctorado en San Diego. Cada mes cruzaban con gusto las cinco horas de desierto que los separaban, hasta que Martin hizo las maletas y siguió a su corazón a San Diego para quedarse.",
    "Martin brought Natalia back to Coronado Island, to the very spot where they shared their first kiss. There, with the San Diego skyline across the water, he asked her to marry him. She said YES!":
      "Martin llevó a Natalia de vuelta a la isla de Coronado, al mismo lugar donde se dieron su primer beso. Allí, con San Diego al otro lado del agua, le pidió que se casara con él. ¡Y ella dijo que SÍ!",
    "And now, our favorite chapter yet. We can’t wait to celebrate with you.": "Y ahora, nuestro capítulo favorito hasta hoy. No vemos la hora de celebrar con ustedes.",
    "Our love story": "Nuestra historia de amor",
    "Photo to come": "Foto próximamente",
    "Missed connection": "Tan cerca y tan lejos",
    "Natalia and Martin both studied mechanical engineering at the University of Florida, Martin from 2015 to 2020 and Natalia from 2016 to 2021. They walked the same halls for years without ever sharing a class, but Martin noticed her all along. Eventually they connected on social media, and for the next six years a string of lighthearted messages kept them in each other’s orbit.":
      "Natalia y Martin estudiaron ingeniería mecánica en la Universidad de Florida: Martin, de 2015 a 2020, y Natalia, de 2016 a 2021. Durante años caminaron por los mismos pasillos sin compartir ni una sola clase, aunque Martin siempre se fijó en ella. Con el tiempo se conectaron por las redes sociales y, durante los seis años siguientes, un ir y venir de mensajes alegres los mantuvo cerca el uno del otro.",
    "go gators!": "go gators!",
    "November 11, 2022": "11 de noviembre de 2022",
    "Martin and Nati meet in San Diego": "Martin y Nati se conocen en San Diego",
    "In 2021, Natalia moved west to begin her PhD at UC San Diego. A year later, Martin was on his way home from Taiwan and stopped in the city to see old friends. He had admired Natalia’s photos of San Diego for years, so he messaged her for recommendations. She sent her list of favorite places, then offered to show him around herself. The next day, they spent twelve dreamy hours wandering from one to the next. They hit it off instantly, quickly realizing that they had so much in common.":
      "En 2021, Natalia se mudó al oeste para empezar su doctorado en UC San Diego. Un año después, Martin regresaba a casa desde Taiwán e hizo una parada en la ciudad para ver a unos viejos amigos. Llevaba años admirando las fotos que Natalia publicaba de San Diego, así que le escribió para pedirle recomendaciones. Ella le mandó la lista de sus lugares favoritos y luego se ofreció a mostrárselos ella misma. Al día siguiente pasaron doce horas de ensueño paseando de un lugar a otro. La conexión fue inmediata, y pronto se dieron cuenta de todo lo que tenían en común.",
    "first meet up": "primer encuentro",
    "December 2022": "Diciembre de 2022",
    "The first date": "La primera cita",
    "From then on, hardly a day went by without a message between them. When the holidays brought them both home to Miami, they finally had their first real date: a romantic day of skateboarding by the water, good food, and endless laughter.":
      "Desde entonces, casi no pasó un día sin que se escribieran. Cuando las fiestas de fin de año los llevaron a los dos de vuelta a casa, en Miami, por fin tuvieron su primera cita de verdad: un día romántico en patineta junto al agua, con buena comida y risas sin fin.",
    "Five hours apart": "A cinco horas de distancia",
    "The new year took Martin to Phoenix, to help build TSMC’s 4nm factory from the ground up, and Natalia back to San Diego to continue her doctorate. Five hours of desert lay between them, and every month one or both of them drove it gladly. They set up Martin’s new apartment together, camped under the stars in Joshua Tree, and turned every visit into an adventure. Somewhere along the way, Martin fell in love with San Diego, too.":
      "El año nuevo llevó a Martin a Phoenix, para ayudar a construir desde cero la fábrica de 4 nm de TSMC, y a Natalia de regreso a San Diego, para continuar su doctorado. Los separaban cinco horas de desierto, y cada mes uno de los dos, o ambos, las manejaban con gusto. Juntos armaron el nuevo apartamento de Martin, acamparon bajo las estrellas en Joshua Tree y convirtieron cada visita en una aventura. En algún punto del camino, Martin se enamoró también de San Diego.",
    "Arizona fun": "aventuras en Arizona",
    "March 2024": "Marzo de 2024",
    "No more goodbyes": "No más despedidas",
    "With his heart already in San Diego, Martin packed up and followed it there. Natalia helped him settle into a new apartment, conveniently close to their local climbing gym. They spent the next year on the wall side by side, growing stronger together.":
      "Con el corazón ya en San Diego, Martin hizo las maletas y se fue tras él. Natalia lo ayudó a instalarse en un nuevo apartamento, convenientemente cerca del gimnasio de escalada. Pasaron el año siguiente escalando lado a lado, haciéndose más fuertes juntos.",
    "climbing buddies": "compañeros de escalada",
    "February 7, 2026": "7 de febrero de 2026",
    "Back where it all began": "Donde todo comenzó",
    "A little over three years into their love story, Martin brought Natalia back to Coronado Island, to the very spot where they shared their first kiss. There, with the San Diego skyline across the water, he asked her to marry him. She said YES!":
      "Poco más de tres años después de que empezara su historia de amor, Martin llevó a Natalia de vuelta a la isla de Coronado, al mismo lugar donde se dieron su primer beso. Allí, con San Diego al otro lado del agua, le pidió que se casara con él. ¡Y ella dijo que SÍ!",
    "engaged!": "¡comprometidos!",
    "November 26, 2027": "26 de noviembre de 2027",
    "The big day!": "¡El gran día!",
    "And now, our favorite chapter yet. We can’t wait to celebrate with you at Secret Gardens Miami.":
      "Y ahora, nuestro capítulo favorito hasta hoy. No vemos la hora de celebrar con ustedes en Secret Gardens Miami.",
    "see you there ♥": "allá los esperamos ♥",

    // Schedule
    "A day of love": "Un día de amor",
    "Arrival": "Llegada",
    "Leave your keys with the valet, wander the gardens, say hello to the swans and find a seat.":
      "Dejen sus llaves con el valet, paseen por los jardines, saluden a los cisnes y busquen su asiento.",
    "Ceremony": "Ceremonia",
    "Thirty minutes, two vows and one kiss, in the last golden light of the day.":
      "Treinta minutos, dos votos y un beso, con la última luz dorada del día.",
    "Cocktail hour": "Hora del cóctel",
    "Sunset over the water, signature drinks and passed bites.": "Atardecer sobre el agua, cócteles de la casa y bocaditos.",
    "Reception": "Recepción",
    "Dinner, toasts and dancing until 10:30.": "Cena, brindis y baile hasta las 10:30.",
    "The reception": "La recepción",
    "Grand entrance & first dance": "Gran entrada y primer baile",
    "Dinner is served": "La cena está servida",
    "Toasts": "Brindis",
    "Dance floor opens": "Se abre la pista de baile",
    "Cake & dessert": "Torta y postres",
    "Last dance & farewell": "Último baile y despedida",
    "Times may shift a little as we finalize the day.": "Los horarios pueden cambiar un poco mientras afinamos los detalles.",

    // The garden
    "Meet us in the garden": "Nos vemos en el jardín",
    "Photo:": "Foto:",
    "Directions": "Cómo llegar",

    // What to wear
    "What to wear": "Qué ponerse",
    "The dress code is": "El código de vestimenta es",
    "garden party formal": "formal para fiesta en el jardín",
    "attire.": ".",
    "Although you may wear whatever formal attire you feel comfortable in, we especially welcome earthy tones such as these:":
      "Pueden venir con la ropa formal con la que se sientan más cómodos, pero nos encantaría ver tonos tierra como estos:",
    "In the spirit of our love for the environment, we warmly encourage you to wear something already loved — whether borrowed, thrifted, or rediscovered in your own wardrobe.":
      "Por nuestro amor al medio ambiente, los animamos con mucho cariño a usar algo que ya haya sido querido: prestado, de segunda mano o redescubierto en su propio clóset.",

    // Travel
    "Where to stay, and how to find us": "Dónde quedarse y cómo encontrarnos",
    "Where to stay": "Dónde quedarse",
    "Our group rate": "Nuestra tarifa de grupo",
    "Nights at this rate": "Noches con esta tarifa",
    "Book by": "Reservar hasta el",
    "Coming soon": "Próximamente",
    "Booking link coming soon": "Pronto: enlace para reservar",
    "Book a room": "Reservar habitación",
    "See it on a map": "Ver en el mapa",
    "Miami airport (MIA)": "Aeropuerto de Miami (MIA)",
    "Metrorail, Dadeland North": "Metrorail, estación Dadeland North",
    "Flying in": "En avión",
    "Book early": "Reserven con tiempo",
    "Getting around": "Cómo moverse",

    // Travel page (travel.html) and hotel cards (hotel.js)
    "An airplane wing against a pink and gold sunset":
      "El ala de un avión frente a un atardecer rosa y dorado",
    "Miami International (MIA) is the closest major airport. Fort Lauderdale (FLL) is a little further but often cheaper.":
      "El Aeropuerto Internacional de Miami (MIA) es el aeropuerto principal más cercano. El de Fort Lauderdale (FLL) queda un poco más lejos, pero suele ser más económico.",
    "A Metrorail train arriving at the Miami airport station":
      "Un tren del Metrorail llegando a la estación del aeropuerto de Miami",
    "From MIA to our partner hotels":
      "Del aeropuerto (MIA) a nuestros hoteles",
    "On weekdays, the Metrorail Orange Line goes straight to Dadeland North (Hampton Inn) and Dadeland South (both Marriotts). On weekends and holidays, change at Earlington Heights to a southbound train. A rideshare takes about 30 minutes.":
      "Entre semana, la línea naranja del Metrorail va directo a Dadeland North (Hampton Inn) y Dadeland South (los dos Marriott). Los fines de semana y feriados, cambien en Earlington Heights a un tren hacia el sur. En Uber o Lyft son unos 30 minutos.",
    "None of the hotels has an airport shuttle.":
      "Ninguno de los hoteles tiene transporte al aeropuerto.",
    "A Metrorail train pulling into Coconut Grove station at dusk":
      "Un tren del Metrorail entrando a la estación Coconut Grove al anochecer",
    "Riding the Metrorail":
      "En el Metrorail",
    "Trains run from 5 am to midnight. Pay by tapping a contactless card or phone at the gate, since cash isn’t accepted. Downtown, the Metromover is free.":
      "Los trenes funcionan de 5 a. m. a medianoche. Paguen acercando una tarjeta sin contacto o el teléfono a la entrada, porque no aceptan efectivo. En el centro, el Metromover es gratis.",
    "A ride is $2.75 starting in February 2027.":
      "El pasaje cuesta $2.75 a partir de febrero de 2027.",
    "Schedules":
      "Horarios",
    "The ceremony space at Secret Gardens from above, with a white aisle surrounded by palms":
      "El espacio de la ceremonia en Secret Gardens visto desde arriba, con un pasillo blanco rodeado de palmeras",
    "Getting to the wedding":
      "Cómo llegar a la boda",
    "Secret Gardens is in Homestead, 17 to 18 miles south of our partner hotels, so plan on driving or a rideshare. Parking details are on the way.":
      "Secret Gardens está en Homestead, a unas 17 o 18 millas al sur de nuestros hoteles aliados, así que cuenten con ir en carro o en Uber o Lyft. Pronto daremos detalles del estacionamiento.",
    "Shoppers walking through Dadeland Mall under an oval skylight, with restaurants on both sides":
      "Gente paseando por Dadeland Mall bajo un tragaluz ovalado, con restaurantes a ambos lados",
    "6 to 10 min walk from our partner hotels":
      "De 6 a 10 min a pie desde nuestros hoteles aliados",
    "Macy’s, Nordstrom, Saks and plenty of food. It’s the obvious stop for Black Friday shopping.":
      "Macy’s, Nordstrom, Saks y mucha comida. Es la parada ideal para las compras del Black Friday.",
    "See map":
      "Ver mapa",
    "A street in Downtown Dadeland at night, with star-shaped lights strung between the buildings":
      "Una calle de Downtown Dadeland de noche, con luces en forma de estrella entre los edificios",
    "Between the two Dadeland stations":
      "Entre las dos estaciones de Dadeland",
    "Walkable blocks of casual restaurants, cafes and bars, good for an easy dinner or a nightcap.":
      "Calles para caminar, con restaurantes informales, cafés y bares, perfectas para una cena sencilla o un último trago.",
    "Cafe tables under shady trees on Giralda Plaza in Coral Gables, with gold streamers hanging overhead":
      "Mesas de café bajo los árboles en Giralda Plaza, en Coral Gables, con cintas doradas colgadas en lo alto",
    "Douglas Road station, about 10 min":
      "Estación Douglas Road, unos 10 min",
    "Hop on the free trolley up Ponce de Leon Blvd for shops and restaurants.":
      "Súbanse al trolley gratis por Ponce de Leon Blvd para ir de tiendas y restaurantes.",
    "The trolley doesn’t run on Sundays or Thanksgiving Day.":
      "El trolley no funciona los domingos ni el Día de Acción de Gracias.",
    "Website":
      "Sitio web",
    "People strolling and sitting under umbrellas and a tall shady tree at CocoWalk in Coconut Grove":
      "Gente paseando y sentada bajo sombrillas y un árbol alto en CocoWalk, en Coconut Grove",
    "Coconut Grove station, about 13 min":
      "Estación Coconut Grove, unos 13 min",
    "A bayside village with sidewalk cafes, boutiques, CocoWalk, Peacock Park and Dinner Key Marina. It’s about a mile from the station by free trolley or rideshare.":
      "Un barrio junto a la bahía con cafés en la acera, boutiques, CocoWalk, Peacock Park y Dinner Key Marina. Queda a una milla de la estación, en trolley gratis o Uber.",
    "The villa at Vizcaya seen across its formal gardens and a pond":
      "La villa de Vizcaya vista desde sus jardines formales y un estanque",
    "Vizcaya station, about 15 min":
      "Estación Vizcaya, unos 15 min",
    "A 1916 bayfront estate with formal gardens. Buy timed tickets ahead.":
      "Una mansión de 1916 frente a la bahía, con jardines formales. Compren las entradas con hora por adelantado.",
    "9:30 am to 4:30 pm, closed Tuesdays":
      "9:30 a. m. a 4:30 p. m., cierra los martes",
    "The Miami skyline along the water":
      "Los rascacielos de Miami junto al agua",
    "Brickell station, about 18 min":
      "Estación Brickell, unos 18 min",
    "High-rise dining and nightlife at Brickell City Centre and Mary Brickell Village. You can switch to the free Metromover here.":
      "Restaurantes y vida nocturna entre rascacielos, en Brickell City Centre y Mary Brickell Village. Aquí pueden cambiar al Metromover, que es gratis.",
    "The pink Bayside sign under tall palm trees in downtown Miami":
      "El letrero rosa de Bayside bajo palmeras altas en el centro de Miami",
    "Downtown Miami":
      "Centro de Miami",
    "Government Center station, about 22 min":
      "Estación Government Center, unos 22 min",
    "The free Metromover loops to Bayside Marketplace, Bayfront Park, the Pérez Art Museum and the Frost Science Museum.":
      "El Metromover gratis pasa por Bayside Marketplace, Bayfront Park, el Pérez Art Museum y el Frost Science Museum.",
    "The entrance to Wynwood Walls, with colorful murals behind it":
      "La entrada de Wynwood Walls, con murales de colores al fondo",
    "10 min from Government Center station":
      "10 min desde la estación Government Center",
    "Street-art murals, galleries, breweries and rooftop bars.":
      "Murales de arte urbano, galerías, cervecerías y bares en azoteas.",
    "Neighbors playing dominoes at Domino Park in Little Havana":
      "Vecinos jugando dominó en Domino Park, en La Pequeña Habana",
    "Little Havana":
      "La Pequeña Habana",
    "10 min from Brickell":
      "10 min desde Brickell",
    "Calle Ocho, Domino Park, Cuban coffee windows and live salsa at night.":
      "La Calle Ocho, el Parque del Dominó, ventanitas de café cubano y salsa en vivo por la noche.",
    "A green and yellow lifeguard tower on the sand in Miami Beach":
      "Una torre de salvavidas verde y amarilla sobre la arena en Miami Beach",
    "20 to 25 min from downtown":
      "De 20 a 25 min desde el centro",
    "Art Deco hotels on Ocean Drive, the beach at Lummus Park and Lincoln Road.":
      "Hoteles art déco en Ocean Drive, la playa de Lummus Park y Lincoln Road.",
    "Giant lily pads on a pond surrounded by tropical leaves at Fairchild":
      "Nenúfares gigantes en un estanque rodeado de hojas tropicales en Fairchild",
    "15 min from our partner hotels":
      "15 min desde nuestros hoteles aliados",
    "83 acres of palms, orchids and lakes.":
      "Más de 33 hectáreas de palmas, orquídeas y lagos.",
    "Daily, 10 am to 5 pm. Adults from $24.95 online":
      "Todos los días de 10 a. m. a 5 p. m. Adultos desde $24.95 en línea",
    "The white Cape Florida Lighthouse on Key Biscayne":
      "El faro blanco de Cape Florida en Key Biscayne",
    "30 min from our partner hotels":
      "30 min desde nuestros hoteles aliados",
    "Quieter beaches and the Cape Florida Lighthouse.":
      "Playas más tranquilas y el faro de Cape Florida.",
    "Pink and white orchids at Pinecrest Gardens":
      "Orquídeas rosas y blancas en Pinecrest Gardens",
    "Dadeland, Pinecrest and South Miami":
      "Dadeland, Pinecrest y South Miami",
    "Around our partner hotels":
      "Cerca de nuestros hoteles aliados",
    "Near the other out-of-town guests, with shops, restaurants and the Metrorail close by.":
      "Cerca de los demás invitados que vienen de fuera, con tiendas, restaurantes y el Metrorail a mano.",
    "The Biltmore Hotel in Coral Gables":
      "El hotel Biltmore en Coral Gables",
    "About 10 min by train from Dadeland":
      "A unos 10 min en tren desde Dadeland",
    "Leafy streets, with plenty of restaurants around Miracle Mile and Ponce de Leon Blvd.":
      "Calles arboladas, con muchos restaurantes cerca de Miracle Mile y Ponce de Leon Blvd.",
    "Boats at Dinner Key Marina in Coconut Grove":
      "Barcos en Dinner Key Marina, en Coconut Grove",
    "About 13 min by train from Dadeland":
      "A unos 13 min en tren desde Dadeland",
    "Walkable and by the bay, with cafes and boutiques. It’s a longer drive to the wedding.":
      "Para caminar junto a la bahía, con cafés y boutiques. Queda más lejos de la boda.",
    "Banana plants and fruit trees in the Redland":
      "Matas de plátano y árboles frutales en el Redland",
    "Homestead and the Redland":
      "Homestead y el Redland",
    "Closest to Secret Gardens":
      "Lo más cerca de Secret Gardens",
    "Quiet farm country near the national parks and the shortest drive home after the party. You’ll need a car.":
      "Campo tranquilo cerca de los parques nacionales y el regreso más corto después de la fiesta. Van a necesitar carro.",
    "See the route from where you are":
      "Ver la ruta desde donde están",
    "A tall mango milkshake":
      "Un batido de mango en vaso alto",
    "15 min from Secret Gardens":
      "15 min desde Secret Gardens",
    "A famous fruit stand since 1959, with fresh-fruit milkshakes and a free petting zoo.":
      "Un puesto de frutas famoso desde 1959, con batidos de fruta fresca y una granjita gratis para visitar a los animales.",
    "Daily, 9 am to 6 pm. Closed Thanksgiving Day":
      "Todos los días de 9 a. m. a 6 p. m. Cierra el Día de Acción de Gracias",
    "Sticky cinnamon rolls from Knaus Berry Farm":
      "Roles de canela de Knaus Berry Farm",
    "Cult-favorite cinnamon rolls, now at 16790 SW 177th Ave. Expect a line.":
      "Los roles de canela más queridos de la zona, ahora en 16790 SW 177th Ave. Cuenten con hacer fila.",
    "Tuesday to Sunday, 8 am to 5:30 pm in season":
      "De martes a domingo, de 8 a. m. a 5:30 p. m. en temporada",
    "Carved coral rock at Coral Castle":
      "Piedra de coral tallada en Coral Castle",
    "10 min from Secret Gardens":
      "10 min desde Secret Gardens",
    "A garden of carved coral rock that one man built over 28 years.":
      "Un jardín de piedra de coral tallada que un solo hombre construyó en 28 años.",
    "Daily, 9 am to 8 pm. Adults $25, ages 5 to 12 $10":
      "Todos los días de 9 a. m. a 8 p. m. Adultos $25, de 5 a 12 años $10",
    "A pond with a fountain at Fruit & Spice Park":
      "Un estanque con una fuente en Fruit & Spice Park",
    "A 37-acre grove of tropical fruit trees, with tastings.":
      "Quince hectáreas de árboles frutales tropicales, con degustaciones.",
    "Daily, 10 am to 5 pm. Adults $15, ages 6 to 11 $8. Closed Thanksgiving Day":
      "Todos los días de 10 a. m. a 5 p. m. Adultos $15, de 6 a 11 años $8. Cierra el Día de Acción de Gracias",
    "Red wine being poured into two glasses at sunset":
      "Vino tinto servido en dos copas al atardecer",
    "Tropical fruit wines and a taproom among waterfalls and tiki huts.":
      "Vinos de frutas tropicales y cervecería entre cascadas y chozas tiki.",
    "Sailboats in the harbor at Boca Chita Key, in Biscayne National Park":
      "Veleros en el puerto de Boca Chita Key, en Biscayne National Park",
    "20 min from Secret Gardens":
      "20 min desde Secret Gardens",
    "A bay and reef park. Book a boat, paddle or snorkel tour with the Biscayne National Park Institute.":
      "Un parque de bahía y arrecifes. Reserven un paseo en bote, en kayak o de snorkel con el Biscayne National Park Institute.",
    "Visitor center 9 am to 5 pm, closed Thanksgiving Day":
      "Centro de visitantes de 9 a. m. a 5 p. m., cierra el Día de Acción de Gracias",
    "The Anhinga Trail boardwalk over the water in the Everglades":
      "El sendero Anhinga Trail sobre el agua en los Everglades",
    "25 to 35 min from Secret Gardens":
      "25 a 35 min desde Secret Gardens",
    "Walk the Anhinga Trail boardwalk at Royal Palm to see alligators and wading birds.":
      "Recorran la pasarela Anhinga Trail, en Royal Palm, para ver caimanes y aves zancudas.",
    "$35 per car for 7 days. Open Thanksgiving Day":
      "$35 por carro por 7 días. Abre el Día de Acción de Gracias",
    "Pabellón criollo: shredded beef, black beans, rice and fried plantains":
      "Pabellón criollo: carne mechada, caraotas negras, arroz y tajadas",
    "Venezuelan, near Dadeland South station":
      "Venezolana, cerca de la estación Dadeland South",
    "A small family-run spot where Dadeland meets Pinecrest. Go for the pabellón and empanadas.":
      "Un lugar pequeño y familiar donde Dadeland se une con Pinecrest. Pidan el pabellón y las empanadas.",
    "A masala dosa with chutney and sambar":
      "Una masala dosa con chutney y sambar",
    "Indian, Downtown Dadeland":
      "India, en Downtown Dadeland",
    "Modern Indian cooking, with plenty for vegetarians. It’s small, so reserve.":
      "Cocina india moderna, con muchas opciones vegetarianas. Es pequeño, así que reserven.",
    "Michelin Bib Gourmand":
      "Bib Gourmand de Michelin",
    "Peruvian ceviche with corn and sweet potato":
      "Ceviche peruano con maíz y camote",
    "Peruvian, at Dadeland Mall":
      "Peruana, en Dadeland Mall",
    "Ceviches and big plates to share, in a lively room that works well for groups.":
      "Ceviches y platos grandes para compartir, en un ambiente animado y bueno para grupos.",
    "Ropa vieja with yellow rice and black beans":
      "Ropa vieja con arroz amarillo y frijoles negros",
    "Cuban, Coral Gables":
      "Cubana, en Coral Gables",
    "Generous plates of Cuban classics, such as vaca frita, plus good mojitos. It’s a short ride from Douglas Road station.":
      "Platos generosos de clásicos cubanos, como la vaca frita, y buenos mojitos. Queda cerca de la estación Douglas Road, en Uber.",
    "A pressed Cuban sandwich with potato sticks":
      "Un sándwich cubano con papitas",
    "Cuban sandwiches, Coral Gables":
      "Sándwiches cubanos, en Coral Gables",
    "Pressed sandwiches, croquetas and cafecito on Ponce de Leon Blvd. Breakfast and lunch only.":
      "Sándwiches a la plancha, croquetas y cafecito en Ponce de Leon Blvd. Solo desayuno y almuerzo.",
    "A stack of pancakes with strawberries and blueberries":
      "Una torre de panqueques con fresas y arándanos",
    "Cuban-American, Coconut Grove":
      "Cubano-americana, en Coconut Grove",
    "A neighborhood diner known for its cast-iron pancake and ham croquetas. Expect a wait at brunch.":
      "Un diner de barrio conocido por su panqueque en sartén de hierro y sus croquetas de jamón. Cuenten con esperar a la hora del brunch.",
    "Two freshly grilled arepas in a basket":
      "Dos arepas recién asadas en una cesta",
    "Venezuelan, Coral Way":
      "Venezolana, en Coral Way",
    "Arepas, patacones and tequeños, open from breakfast until late. Take a short ride from Vizcaya station.":
      "Arepas, patacones y tequeños, desde el desayuno hasta tarde. Queda cerca de la estación Vizcaya, en Uber.",
    "The front of Versailles restaurant on Calle Ocho":
      "La fachada del restaurante Versailles en la Calle Ocho",
    "Cuban, Little Havana":
      "Cubana, en La Pequeña Habana",
    "The Miami classic since 1971. Have dinner, or just a cafecito and a pastelito at the window.":
      "El clásico de Miami desde 1971. Cenen, o tómense un cafecito con un pastelito en la ventanita.",
    "Enmoladas covered in dark mole, sesame and fresh cheese":
      "Enmoladas cubiertas de mole oscuro, ajonjolí y queso fresco",
    "Mexican, Coconut Grove":
      "Mexicana, en Coconut Grove",
    "For a special dinner out, with regional Mexican cooking. Book well ahead.":
      "Para una cena especial, con cocina regional mexicana. Reserven con mucha anticipación.",
    "One Michelin star":
      "Una estrella Michelin",
    "Barbecued ribs and brisket with pickles and onions":
      "Costillas y brisket a la barbacoa con pepinillos y cebolla",
    "A Homestead favorite for ribs, brisket and corn soufflé at long picnic tables.":
      "Un favorito de Homestead para costillas, brisket y suflé de maíz en mesas largas de picnic.",
    "Jerk chicken with rice and peas and slaw":
      "Pollo jerk con arroz con frijoles y ensalada de repollo",
    "Tiny and much loved, with Jamaican and Haitian cooking and a whole vegan menu.":
      "Pequeñito y muy querido, con cocina jamaiquina y haitiana y un menú vegano completo.",
    "Tacos al pastor with cilantro, onion and salsa":
      "Tacos al pastor con cilantro, cebolla y salsa",
    "Mexican plates and margaritas in a colorful dining room in downtown Homestead.":
      "Platos mexicanos y margaritas en un comedor lleno de color en el centro de Homestead.",
    "Travel | Natalia & Martin":
      "Viaje | Natalia & Martin",
    "← Back to the website":
      "← Volver al sitio",
    "Your guide to Miami":
      "Su guía de Miami",
    "Whether you’re flying in or live down the road, here’s where to stay, how to get around, and what to eat and see. If you’re traveling, plan to be in town from Thursday, November 25 through Sunday, November 28, 2027.":
      "Vengan de lejos o vivan a la vuelta de la esquina, aquí les contamos dónde quedarse, cómo moverse, y qué comer y ver. Si viajan, planeen estar en la ciudad del jueves 25 al domingo 28 de noviembre de 2027.",
    "Where to eat":
      "Dónde comer",
    "What to see":
      "Qué ver",
    "Thanksgiving weekend":
      "Fin de semana de Acción de Gracias",
    "Partner hotels":
      "Hoteles aliados",
    "We’re arranging special rates for you at the hotels below. Please book with the button on each hotel’s card once it’s ready. They’re all around Dadeland Mall: the two Marriotts are across the street from each other, and the Hampton Inn is about a mile away, on the other side of the mall.":
      "Estamos gestionando tarifas especiales para ustedes en estos hoteles. Por favor, reserven con el botón de cada hotel cuando esté listo. Todos están alrededor de Dadeland Mall: los dos Marriott quedan uno frente al otro, y el Hampton Inn a una milla, del otro lado del centro comercial.",
    "Secret Gardens":
      "Secret Gardens",
    "17 to 18 miles, about 55 min":
      "17 a 18 millas, unos 55 min",
    "Fairchild Tropical Garden":
      "Fairchild Tropical Garden",
    "Vizcaya Museum & Gardens":
      "Vizcaya Museum & Gardens",
    "Driving from our partner hotels on a weekday afternoon. Leave extra time on the holiday weekend.":
      "En carro desde nuestros hoteles aliados, una tarde entre semana. Salgan con tiempo de sobra durante el fin de semana festivo.",
    "Airbnbs and other stays":
      "Airbnb y otras opciones",
    "If you’d rather rent a place, these are good areas to look in.":
      "Si prefieren alquilar un lugar, estas son buenas zonas para buscar.",
    "Already in Florida?":
      "¿Ya viven en Florida?",
    "Your drive":
      "El camino",
    "Arrival starts at 4:00 pm, and a valet will take your car. Friday traffic can be slow, so check the route before you go.":
      "La llegada empieza a las 4:00 p. m. y habrá valet para su carro. El tráfico del viernes puede ser lento, así que revisen la ruta antes de salir.",
    "Getting home":
      "El regreso",
    "The reception ends at 10:30 pm. If you plan to drink, share a rideshare with friends or choose a driver ahead of time.":
      "La recepción termina a las 10:30 p. m. Si piensan tomar, compartan un Uber con amigos o elijan conductor con anticipación.",
    "Make a night of it":
      "Quédense a dormir",
    "Prefer to skip the late drive? Our group rates are for local guests too.":
      "¿Prefieren no manejar tarde? Nuestras tarifas de grupo también son para los invitados locales.",
    "A few good places near the hotels, the train and the wedding. Many restaurants close or offer a set menu on Thanksgiving Day, so call ahead and reserve early. Food photos show typical dishes, not each restaurant’s own.":
      "Algunos buenos lugares cerca de los hoteles, el tren y la boda. Muchos restaurantes cierran o tienen un menú fijo el Día de Acción de Gracias, así que llamen antes y reserven con tiempo. Las fotos de comida muestran platos típicos, no los de cada restaurante.",
    "Steps from our partner hotels":
      "A pasos de nuestros hoteles aliados",
    "A train or short ride away":
      "En tren o a poca distancia",
    "In Homestead, near the wedding":
      "En Homestead, cerca de la boda",
    "Times are approximate. Hours and prices change, so check each place’s website the week before.":
      "Los tiempos son aproximados. Los horarios y precios cambian, así que revisen el sitio web de cada lugar la semana antes.",
    "If you stay at any of our partner hotels, these are within walking distance.":
      "Si se quedan en cualquiera de nuestros hoteles aliados, pueden llegar a pie.",
    "Along the Metrorail":
      "En la ruta del Metrorail",
    "No car needed. Ride times are from Dadeland, heading north. If you’re staying somewhere else, hop on at the station nearest you.":
      "No hace falta carro. Los tiempos son desde Dadeland, hacia el norte. Si se quedan en otra zona, súbanse en la estación más cercana.",
    "Worth a short ride":
      "Vale la pena el viaje",
    "The train doesn’t reach these, but they’re easy by car or rideshare.":
      "El tren no llega a estos lugares, pero es fácil ir en carro o en Uber.",
    "Near Secret Gardens":
      "Cerca de Secret Gardens",
    "Homestead and the Redland are farm country, with two national parks next door. You’ll need a car.":
      "Homestead y el Redland son tierra de cultivo, con dos parques nacionales al lado. Van a necesitar carro.",
    "It’s one of the busiest travel weekends of the year. Lock in flights and rooms as soon as you can.":
      "Es uno de los fines de semana con más viajeros del año. Reserven vuelos y habitaciones lo antes posible.",
    "Thursday, November 25":
      "Jueves 25 de noviembre",
    "Thanksgiving is the quiet day, and many places close. Everglades National Park stays open. Book dinner reservations early.":
      "Acción de Gracias es el día tranquilo y muchos lugares cierran. El Everglades National Park sí abre. Reserven la cena con tiempo.",
    "Friday, November 26":
      "Viernes 26 de noviembre",
    "It’s the wedding, and it’s also Black Friday. Leave extra time on the road to Secret Gardens.":
      "Es la boda, y también es Black Friday. Salgan con tiempo de sobra hacia Secret Gardens.",
    "Saturday and Sunday":
      "Sábado y domingo",
    "The best days for day trips. The airport train needs a change at Earlington Heights on weekends.":
      "Los mejores días para pasear. Los fines de semana, el tren al aeropuerto requiere un cambio en Earlington Heights.",
    "Photo credits":
      "Créditos de las fotos",
    "Thank you to the photographers who share their work on Wikimedia Commons. We cropped the photos to fit. Dishes and drinks are typical examples, except the Knaus Berry Farm rolls. The wedding venue photo is from secretgardensmiami.com.":
      "Gracias a los fotógrafos que comparten su trabajo en Wikimedia Commons. Recortamos las fotos para ajustarlas. Los platos y bebidas son ejemplos típicos, excepto los roles de Knaus Berry Farm. La foto del lugar de la boda es de secretgardensmiami.com.",
    "Public domain":
      "Dominio público",
    "An easy, good-value stay on the north side of Dadeland Mall, with an outdoor pool.":
      "Una opción sencilla y a buen precio al norte de Dadeland Mall, con piscina al aire libre.",
    "A full-service hotel with a restaurant, a bar and an outdoor pool, next to the Metrorail.":
      "Un hotel con todos los servicios: restaurante, bar y piscina al aire libre, al lado del Metrorail.",
    "A smaller, more casual Marriott with an outdoor pool, right across the street from the other one.":
      "Un Marriott más pequeño e informal, con piscina al aire libre, justo enfrente del otro.",
    "Breakfast":
      "Desayuno",
    "Parking":
      "Estacionamiento",
    "Free":
      "Gratis",
    "For a fee":
      "Con costo",
    "Valet, for a fee":
      "Valet, con costo",
    "Metrorail, Dadeland South":
      "Metrorail, estación Dadeland South",
    "We’re arranging a group rate here. Please wait for the details before you book.":
      "Estamos gestionando una tarifa de grupo aquí. Por favor, esperen los detalles antes de reservar.",
    "Our partner hotels are all around Dadeland Mall, 17 to 18 miles from Secret Gardens.":
      "Nuestros hoteles aliados están alrededor de Dadeland Mall, a unas 17 o 18 millas de Secret Gardens.",
    "Staying in an Airbnb, or already live in Florida? Our travel guide is for you too, with how to get around, where to eat and what to see.":
      "¿Se quedan en un Airbnb o ya viven en Florida? Nuestra guía de viaje también es para ustedes: cómo moverse, dónde comer y qué ver.",
    "Total per night, with tax":
      "Total por noche, con impuestos",
    "See the full travel guide":
      "Ver la guía de viaje completa",

    // Gallery
    "Little moments": "Pequeños momentos",
    "sunday mornings": "domingos por la mañana",
    "us": "nosotros",
    "road trip": "viaje por carretera",
    "family": "familia",

    // RSVP, registry, questions
    "Will you join us?": "¿Nos acompañan?",
    "We can't wait to celebrate with you.": "No vemos la hora de celebrar con ustedes.",
    "Please reply for everyone named on your invitation.": "Por favor, respondan por todas las personas nombradas en su invitación.",
    "Details coming soon.": "Más detalles pronto.",
    "A few little details": "Algunos detallitos",
    "When is the wedding?": "¿Cuándo es la boda?",
    "Friday, November 26, 2027.": "El viernes 26 de noviembre de 2027.",
    "Where is the wedding?": "¿Dónde es la boda?",
    "Secret Gardens Miami, Florida.": "En Secret Gardens Miami, Florida.",
    "Will there be a Thanksgiving gathering?": "¿Habrá una reunión de Acción de Gracias?",
    "We are considering a gathering on Thursday, November 25. Details will be shared once confirmed.":
      "Estamos pensando en reunirnos el jueves 25 de noviembre. Compartiremos los detalles cuando esté confirmado.",
    "When should I RSVP?": "¿Cuándo debo confirmar mi asistencia?",
    "Our RSVP deadline will be announced with the invitations.": "Anunciaremos la fecha límite para confirmar junto con las invitaciones.",
    "Natalia & Martin · 11.26.2027": "Natalia & Martin · 26.11.2027",

    // Browser tab, and descriptions read aloud to blind guests
    "Natalia & Martin | November 26, 2027": "Natalia & Martin | 26 de noviembre de 2027",
    "Martin in a suit, with a thought bubble above him of Natalia in her graduation gown beside the University of Florida Mechanical and Aerospace Engineering sign":
      "Martin de traje, pensando en Natalia con su toga de graduación junto al letrero de Ingeniería Mecánica y Aeroespacial de la Universidad de Florida",
    "Martin smiling and making a peace sign at a seaside lunch in San Diego": "Martin sonriendo y haciendo el signo de la paz en un almuerzo frente al mar en San Diego",
    "Natalia and Martin smiling by the turquoise water in Miami": "Natalia y Martin sonriendo junto al agua turquesa en Miami",
    "Natalia and Martin smiling on a desert hike in Arizona, with saguaros and a wide valley behind them": "Natalia y Martin sonriendo en una caminata por el desierto de Arizona, con saguaros y un amplio valle detrás",
    "Natalia and Martin at their climbing gym": "Natalia y Martin en su gimnasio de escalada",
    "Martin on one knee proposing to Natalia across the water from the San Diego skyline": "Martin de rodillas pidiéndole matrimonio a Natalia frente a San Diego, al otro lado del agua",
    "The ceremony space at Secret Gardens Miami from above: a white aisle leading to a deck by the water, surrounded by palms":
      "El lugar de la ceremonia en Secret Gardens Miami desde arriba: un pasillo blanco que lleva a una plataforma junto al agua, rodeada de palmeras",
    "Green: lily pad": "Verde: hoja de nenúfar",
    "Sage: painted leaf": "Verde salvia: hoja pintada",
    "Dusty blue: glossy glazed drop": "Azul grisáceo: gota esmaltada",
    "Mauve: lavender wax seal": "Malva: sello de cera lavanda",
    "Burnt orange: cracked amber": "Naranja quemado: ámbar agrietado",
    "Deep red: cherries": "Rojo intenso: cerezas",
    "Dark brown: glossy leather": "Marrón oscuro: cuero brillante",
    "Martin lifting Natalia off her feet in a kiss between two palm trees, with the San Diego skyline behind them": "Martin levantando a Natalia en un beso entre dos palmeras, con San Diego de fondo",
    "Natalia and Martin smiling under a colorful hot air balloon": "Natalia y Martin sonriendo bajo un globo aerostático de colores",
    "Martin kissing Natalia on the cheek in front of a rocky mountain peak": "Martin besando a Natalia en la mejilla frente a un pico rocoso",
    "Natalia and Martin smiling in warm light under a patio umbrella": "Natalia y Martin sonriendo bajo una sombrilla con luz cálida",
    "Natalia and Martin laughing while belaying on red desert rock": "Natalia y Martin riendo mientras aseguran la cuerda de escalada en roca roja del desierto",
    "Natalia and Martin cheek to cheek behind a chocolate cake with a tall sparkler": "Natalia y Martin mejilla con mejilla detrás de una torta de chocolate con una bengala",
    "Natalia and Martin holding each other by the ocean under big clouds": "Natalia y Martin abrazados junto al mar bajo grandes nubes",
    "Natalia and Martin with five others on a mountain boardwalk": "Natalia y Martin con otras cinco personas en un sendero de madera en la montaña",
    "Natalia and Martin kissing on a balcony at sunset": "Natalia y Martin besándose en un balcón al atardecer",
    "Natalia and Martin in matching Joshua Tree race shirts at sunrise": "Natalia y Martin con camisetas iguales de la carrera de Joshua Tree al amanecer",
    "Martin and Natalia in snow gear posing under an icy trail sign": "Martin y Natalia con ropa de nieve posando bajo un letrero cubierto de hielo",
    "Martin on one knee holding out the ring while Natalia covers her face in surprise": "Martin de rodillas ofreciendo el anillo mientras Natalia se cubre la cara de la sorpresa",
    "Natalia and Martin beside a pond at dusk on a bike ride": "Natalia y Martin junto a un estanque al anochecer durante un paseo en bicicleta",
    "Natalia and Martin kissing on a green trail above the ocean": "Natalia y Martin besándose en un sendero verde sobre el mar",
    "Natalia and Martin leaning close on a deck above the sparkling ocean": "Natalia y Martin muy juntos en una terraza frente al mar",
    "Natalia with a purple flower in her hair beside Martin, in front of a wall of morning glories": "Natalia con una flor morada en el cabello junto a Martin, frente a un muro de flores",
    "Natalia and Martin with four friends on a green coastline": "Natalia y Martin con un grupo de amigos en una costa verde",
    "Martin with Natalia in her doctoral cap and gown": "Martin con Natalia en su toga y birrete de doctorado",
    "Natalia and Martin hugging in a mountain garden": "Natalia y Martin abrazados en un jardín de montaña",
    "Natalia leaning in to Martin on a high mountain ridge": "Natalia recostada sobre Martin en lo alto de una montaña",
    "Martin kissing Natalia on the cheek as she holds a vase of sunflowers": "Martin besando a Natalia en la mejilla mientras ella sostiene un florero con girasoles",
    "Natalia and Martin with three others on a windy mountain pass": "Natalia y Martin con otras tres personas en un paso de montaña con viento",
    "Natalia smiling over Martin’s shoulder in a big hug": "Natalia sonriendo sobre el hombro de Martin en un gran abrazo",
    "Natalia and Martin holding each other with a bouquet across the water from San Diego": "Natalia y Martin abrazados con un ramo de flores, con San Diego al otro lado del agua",
    "Natalia showing off her ring with a shout of joy while Martin laughs, across the water from San Diego": "Natalia mostrando su anillo con un grito de alegría mientras Martin ríe, con San Diego al otro lado del agua",
    "Hot air balloon over San Diego": "En globo aerostático sobre San Diego",
    "Glacier National Park": "Glacier National Park",
    "Rosarito, Mexico": "Rosarito, México",
    "Rock climbing in Red Rocks, Nevada": "Escalando en Red Rocks, Nevada",
    "1-year anniversary in Ensenada, Mexico": "Primer aniversario en Ensenada, México",
    "Miami Beach time": "Tiempo de playa en Miami Beach",
    "Eseverri family at Glacier National Park": "La familia Eseverri en Glacier National Park",
    "Surprise engagement party": "Fiesta sorpresa de compromiso",
    "Joshua Tree National Park half marathon": "Medio maratón en Joshua Tree National Park",
    "Snowboarding in Mammoth, CA": "Snowboard en Mammoth, California",
    "Proposal on Coronado Island": "La propuesta en la isla de Coronado",
    "Bike ride in Mission Hills": "Paseo en bicicleta por Mission Hills",
    "Big Sur, CA": "Big Sur, California",
    "Couples trip to Rosarito, Mexico": "Viaje de parejas a Rosarito, México",
    "Twinning!": "¡Combinados!",
    "Big Sur with friends": "Big Sur con amigos",
    "Nati’s PhD graduation!": "¡La graduación de doctorado de Nati!",
    "Colorado hiking": "De caminata en Colorado",
    "Mountain peak in Glacier National Park": "En la cima de una montaña en Glacier National Park",
    "Nati defended her thesis": "Nati defendió su tesis",
    "Eseverri family hike": "Caminata de la familia Eseverri",
    "Hugging on the mountaintop": "Un abrazo en la cima",
    "Coronado Island engagement": "Compromiso en la isla de Coronado",
    "She was excited, if you can’t tell": "Estaba emocionada, por si no se nota",
    "first date": "primera cita",
    "She said yes!": "¡Dijo que sí!",
    "Little moments photos": "Fotos de pequeños momentos",
    "Previous photo": "Foto anterior",
    "Next photo": "Foto siguiente",
    "Choose a photo": "Elegir una foto"
  };
  // Photo dates (month.day.year becomes day.month.year), times and the gallery dots follow a pattern
  const MONTHS = { January: 'enero', February: 'febrero', March: 'marzo', April: 'abril', May: 'mayo', June: 'junio', July: 'julio', August: 'agosto', September: 'septiembre', October: 'octubre', November: 'noviembre', December: 'diciembre' };
  const DATES = new RegExp('^(' + Object.keys(MONTHS).join('|') + ') (\\d+)(?:\\s*[–-]\\s*(?:(' + Object.keys(MONTHS).join('|') + ') )?(\\d+))?, (\\d{4})$');
  const PATTERNS = [[DATES, (x, m, d, m2, d2, y) => d + (!d2 ? '' : m2 ? ' de ' + MONTHS[m] + ' al ' + d2 : '–' + d2) + ' de ' + MONTHS[m2 || m] + ' de ' + y],
    [/^(\S+) per night \+ tax$/, '$1 por noche + impuestos'], [/^(\d+) miles, about (\d+) min$/, '$1 millas, unos $2 min'], [/^(\d+) min walk$/, '$1 min a pie'], [/^(\d\d)\.(\d\d)\.(\d\d)$/, '$2.$1.$3'], [/^(\d+:\d\d) pm$/, '$1 p. m.'], [/^Photo (\d+) of (\d+)$/, 'Foto $1 de $2']];

  const html = document.documentElement, KEY = 'wedding-language';
  const spanish = (t, node) => {
    let k = t.replace(/\s+/g, ' ').trim();
    if (k === 'RSVP' && node && node.parentNode && /forms/.test(node.parentNode.href)) k = 'RSVP button';
    if (Object.prototype.hasOwnProperty.call(ES, k)) return t.replace(/^(\s*)[\s\S]*?(\s*)$/, (m, a, b) => (ES[k] === '.' ? '' : a) + ES[k] + b);
    for (const [re, to] of PATTERNS) if (re.test(k)) return k.replace(re, to);
    return t;
  };
  const was = new Map();  // the English original of every piece of text
  const ATTRS = ['alt', 'aria-label'];
  const apply = (lang) => {
    html.lang = lang;
    const pick = (node, name, get, set) => {
      let o = was.get(node); if (!o) was.set(node, o = {});
      if (!(name in o)) o[name] = get();
      const to = lang === 'es' ? spanish(o[name], node) : o[name];
      if (get() !== to) set(to);
    };
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, (n) => n.data.trim() && !n.parentNode.closest('script,style,.lang,[data-count]') ? 1 : 2);
    for (let n; (n = walk.nextNode());) pick(n, 'text', () => n.data, (v) => { n.data = v; });
    for (const a of ATTRS) document.querySelectorAll('[' + a + ']').forEach((e) => { if (e.getAttribute(a)) pick(e, a, () => e.getAttribute(a), (v) => e.setAttribute(a, v)); });
    pick(document, 'title', () => document.title, (v) => { document.title = v; });
    document.querySelectorAll('a[href^="wedding"][href$=".ics"]').forEach((e) => e.setAttribute('href', lang === 'es' ? 'wedding-es.ics' : 'wedding.ics'));
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.lang === lang));
  };

  // The switch, top right
  const style = document.createElement('style');
  style.textContent = `
.lang{position:fixed;top:20px;right:20px;z-index:110;display:flex;align-items:center;padding:0 8px;border:1px solid rgba(58,74,34,.45);border-radius:999px;background:rgba(251,248,239,.7);color:#3a4a22;transition:opacity .5s}
.lang button{min-height:44px;padding:0 10px;border:0;background:none;color:inherit;font:400 14px/1 Karla,sans-serif;cursor:pointer;opacity:.8}
.lang button[aria-pressed=true]{font-weight:600;opacity:1;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:6px}
.lang button:hover{opacity:1}.lang button:focus-visible{outline:2px solid currentColor;outline-offset:-4px;border-radius:999px}
.lang button+button::before{content:"";position:absolute;width:1px;height:14px;margin-left:-10px;background:currentColor;opacity:.45}
.lang b{font-weight:inherit}.lang .short{display:none}
.s-open~.lang,.s-peek~.lang,.s-card~.lang,.s-zoom~.lang,.s-done~.lang,.s-open>.lang,.s-peek>.lang,.s-card>.lang,.s-zoom>.lang{opacity:0;pointer-events:none;visibility:hidden}
.root>.lang{position:absolute}
.root.s-done>.lang{top:calc(clamp(14px,2.2vw,32px) + 14px);right:calc(clamp(14px,2.2vw,32px) + 14px);border-color:rgba(251,248,239,.5);background:rgba(30,34,18,.45);color:#fbf8ef}
html:not(.env-on) .lang.in-menu{z-index:51;top:0;right:0;height:var(--navh,60px);padding:4px 14px 0 8px;box-sizing:border-box;border:0;border-radius:0;background:none;color:#fbf8ef;transition:opacity .5s,background .45s}
html:not(.env-on) .in-menu .long{display:none}html:not(.env-on) .in-menu .short{display:inline}
html:not(.env-on) .in-menu button{font-family:Karla,system-ui,sans-serif;text-shadow:0 1px 8px rgba(20,24,10,.35)}
@media (min-width:761px){.hero>nav.nav{padding-left:112px!important;padding-right:112px!important}html:not(.env-on) .lang.in-menu{height:56px;padding-top:2px}}
@media (min-width:761px) and (max-width:1120px){.hero>nav.nav{gap:8px 16px!important;font-size:14px!important}}
@media (min-width:761px){.menu-back{display:none}}
@media (max-width:760px){
.hero>nav.nav{right:96px}
html:not(.env-on) .lang.in-menu{width:96px;justify-content:center;padding:4px 6px 0}
html:not(.env-on) .in-menu::before{content:"";position:absolute;left:0;top:30%;bottom:22%;width:1px;background:rgba(251,248,239,.35)}
/* plain olive on phones: drawn behind the menu, because the menu's own background can vanish once it is scrolled sideways */
.nav.solid{box-shadow:none;background:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.menu-back{position:fixed;top:0;left:0;right:0;height:var(--navh,54px);z-index:49;background:#3a3f28;opacity:0;pointer-events:none;transition:opacity .45s}
html.menu-solid:not(.env-on) .menu-back{opacity:1}
html.menu-solid:not(.env-on) .lang.in-menu{background:none}
}
html[lang=es] #rsvp h2{font-size:min(88px,16vw)!important}
@media (max-width:760px){
.root.s-done>.lang{top:calc(clamp(14px,2.2vw,32px) + 6px);right:calc(clamp(14px,2.2vw,32px) + 6px);padding:0 4px;border-color:transparent;background:none}
.root.s-done>.lang .long{display:none}.root.s-done>.lang .short{display:inline}.root.s-done>.lang button{min-height:40px}
}
@media (max-width:760px) and (max-height:650px){.root .std .words{padding-top:62px!important}}
/* Main site menu: the chosen language sits inside a thin gold heart */
html:not(.env-on) .in-menu{gap:4px}
html:not(.env-on) .in-menu button{box-sizing:border-box;width:48px;min-height:0;height:44px;padding:0 0 5px;display:grid;place-items:center;font:700 10.5px/1 Karla,system-ui,sans-serif;letter-spacing:.08em;color:rgba(251,248,239,.62);opacity:1;text-decoration:none;background:none 50% 50%/contain no-repeat;transition:color .25s,transform .2s}
html:not(.env-on) .in-menu button+button::before{content:none}
html:not(.env-on) .in-menu button:hover{transform:scale(1.08)}
html:not(.env-on) .in-menu button[aria-pressed=true]{color:#fbf8ef;text-decoration:none;font-weight:700;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 20.5s-8.3-5-10.3-10.1C.4 6.1 3 2 7 2c2.2 0 4 1.2 5 3 1-1.8 2.8-3 5-3 4 0 6.6 4.1 5.3 8.4C20.3 15.5 12 20.5 12 20.5z' fill='none' stroke='%23c9a96b' stroke-width='0.4' stroke-linejoin='round'/%3E%3C/svg%3E");animation:langbeat .7s ease-out 1}
html:not(.env-on) .in-menu button:focus-visible{outline:2px solid #e3c48f;outline-offset:2px;border-radius:8px}
@keyframes langbeat{0%{transform:scale(1)}18%{transform:scale(1.28)}34%{transform:scale(.96)}52%{transform:scale(1.2)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){html:not(.env-on) .in-menu button[aria-pressed=true]{animation:none}}
@media (max-width:760px){html:not(.env-on) .in-menu{gap:0}html:not(.env-on) .in-menu button{width:42px;height:40px;font-size:9.5px}}
@media print{.lang{display:none}}`;
  document.head.append(style);
  const bar = document.createElement('div');
  bar.className = 'lang'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Language / Idioma');
  bar.innerHTML = '<button type="button" lang="en" aria-label="English"><b class="long">English</b><b class="short">ENG</b></button><button type="button" lang="es" aria-label="Español"><b class="long">Español</b><b class="short">ESP</b></button>';
  const menu = document.querySelector('.hero>.nav');
  if (menu) {
    bar.classList.add('in-menu'); document.querySelector('.site').after(bar);
    const back = document.createElement('i'); back.className = 'menu-back'; back.setAttribute('aria-hidden', 'true'); menu.before(back);
    const tint = () => html.classList.toggle('menu-solid', menu.classList.contains('solid'));
    new MutationObserver(tint).observe(menu, { attributes: true, attributeFilter: ['class'] });
  } else document.querySelector('.root').append(bar);

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.lang === html.lang) return;
    // Keep the guest at the same place in the page, since Spanish runs a little longer
    const spot = [...document.querySelectorAll('section[id]>*, section[id] li, section[id] h2')].find((x) => x.getBoundingClientRect().top >= 60);
    const top = spot && spot.getBoundingClientRect().top, moved = scrollY > 40;
    apply(b.lang);
    try { localStorage.setItem(KEY, b.lang); } catch {}
    dispatchEvent(new Event('resize'));
    if (moved && spot) scrollBy({ top: spot.getBoundingClientRect().top - top, behavior: 'instant' });
  });

  let start = new URLSearchParams(location.search).get('lang');
  if (start === 'es' || start === 'en') { try { localStorage.setItem(KEY, start); } catch {} }
  else { try { start = localStorage.getItem(KEY); } catch {} }
  start = start === 'es' ? 'es' : 'en';
  apply(start);
  document.addEventListener('DOMContentLoaded', () => apply(html.lang));  // also the parts other scripts add

  window.untranslated = () => {  // type untranslated() in the console to list words with no Spanish yet
    const out = new Set();
    was.forEach((o) => Object.values(o).forEach((t) => { if (/[a-z]{2}/i.test(t) && spanish(t) === t) out.add(t.replace(/\s+/g, ' ').trim()); }));
    return [...out];
  };
})();
