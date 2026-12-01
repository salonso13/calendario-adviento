export interface AdventDay {
  day: number;
  title: string;
  description: string;
  hint: string;
  validFor: string;
  icon:
    | "heart"
    | "sparkles"
    | "coffee"
    | "film"
    | "music"
    | "car"
    | "hand-heart"
    | "camera"
    | "utensils"
    | "crown"
    | "gamepad"
    | "chef-hat"
    | "wand"
    | "headphones"
    | "cup-soda"
    | "music-2"
    | "list-heart"
    | "shield-heart"
    | "gift"
    | "bath"
    | "sun"
    | "clapperboard"
    | "wine"
    | "tree-pine"
    | "moon"
    | "hourglass"
    | "smile"
    | "footprints"
    | "flower"
    | "party-popper";
  specialLabel?: string;
}

export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    title: "Nuestra foto favorita para empezar",
    description:
      "Hoy empieza nuestro mes. Mándame tu foto favorita de nosotros y yo te mando la mía. Vale por un abrazo extra en cuanto nos veamos.",
    hint: "Un recuerdo nuestro en tu galería y un abrazo pendiente...",
    validFor: "1 intercambio de foto + abrazo extra",
    icon: "heart",
  },
  {
    day: 2,
    title: "Vale por ir a buscarte",
    description:
      "Cuando quieras esta semana o la que viene, voy yo a recogerte a tu puerta solo para darte un abrazo y estar un rato juntos.",
    hint: "Un timbre en tu puerta y un abrazo esperando fuera...",
    validFor: "1 recogida sorpresa en tu puerta",
    icon: "car",
  },
  {
    day: 3,
    title: "Tarde de luces y Navidad en Móstoles",
    description:
      "Abrígate bien que hoy toca plan navideño juntos en Navicity. Este vale incluye un chocolate caliente o algo rico mientras vemos las luces.",
    hint: "Bufanda, luces navideñas en Móstoles y algo calentito en mano...",
    validFor: "1 tarde de luces + chocolate caliente",
    icon: "sparkles",
  },
  {
    day: 4,
    title: "Noche de peli y sofá (Tú eliges)",
    description:
      "Canjeable hoy o cualquier tarde que podamos estar tranquilos: yo pongo las palomitas y las mantas; tú tienes el poder absoluto sobre el mando.",
    hint: "Manta compartida, palomitas y tu película favorita...",
    validFor: "1 sesión de cine y sofá",
    icon: "film",
  },
  {
    day: 5,
    title: "Vale por un masaje relajante",
    description:
      "Sin prisas y con música tranquila, dedicado solo a quitarte todo el cansancio de la semana cuando estemos a solas.",
    hint: "Luz tenue, música suave y cero prisas...",
    validFor: "20 min de masaje relajante",
    icon: "hand-heart",
  },
  {
    day: 6,
    title: 'Comodín "Hoy mando yo"',
    description:
      "Durante una tarde entera tienes un comodín para decidir qué hacemos, adónde vamos o qué nos apetece improvisar.",
    hint: "Un comodín dorado donde tú mandas por completo...",
    validFor: "1 tarde con poder absoluto",
    icon: "crown",
  },
  {
    day: 7,
    title: "¡A celebrar tu cumple en Madrid!",
    description:
      "Hoy toca disfrutar del centro con tus amigas y celebrar tu cumple por todo lo alto. Este vale incluye todas las fotos bonitas que quieras que te haga hoy.",
    hint: "Luces del centro, tu gente y tu fotógrafo personal listo...",
    validFor: "Reportaje de fotos ilimitado hoy",
    icon: "camera",
    specialLabel: "Celebración",
  },
  {
    day: 8,
    title: "¡Feliz Cumpleaños, mi amor!",
    description:
      "Hoy es tu día oficial. Disfrutaremos juntos rodeados de tu familia celebrando tu vuelta al sol y pidiendo tus deseos.",
    hint: "Velas por soplar, tu gente cerca y todo mi cariño...",
    validFor: "1 celebración especial de cumpleaños",
    icon: "gift",
    specialLabel: "Tu Cumple",
  },
  {
    day: 9,
    title: "Merienda preparada por mí",
    description:
      "Canjeable cualquier tarde: yo preparo el café, el ColaCao o el té y algo rico; tú solo tienes que sentarte a disfrutar.",
    hint: "Olor a algo recién hecho y una taza calentita...",
    validFor: "1 merienda preparada para ti",
    icon: "coffee",
  },
  {
    day: 10,
    title: "Prepara la maleta...",
    description:
      "Mañana a las 15:30 salimos de viaje sorpresa. Mete ropa de abrigo y ganas de pasear sin prisas, que del resto me encargo yo.",
    hint: "Una maleta lista para mañana a las tres y media...",
    validFor: "1 escapada sorpresa de fin de semana",
    icon: "car",
  },
  {
    day: 11,
    title: "¡Nos vamos a Córdoba!",
    description:
      "Primera parada de nuestra escapada: cena especial esta noche y paseo bajo las luces del Puente Romano y la Judería.",
    hint: "Un puente iluminado sobre el Guadalquivir y cena para dos...",
    validFor: "Noche mágica en Córdoba",
    icon: "sparkles",
    specialLabel: "Escapada",
  },
  {
    day: 12,
    title: "Día grande en Córdoba",
    description:
      "Mezquita-Catedral, paseo por el centro, comida rica y noche inolvidable juntos. Vale por un recuerdo que no vamos a olvidar.",
    hint: "Arcos históricos, tapeo del bueno y una cena muy especial...",
    validFor: "1 día completo inolvidable",
    icon: "utensils",
    specialLabel: "Córdoba",
  },
  {
    day: 13,
    title: "Desayuno cordobés y vuelta a casa",
    description:
      "Último paseo por Córdoba antes de volver, con vale incluido para descansar abrazados en cuanto lleguemos.",
    hint: "Último café del viaje y vuelta tranquila a casa...",
    validFor: "1 descanso reparador al llegar",
    icon: "sun",
  },
  {
    day: 14,
    title: "Sesión de mimos",
    description:
      "Un buen rato de caricias y mimos sin mirar el reloj la próxima vez que estemos a solas.",
    hint: "Caricias suaves y tiempo sin reloj...",
    validFor: "1 sesión de mimos sin pausa",
    icon: "heart",
  },
  {
    day: 15,
    title: "Vale por librarte de una pereza",
    description:
      "Si esta semana tienes algún recado, tarea o gestión que te dé pereza hacer y puedo ayudarte, cuenta conmigo.",
    hint: "Un peso menos en tu semana gracias a mí...",
    validFor: "1 recado o tarea delegada en mí",
    icon: "wand",
  },
  {
    day: 16,
    title: "Vale por abrazo de buenas noches",
    description:
      "Hoy tengo comida de empresa, pero este cupón te asegura un abrazo de 5 minutos sin soltarte en cuanto nos veamos.",
    hint: "Un abrazo largo para compensar el día...",
    validFor: "1 abrazo eterno al vernos",
    icon: "shield-heart",
  },
  {
    day: 17,
    title: "Postre dulce y fácil juntos",
    description:
      "Cero complicaciones en la cocina: preparamos o nos damos el capricho de disfrutar juntos de nuestro postre favorito.",
    hint: "Algo dulce, fácil y compartido entre los dos...",
    validFor: "1 postre dulce juntos",
    icon: "chef-hat",
  },
  {
    day: 18,
    title: "Noche de cena con amigos",
    description:
      "Esta noche toca celebrar el cumple de mi amigo. Una cena de risas, buena compañía y volver de la mano.",
    hint: "Buena mesa, risas con amigos y tu mano en la mía...",
    validFor: "1 noche de cena y risas",
    icon: "utensils",
  },
  {
    day: 19,
    title: "¡Subida a Navacerrada!",
    description:
      "Ruta en coche a la sierra con amigos. Abrígate bien que este vale incluye fotos preciosas en la montaña y calorcito juntos.",
    hint: "Aire puro de sierra, curvas en coche y frío del bueno...",
    validFor: "1 ruta invernal por la montaña",
    icon: "car",
  },
  {
    day: 20,
    title: "Tarde de absoluta desconexión",
    description:
      "Sin móviles ni prisas: un rato tranquilos charlando y poniéndonos al día de todo.",
    hint: "Cero pantallas alrededor y toda nuestra atención...",
    validFor: "1 tarde de desconexión total",
    icon: "cup-soda",
  },
  {
    day: 21,
    title: "Vale por abrazo de emergencia",
    description:
      "Canjeable en cualquier momento en el que tengas un día regular: voy a verte para darte un abrazo recarga-pilas.",
    hint: "Para cuando el mundo pese un poquito más...",
    validFor: "1 abrazo recarga-pilas",
    icon: "shield-heart",
  },
  {
    day: 22,
    title: "Merienda especial navideña",
    description:
      "No hace falta que nos toque la lotería teniendo lo que tenemos. Vale por una merienda dulce juntos esta semana.",
    hint: "El mejor premio ya lo tengo y merienda conmigo...",
    validFor: "1 merienda navideña juntos",
    icon: "coffee",
  },
  {
    day: 23,
    title: "Noche de peli navideña",
    description:
      "Clásico de Navidad bajo la manta la próxima tarde que estemos en casa, desconectados del mundo.",
    hint: "Un clásico navideño y nosotros bajo la manta...",
    validFor: "1 sesión de cine navideño",
    icon: "clapperboard",
  },
  {
    day: 24,
    title: "Nuestro beso de Nochebuena",
    description:
      "Cenas en familia, pero en cuanto termine la cena intentaré ir a verte para darte nuestro beso de Nochebuena.",
    hint: "Después de cenar en familia, un encuentro especial...",
    validFor: "1 beso de Nochebuena",
    icon: "wine",
    specialLabel: "Nochebuena",
  },
  {
    day: 25,
    title: "¡Feliz Navidad, mi amor!",
    description:
      "Hoy toca estar juntos y disfrutar del día. El mejor regalo de estas fiestas eres tú; vale por una tarde entera pegados.",
    hint: "El mejor regalo no cabe bajo ningún árbol...",
    validFor: "1 tarde entera juntos",
    icon: "tree-pine",
    specialLabel: "Navidad",
  },
  {
    day: 26,
    title: "Actividad relax post-Navidad",
    description:
      "Un plan tranquilo y sin prisas para bajar el ritmo después de estos días de comidas y celebraciones.",
    hint: "Ritmo lento, cero estrés y buena compañía...",
    validFor: "1 plan tranquilo juntos",
    icon: "moon",
  },
  {
    day: 27,
    title: "Maratón de nuestras fotos del año",
    description:
      "Repasamos juntos las fotos de este año (incluido Córdoba) y elegimos nuestras 3 favoritas.",
    hint: "Un viaje por nuestra galería desde el principio...",
    validFor: "1 tarde de recuerdos en fotos",
    icon: "camera",
  },
  {
    day: 28,
    title: "Misión: sacarte una sonrisa",
    description:
      "Hoy mi único objetivo es verte reír con mis tonterías, bromas o algún achuchón inesperado.",
    hint: "Prepárate para soltar unas cuantas carcajadas...",
    validFor: "Risas garantizadas hoy",
    icon: "smile",
  },
  {
    day: 29,
    title: "Charla tranquila y cómplice",
    description:
      "Un espacio para nosotros dos, dando un paseo o tomando algo, recordando lo bueno del año y hablando de lo que viene.",
    hint: "Sin prisa, buena conversación y planes futuros...",
    validFor: "1 rato de charla solo nuestra",
    icon: "footprints",
  },
  {
    day: 30,
    title: "Masaje especial",
    description:
      "Tú ya sabes perfectamente lo que significa. Un momento íntimo y reparador solo para cuidarte como te mereces.",
    hint: "Un código que solo tú y yo entendemos...",
    validFor: "1 masaje muy especial",
    icon: "flower",
  },
  {
    day: 31,
    title: "Especial Nochevieja: Por un año más juntos",
    description:
      "Ceno en el pueblo, pero después de las uvas voy a por ti para empezar el año nuevo juntos. Gracias por este año.",
    hint: "Después de las doce campanadas, empieza nuestro año...",
    validFor: "Infinito · Todo el año que viene",
    icon: "party-popper",
    specialLabel: "Nochevieja",
  },
];