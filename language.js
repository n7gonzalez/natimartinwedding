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
    "Where to Stay": "Dónde quedarse",
    "Getting Around": "Cómo moverse",
    "Eat and Explore": "Comer y explorar",
    "Thanksgiving Weekend": "Fin de semana de Acción de Gracias",

    // Travel page (travel.html) and hotel cards (hotel.js)
    "An airplane wing against a pink and gold sunset":
      "El ala de un avión frente a un atardecer rosa y dorado",
    "Miami (MIA) is closest. Fort Lauderdale (FLL) is a bit further and often cheaper.":
      "Miami (MIA) es el más cercano. Fort Lauderdale (FLL) queda un poco más lejos y suele ser más barato.",
    "A Metrorail train arriving at the Miami airport station":
      "Un tren del Metrorail llegando a la estación del aeropuerto de Miami",
    "From MIA to our partner hotels":
      "Del aeropuerto (MIA) a los hoteles",
    "To the Hampton Inn: about 30 min by rideshare, or take the Orange Line to Dadeland North. On weekends and holidays, change at Earlington Heights. To the TownePlace Suites: about 40 min by car.":
      "Al Hampton Inn: unos 30 min en Uber, o la línea naranja hasta Dadeland North. Los fines de semana y feriados, cambien en Earlington Heights. Al TownePlace Suites: unos 40 min en carro.",
    "A Metrorail train pulling into Coconut Grove station at dusk":
      "Un tren del Metrorail entrando a la estación Coconut Grove al anochecer",
    "Riding the Metrorail":
      "En el Metrorail",
    "5 am to midnight, $2.75 a ride from February 2027. Tap a card or phone; no cash.":
      "De 5 a. m. a medianoche, $2.75 desde febrero de 2027. Paguen con tarjeta o teléfono, no en efectivo.",
    "Schedules":
      "Horarios",
    "The ceremony space at Secret Gardens from above, with a white aisle surrounded by palms":
      "El espacio de la ceremonia en Secret Gardens visto desde arriba, con un pasillo blanco rodeado de palmeras",
    "Getting to the wedding":
      "Cómo llegar a la boda",
    "Secret Gardens is in Homestead, so plan to drive or share a ride. Valet parking at the venue is complimentary.":
      "Secret Gardens está en Homestead: vayan en carro o en Uber. El valet en el lugar es gratis.",
    "10 min walk from the Hampton Inn":
      "A 10 min a pie del Hampton Inn",
    "Macy’s, Nordstrom, Saks and plenty of food.":
      "Macy’s, Nordstrom, Saks y mucha comida.",
    "Map":
      "Mapa",
    "Near the Hampton Inn":
      "Cerca del Hampton Inn",
    "Casual restaurants, cafes and bars.":
      "Restaurantes informales, cafés y bares.",
    "Douglas Road station, 10 min":
      "Estación Douglas Road, 10 min",
    "Shops and restaurants. Free trolley, except Sundays and Thanksgiving.":
      "Tiendas y restaurantes. Trolley gratis, menos los domingos y Acción de Gracias.",
    "Trolley":
      "Trolley",
    "Coconut Grove station, 13 min":
      "Estación Coconut Grove, 13 min",
    "Bayside cafes and boutiques, a mile from the station.":
      "Cafés y boutiques junto a la bahía, a una milla de la estación.",
    "Vizcaya station, 15 min":
      "Estación Vizcaya, 15 min",
    "A 1916 bayfront estate. Book ahead; closed Tuesdays.":
      "Una mansión de 1916 en la bahía. Reserven antes; cierra los martes.",
    "Website":
      "Sitio web",
    "Brickell station, 18 min":
      "Estación Brickell, 18 min",
    "Dining and nightlife among the high-rises.":
      "Restaurantes y vida nocturna entre rascacielos.",
    "Downtown Miami":
      "Centro de Miami",
    "Government Center station, 22 min":
      "Estación Government Center, 22 min",
    "Bayside and the museums, on the free Metromover.":
      "Bayside y los museos, en el Metromover gratis.",
    "10 min from the hotels":
      "10 min desde los hoteles",
    "Shady paths, a lake, a mini zoo and a Sunday farmers market. $5 entry.":
      "Senderos con sombra, un lago, un minizoológico y un mercado de agricultores los domingos. Entrada: $5.",
    "Fairchild Tropical Botanic Garden":
      "Jardín botánico Fairchild",
    "15 min from the hotels":
      "15 min desde los hoteles",
    "83 acres of palms, orchids and lakes.":
      "Más de 33 hectáreas de palmas, orquídeas y lagos.",
    "30 min from the hotels":
      "30 min desde los hoteles",
    "Quiet beaches and a lighthouse.":
      "Playas tranquilas y un faro.",
    "Little Havana":
      "La Pequeña Habana",
    "10 min from Brickell":
      "10 min desde Brickell",
    "Calle Ocho, dominoes, cafecito and live salsa.":
      "La Calle Ocho, dominó, cafecito y salsa en vivo.",
    "10 min from downtown":
      "10 min desde el centro",
    "Street art, galleries and rooftop bars.":
      "Arte urbano, galerías y bares en azoteas.",
    "20 to 25 min from downtown":
      "De 20 a 25 min desde el centro",
    "The beach, and Art Deco hotels on Ocean Drive.":
      "La playa y los hoteles art déco de Ocean Drive.",
    "10 min from Secret Gardens":
      "10 min desde Secret Gardens",
    "Coral rock carved by one man over 28 years.":
      "Piedra de coral tallada por un solo hombre en 28 años.",
    "Tropical fruit trees and tastings. Closed Thanksgiving.":
      "Frutas tropicales y degustaciones. Cierra en Acción de Gracias.",
    "15 min from Secret Gardens":
      "15 min desde Secret Gardens",
    "Fruit stand, milkshakes and a petting zoo. Closed Thanksgiving.":
      "Frutas, batidos y una granjita. Cierra en Acción de Gracias.",
    "Famous cinnamon rolls. Expect a line; closed Mondays.":
      "Famosos roles de canela. Suele haber fila; cierra los lunes.",
    "20 min from Secret Gardens":
      "20 min desde Secret Gardens",
    "Boat, paddle and snorkel tours. Visitor center closed Thanksgiving.":
      "Paseos en bote, kayak y snorkel. El centro de visitantes cierra en Acción de Gracias.",
    "25 to 35 min from Secret Gardens":
      "25 a 35 min desde Secret Gardens",
    "See alligators on the Anhinga Trail. $35 per car; open Thanksgiving.":
      "Caimanes en el Anhinga Trail. $35 por carro; abre en Acción de Gracias.",
    "The lake at Pinecrest Gardens, with palms and swans":
      "El lago de Pinecrest Gardens, con palmas y cisnes",
    "Dadeland, Pinecrest and South Miami":
      "Dadeland, Pinecrest y South Miami",
    "15 to 19 miles from the venue":
      "De 15 a 19 millas del lugar de la boda",
    "Near the Hampton Inn, shops and the train.":
      "Cerca del Hampton Inn, las tiendas y el tren.",
    "Airbnb":
      "Airbnb",
    "VRBO":
      "VRBO",
    "Colorful shopfronts on a street in Coral Gables":
      "Fachadas de colores en una calle de Coral Gables",
    "About 23 miles from the venue":
      "A unas 23 millas del lugar de la boda",
    "Leafy streets and plenty of restaurants.":
      "Calles arboladas y muchos restaurantes.",
    "A tree-lined street of shops in Coconut Grove":
      "Una calle arbolada con tiendas en Coconut Grove",
    "Walkable and by the bay, with cafes and boutiques.":
      "Para caminar junto a la bahía, con cafés y boutiques.",
    "Banana plants and fruit trees in the Redland":
      "Matas de plátano y árboles frutales en el Redland",
    "Homestead and the Redland":
      "Homestead y el Redland",
    "About 7 miles from the venue":
      "A unas 7 millas del lugar de la boda",
    "Quiet farm country. You’ll need a car.":
      "Campo tranquilo. Van a necesitar carro.",
    "Venezuelan, near the hotels":
      "Venezolana, cerca de los hoteles",
    "Small and family-run. Try the pabellón.":
      "Pequeño y familiar. Prueben el pabellón.",
    "Indian, near the hotels":
      "India, cerca de los hoteles",
    "Great for vegetarians. Michelin Bib Gourmand.":
      "Ideal para vegetarianos. Bib Gourmand de Michelin.",
    "Peruvian, near the hotels":
      "Peruana, cerca de los hoteles",
    "Lively, and good for groups.":
      "Animado y bueno para grupos.",
    "Cuban, Coral Gables":
      "Cubana, Coral Gables",
    "Generous Cuban classics and mojitos.":
      "Clásicos cubanos generosos y mojitos.",
    "Cuban sandwiches, Coral Gables":
      "Sándwiches cubanos, Coral Gables",
    "Breakfast and lunch. Michelin Bib Gourmand.":
      "Desayuno y almuerzo. Bib Gourmand de Michelin.",
    "Venezuelan, Coral Way":
      "Venezolana, Coral Way",
    "Arepas, patacones and tequeños until late.":
      "Arepas, patacones y tequeños hasta tarde.",
    "Cuban, Little Havana":
      "Cubana, La Pequeña Habana",
    "A Miami classic since 1971.":
      "Un clásico de Miami desde 1971.",
    "Barbecue, near the wedding":
      "Barbacoa, cerca de la boda",
    "Ribs, brisket and corn soufflé.":
      "Costillas, brisket y suflé de maíz.",
    "Map of the places in this guide":
      "Mapa de los lugares de esta guía",
    "station":
      "estación",
    "MIA Mover, free, about 4 min":
      "MIA Mover, gratis, unos 4 min",
    "Everglades":
      "Everglades",
    "the Redland":
      "el Redland",
    "Biscayne Bay":
      "Bahía de Biscayne",
    "Atlantic Ocean":
      "Océano Atlántico",
    "Homestead":
      "Homestead",
    "Mid-Beach":
      "Mid-Beach",
    "North Beach":
      "North Beach",
    "Surfside":
      "Surfside",
    "Sunny Isles Beach":
      "Sunny Isles Beach",
    "Aventura":
      "Aventura",
    "Miami Shores":
      "Miami Shores",
    "Little Haiti":
      "Little Haiti",
    "Downtown":
      "Downtown",
    "South Miami":
      "South Miami",
    "Dadeland":
      "Dadeland",
    "Pinecrest":
      "Pinecrest",
    "Palmetto Bay":
      "Palmetto Bay",
    "Cutler Bay":
      "Cutler Bay",
    "Doral":
      "Doral",
    "Hialeah":
      "Hialeah",
    "Kendall":
      "Kendall",
    "Design District":
      "Design District",
    "Virginia Key":
      "Virginia Key",
    "Bal Harbour":
      "Bal Harbour",
    "South Florida":
      "Sur de la Florida",
    "Secret Gardens, the wedding":
      "Secret Gardens, la boda",
    "Secret Gardens":
      "Secret Gardens",
    "MIA":
      "MIA",
    "Wedding Venue":
      "Lugar de la boda",
    "Airport":
      "Aeropuerto",
    "Metrorail Orange Line":
      "Metrorail, línea naranja",
    "Metrorail Green Line":
      "Metrorail, línea verde",
    "Metrorail Station":
      "Estación del Metrorail",
    "MIA Mover":
      "MIA Mover",
    "The Metrorail links Dadeland, South Miami, Coral Gables, Coconut Grove, Brickell, Downtown and the airport.":
      "El Metrorail conecta Dadeland, South Miami, Coral Gables, Coconut Grove, Brickell, Downtown y el aeropuerto.",
    "Show":
      "Mostrar",
    "All":
      "Todo",
    "Partner hotels":
      "Hoteles aliados",
    "Food":
      "Comida",
    "Neighborhoods & shops":
      "Barrios y tiendas",
    "Gardens & parks":
      "Jardines y parques",
    "Beaches":
      "Playas",
    "Roadside stops":
      "Paradas en el camino",
    "Rates and booking":
      "Tarifas y reservas",
    "on Google":
      "en Google",
    "Airport: 12 mi, 30 min · Venue: 17 mi, 45–50 min · Metrorail: 10 min walk":
      "Aeropuerto: 12 mi, 30 min · Boda: 17 mi, 45–50 min · Metrorail: 10 min a pie",
    "Good value, with an outdoor pool.":
      "A buen precio, con piscina al aire libre.",
    "Airport: 20 mi, 40 min · Venue: 12 mi, 30 min":
      "Aeropuerto: 20 mi, 40 min · Boda: 12 mi, 30 min",
    "All suites, with a kitchen in every room. Closer to the wedding; you’ll need a car.":
      "Todo suites, con cocina en cada habitación. Más cerca de la boda; van a necesitar carro.",
    "Close":
      "Cerrar",
    "Tap a pin for details.":
      "Toquen un marcador para ver detalles.",
    "Drag to move; pinch or scroll to zoom.":
      "Arrastren para mover; pellizquen o usen la rueda para acercar.",
    "Travel | Natalia & Martin":
      "Viaje | Natalia & Martin",
    "← Back to the website":
      "← Volver al sitio",
    "Your guide to Miami":
      "Su guía de Miami",
    "Where to stay, eat and explore. If you’re traveling, plan to arrive by Thursday, November 25. Stay through Sunday, November 28, 2027 if you’d like to explore Miami!":
      "Dónde quedarse, comer y pasear. Si viajan, planeen llegar a más tardar el jueves 25 de noviembre. ¡Quédense hasta el domingo 28 de noviembre de 2027 si quieren conocer Miami!",
    "We have room blocks at two hotels. The Hampton Inn is in Dadeland, a 10 min walk from the Metrorail, so it’s the easier base for exploring Miami without a car. The TownePlace Suites is in Kendall West, closer to the wedding, and you’ll want a car there. Rooms are limited, so please book early.":
      "Tenemos bloques de habitaciones en dos hoteles. El Hampton Inn está en Dadeland, a 10 min a pie del Metrorail, así que es la mejor base para conocer Miami sin carro. El TownePlace Suites está en Kendall West, más cerca de la boda, y ahí les conviene tener carro. Hay pocas habitaciones, así que reserven pronto.",
    "From the Hampton Inn, Secret Gardens is about 45 to 50 min by car on a weekday afternoon (17 miles), and Miami airport about 30 min (12 miles). From the TownePlace Suites, Secret Gardens is about 30 min (12 miles) and the airport about 40 min (20 miles).":
      "Desde el Hampton Inn, Secret Gardens queda a unos 45 a 50 min en carro una tarde entre semana (17 millas), y el aeropuerto de Miami a unos 30 min (12 millas). Desde el TownePlace Suites, Secret Gardens queda a unos 30 min (12 millas) y el aeropuerto a unos 40 min (20 millas).",
    "Airbnbs and other stays":
      "Airbnb y otras opciones",
    "Already in Florida?":
      "¿Ya viven en Florida?",
    "Arrival is at 4:00 pm with a valet, and the reception ends at 10:30 pm.":
      "La llegada es a las 4:00 p. m., con valet, y la recepción termina a las 10:30 p. m.",
    "See your route":
      "Ver su ruta",
    "Eat and explore":
      "Comer y explorar",
    "Many restaurants close on Thanksgiving Day, so be sure to check hours before you go.":
      "Muchos restaurantes cierran el Día de Acción de Gracias, así que revisen los horarios antes de ir.",
    "Tap a pin for details and links.":
      "Toquen un marcador para ver detalles y enlaces.",
    "It’s one of the busiest travel weekends of the year.":
      "Es uno de los fines de semana con más viajeros del año.",
    "Thursday, November 25":
      "Jueves 25 de noviembre",
    "Many places close for Thanksgiving. Reserve dinner early.":
      "Muchos lugares cierran por Acción de Gracias. Reserven la cena con tiempo.",
    "Friday, November 26":
      "Viernes 26 de noviembre",
    "The wedding, and Black Friday. Allow extra time to drive.":
      "La boda, y también Black Friday. Salgan con tiempo de sobra.",
    "Saturday and Sunday":
      "Sábado y domingo",
    "The best days for day trips.":
      "Los mejores días para pasear.",
    "Photo credits":
      "Créditos de las fotos",
    "Google Maps photo":
      "Foto de Google Maps",
    "The Wall Street Journal":
      "The Wall Street Journal",
    "Most photos are from Wikimedia Commons, cropped to fit.":
      "La mayoría de las fotos son de Wikimedia Commons, recortadas para ajustarlas.",
    "Studio, king bed and sofa bed":
      "Estudio, cama king y sofá cama",
    "Two queen beds":
      "Dos camas queen",
    "Total per night, with tax, about":
      "Total por noche, con impuestos, aprox.",
    "$224.87 and $236.17":
      "$224.87 y $236.17",
    "Free cancellation":
      "Cancelación gratis",
    "Up to 24 hours before arrival":
      "Hasta 24 horas antes de llegar",
    "Up to 48 hours before arrival":
      "Hasta 48 horas antes de llegar",
    "Call to book":
      "Llamar para reservar",
    "Call the hotel and ask for the Natalia & Martin wedding rate.":
      "Llamen al hotel y pidan la tarifa de la boda de Natalia y Martin.",
    "Phone":
      "Teléfono",
    "Good value, with an outdoor pool. A 10 min walk from the Metrorail, so it’s a good base for exploring Miami.":
      "A buen precio, con piscina al aire libre. A 10 min a pie del Metrorail, una buena base para conocer Miami.",
    "Group code":
      "Código de grupo",
    "Miami airport":
      "Aeropuerto de Miami",
    "Full service, with a restaurant, bar and pool.":
      "Con todos los servicios: restaurante, bar y piscina.",
    "Smaller and more casual, with a pool.":
      "Más pequeño e informal, con piscina.",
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
    "We have room blocks at two hotels. The Hampton Inn in Dadeland is a 10 min walk from the Metrorail and about 17 miles from Secret Gardens, so it’s the easier base for exploring Miami. The TownePlace Suites in Kendall West is closer to the venue, about 12 miles away, and you’ll want a car there.":
      "Tenemos bloques de habitaciones en dos hoteles. El Hampton Inn, en Dadeland, está a 10 min a pie del Metrorail y a unas 17 millas de Secret Gardens, así que es la mejor base para conocer Miami. El TownePlace Suites, en Kendall West, queda más cerca de la boda, a unas 12 millas, y ahí les conviene tener carro.",
    "Click below to view our full travel guide for detailed information on how to get around, where to eat and what to see.":
      "Hagan clic abajo para ver nuestra guía de viaje completa, con información detallada sobre cómo moverse, dónde comer y qué ver.",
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
    "first date, Miami, FL": "primera cita, Miami, FL",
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
