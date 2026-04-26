import type { World } from "@/types";

export const WORLDS: World[] = [
  // ============================================================
  // MUNDO 1 — ORIGEN (Llanura)
  // ============================================================
  {
    id: 1,
    slug: "origen",
    name: "Mundo Origen",
    biome: "plains",
    block: "grass",
    tagline: "Cómo nacieron las computadoras y la IA",
    gem: "iron",
    reward:
      "¡Ganaste un Lingote de Hierro! Ya conoces la historia de las máquinas que cambiaron al mundo.",
    intro:
      "Hola, Dylan. Antes de que existieran los teléfonos, las consolas, Roblox o Minecraft… los humanos contaban cosas con piedritas. Sí, ¡piedritas! Después con palitos, después con números, y un día se les ocurrió algo asombroso: ¿y si una máquina hiciera las cuentas por nosotros?\n\nEn este mundo vamos a viajar en el tiempo. Vas a conocer cómo, en menos de 200 años, los humanos pasaron del ábaco a las inteligencias artificiales que hoy te ayudan a hacer la tarea. Y vas a entender una idea poderosísima: las computadoras son sólo cajas que siguen instrucciones — y los programadores somos quienes les escribimos esas instrucciones.\n\nAgárrate fuerte, papá te va a contar la historia más cool del planeta.",
    lessons: [
      {
        id: "1-1",
        title: "El ábaco y los primeros calculadores",
        emoji: "🧮",
        body:
          "Hace miles de años, los chinos y babilonios usaban un ábaco: cuentas que se mueven sobre alambres. Cada cuenta valía un número y, moviéndolas, se podían sumar o restar muy rápido. Era como una tabla de Excel, pero hecha de madera.\n\nDespués, en 1642, un señor francés llamado Blaise Pascal construyó la \"Pascalina\", una máquina con engranajes (como los de un reloj) que sumaba sola. ¡Imagínate! Antes de la electricidad ya había gente inventando computadoras de juguete con piezas de metal.\n\nLa idea importante es esta: una computadora, en el fondo, sigue siendo lo mismo que un ábaco. Es un aparato que mueve cosas en orden para darnos una respuesta. Lo único que cambió es que en vez de cuentas de madera, hoy mueve electrones a la velocidad de la luz.",
        example: {
          language: "text",
          code: "Ábaco:        ●●●●● | ●●     →  5 + 2 = 7\nPascalina:    [ruedas giran...]  →  98 + 24 = 122\nTu compu:     CPU procesa millones de sumas por segundo",
        },
      },
      {
        id: "1-2",
        title: "Tarjetas perforadas y la primera 'programadora'",
        emoji: "🪪",
        body:
          "En 1843 una mujer llamada Ada Lovelace escribió el primer programa de la historia. ¿Sabes para qué máquina? Una que ni siquiera estaba terminada todavía. Ada se dio cuenta de algo gigante: si le das instrucciones a una máquina paso a paso, puede hacer mucho más que sumar — puede escribir música, jugar ajedrez o pintar.\n\nDespués vinieron las tarjetas perforadas: pedazos de cartón con agujeros en lugares específicos. Cada agujero significaba un 1, y cada parte sin agujero un 0. Las computadoras leían los agujeros y obedecían. ¡Eran como una receta de cocina hecha en cartulina!\n\nAsí nacieron los primeros programas: secuencias de 0 y 1 que las máquinas entendían. Hoy seguimos usando 0 y 1 (lo llamamos binario), sólo que ya no perforamos cartulinas.",
        example: {
          language: "text",
          code: "Tarjeta perforada (1890):\n  ▓ ▓ . ▓ . . ▓\n  . ▓ ▓ . ▓ ▓ .\n     ↓ traduce a ↓\n  1 1 0 1 0 0 1\n  0 1 1 0 1 1 0\n",
        },
      },
      {
        id: "1-3",
        title: "PCs, internet y la era de la IA",
        emoji: "🌐",
        body:
          "En 1976 dos chavos en un garaje (Steve Jobs y Steve Wozniak) construyeron la Apple I. Por primera vez una computadora cabía en un escritorio y podía ser de UNA sola persona. Antes, las computadoras llenaban habitaciones enteras y costaban millones.\n\nDespués vino internet (1989) — un sistema que conectó todas las computadoras del mundo entre sí. Y luego los celulares (2007), que pusieron una computadora en tu bolsillo. Cada celular de hoy es millones de veces más potente que la computadora que llevó al hombre a la Luna.\n\nY ahora estamos en la era de la IA: programas que aprenden solos viendo millones de ejemplos. Cuando le hablas a Siri, a Claude o a ChatGPT, no estás hablando con una persona — estás hablando con un programa que leyó casi todo internet y aprendió a responder. Tú vas a aprender a programar este tipo de cosas.",
        example: {
          language: "text",
          code: "Línea de tiempo:\n1642  Pascalina (engranajes)\n1843  Ada Lovelace escribe el primer programa\n1946  ENIAC (la primera computadora eléctrica)\n1976  Apple I\n1989  Internet\n2007  iPhone\n2022  ChatGPT  ← aquí empezó la era IA\n2026  Tú aprendiendo a programarla 🚀",
        },
      },
    ],
    challenges: [
      {
        id: "1-c1",
        kind: "quiz",
        title: "¿Quién escribió el primer programa?",
        prompt:
          "Dylan, escucha bien: en el siglo XIX una persona escribió las primeras instrucciones para una máquina, aunque la máquina ni siquiera funcionaba todavía. ¿Quién fue?",
        options: [
          "Steve Jobs",
          "Ada Lovelace",
          "Albert Einstein",
          "Bill Gates",
        ],
        correct: 1,
        explanation:
          "¡Sí! Ada Lovelace, en 1843. Por eso a un lenguaje famoso lo llamaron 'Ada' en su honor. Ella demostró que las computadoras podían hacer mucho más que sumar.",
        xp: 50,
      },
      {
        id: "1-c2",
        kind: "quiz",
        title: "¿Qué significa binario?",
        prompt:
          "Las computadoras hablan un idioma muy simple, hecho de sólo dos cositas. ¿Cuáles son?",
        options: [
          "Letras y números",
          "Ceros y unos",
          "Verde y rojo",
          "Sí y tal vez",
        ],
        correct: 1,
        explanation:
          "Correcto, Dylan. Binario es 0 y 1 — apagado y prendido. TODO lo que ves en una computadora (videos, juegos, fotos) al final son sólo montones de ceros y unos.",
        xp: 50,
      },
    ],
  },

  // ============================================================
  // MUNDO 2 — LENGUAJES (Bosque)
  // ============================================================
  {
    id: 2,
    slug: "lenguajes",
    name: "Mundo Lenguajes",
    biome: "forest",
    block: "wood",
    tagline: "Cómo le hablamos a las computadoras",
    gem: "emerald",
    reward:
      "¡Ganaste una Esmeralda! Ahora entiendes cómo funcionan los lenguajes de programación.",
    intro:
      "Bienvenido al bosque, Dylan. Aquí vamos a aprender a hablar el idioma de las computadoras. Igual que el español, el inglés o el francés, las computadoras tienen sus propios idiomas — pero con una regla súper estricta: si pones una coma de más, la computadora se queja.\n\nA estos idiomas los llamamos lenguajes de programación. Hay cientos. Algunos sirven para hacer páginas web, otros para juegos, otros para apps de iPhone, y otros para enseñarles a las IAs. En este mundo vas a escribir tu primer programa de verdad.\n\nSpoiler: vas a hacer que la computadora diga \"Hola, Dylan\". Sí, así de fácil empieza la magia.",
    lessons: [
      {
        id: "2-1",
        title: "¿Qué es un lenguaje de programación?",
        emoji: "💬",
        body:
          "Imagínate que tienes un perrito robot. El perrito sólo entiende cinco órdenes: \"siéntate\", \"párate\", \"come\", \"ladra\", \"duerme\". Si le dices \"haz la tarea\", se queda mirándote como bobo, porque no entiende esa palabra.\n\nLas computadoras son iguales. Tienen un set fijo de palabras y reglas que entienden. Eso es un lenguaje de programación. Algunos famosos:\n\n• Python — el más fácil para empezar, lo usa la NASA\n• JavaScript — el idioma de las páginas web\n• Swift — para apps de iPhone (lo usa tu papá)\n• C++ — para juegos como Minecraft (¡sí, Minecraft está hecho en Java/C++!)\n\nLo bueno es que casi todos los lenguajes se parecen. Si aprendes uno, los demás se vuelven mucho más fáciles. Es como si supieras español: el italiano te suena mucho más fácil después.",
        example: {
          language: "text",
          code: "Lo mismo en 4 idiomas:\n\nPython:      print(\"Hola Dylan\")\nJavaScript:  console.log(\"Hola Dylan\")\nSwift:       print(\"Hola Dylan\")\nC++:         cout << \"Hola Dylan\";",
        },
      },
      {
        id: "2-2",
        title: "Compilado vs interpretado",
        emoji: "⚙️",
        body:
          "Cuando le hablas a la computadora con un lenguaje, ella necesita traducir tu texto a 0s y 1s. Hay dos formas de hacerlo:\n\nCOMPILADO: la computadora traduce TODO tu programa primero, hace un archivo nuevo, y después lo ejecuta. Es como traducir un libro entero al inglés antes de leerlo. Es más rápido al correr, pero tardas más en empezar. Ejemplos: C++, Swift, Rust.\n\nINTERPRETADO: la computadora traduce y ejecuta línea por línea, en vivo. Es como tener un traductor a tu lado leyendo el libro contigo. Es más rápido para probar, pero un poquito más lento al correr. Ejemplos: Python, JavaScript.\n\n¿Cuál es mejor? Depende del trabajo. Para Minecraft (que necesita ir rapidísimo) usan compilado. Para una página web sencilla, interpretado está perfecto. Cuando seas más grande aprenderás a elegir.",
        example: {
          language: "text",
          code: "Compilado (Swift):\n  [tu código] → compilador → [.app listo] → corre 🏃💨\n\nInterpretado (Python):\n  [tu código] → intérprete lee línea 1 → ejecuta\n              → lee línea 2 → ejecuta\n              → lee línea 3 → ejecuta",
        },
      },
      {
        id: "2-3",
        title: "Tu primer 'Hola, Dylan'",
        emoji: "👋",
        body:
          "Llegó el momento. En casi todos los lenguajes del mundo, el primer programa que se escribe se llama \"Hola Mundo\". Es una tradición desde 1972. Hoy lo personalizamos: el tuyo será \"Hola, Dylan\".\n\nEn Python se escribe así:\n\n  print(\"Hola, Dylan\")\n\nEso es todo. La palabra `print` significa \"imprime\" o \"muestra\". Los paréntesis son como una caja: dentro de la caja pones lo que quieres mostrar. Las comillas le dicen a Python: \"esto es texto, no lo trates como un número\".\n\nCuando corres ese programa, la computadora muestra:\n\n  Hola, Dylan\n\nFelicidades, oficialmente eres programador. Sí, en serio. No hay un examen secreto — el momento en que tu primer programa funciona, ya eres programador.",
        example: {
          language: "python",
          code: 'print("Hola, Dylan")',
          output: "Hola, Dylan",
        },
      },
    ],
    challenges: [
      {
        id: "2-c1",
        kind: "fillblank",
        title: "Completa el saludo",
        prompt:
          "Llena el espacio para que Python imprima 'Hola, Dylan'. Pista: necesitas la palabra que significa 'imprimir' en inglés.",
        template: '___("Hola, Dylan")',
        answers: ["print"],
        language: "python",
        explanation:
          "¡Sí! `print` es la palabra mágica que le dice a Python: 'oye, muestra esto en pantalla'.",
        xp: 60,
      },
      {
        id: "2-c2",
        kind: "quiz",
        title: "Compilado vs Interpretado",
        prompt:
          "Si un lenguaje traduce todo tu código de un golpe ANTES de correrlo, ¿cómo se llama?",
        options: ["Interpretado", "Compilado", "Encriptado", "Resumido"],
        correct: 1,
        explanation:
          "Compilado. Como traducir un libro entero antes de leerlo. Swift y C++ son así.",
        xp: 50,
      },
      {
        id: "2-c3",
        kind: "predict",
        title: "¿Qué imprime?",
        prompt: "Dylan, dime qué muestra este programa en pantalla:",
        language: "python",
        code: 'print("Minecraft")\nprint("es")\nprint("genial")',
        options: [
          "Minecraft es genial (todo en una línea)",
          "Minecraft\\nes\\ngenial (con barras)",
          "Tres líneas: Minecraft / es / genial",
          "Da error",
        ],
        correct: 2,
        explanation:
          "Cada `print` siempre baja a una línea nueva al final. Por eso ves tres líneas separadas.",
        xp: 70,
      },
    ],
  },

  // ============================================================
  // MUNDO 3 — PROMPT (Desierto)
  // ============================================================
  {
    id: 3,
    slug: "prompt",
    name: "Mundo Prompt",
    biome: "desert",
    block: "sand",
    tagline: "Cómo hablar con las inteligencias artificiales",
    gem: "gold",
    reward:
      "¡Lingote de Oro desbloqueado! Ya sabes cómo hablarle a una IA para que te entienda perfecto.",
    intro:
      "El desierto está caliente, Dylan, pero aquí vas a aprender algo súper poderoso: cómo darle órdenes a una IA. A esas órdenes las llamamos prompts (se dice 'prompts', sin la P inicial muy fuerte).\n\nUn prompt es la pregunta o instrucción que tú escribes. Si le hablas claro, la IA te entiende y te ayuda como un sensei ninja. Si le hablas confuso, te contesta cosas raras o se equivoca. Aprender a hacer buenos prompts se llama 'prompt engineering' (ingeniería de prompts) — y hoy es una de las habilidades más cotizadas del planeta.\n\nVas a ver: con sólo cambiar dos o tres palabras de un prompt, la IA puede pasar de darte un texto aburrido a escribirte un cuento épico. La magia está en cómo preguntas.",
    lessons: [
      {
        id: "3-1",
        title: "Qué es un prompt y por qué importa",
        emoji: "✨",
        body:
          "Un prompt es lo que le dices a la IA. Punto. Pero no todos los prompts son iguales. Mira:\n\nPrompt malo: \"hazme una historia\"\nPrompt bueno: \"Escríbeme una historia corta de 3 párrafos sobre un niño llamado Dylan que entra a Minecraft real con su perro labrador. Tono divertido, final feliz.\"\n\n¿Ves la diferencia? El segundo prompt le dice a la IA:\n• Qué (una historia)\n• De qué tamaño (3 párrafos)\n• De quién (Dylan + perro labrador)\n• Dónde (Minecraft real)\n• Qué tono (divertido)\n• Qué final (feliz)\n\nCon eso la IA puede hacer un trabajo brutal. Sin eso, te da algo genérico. La regla #1 del prompting: entre más específico, mejor.",
        example: {
          language: "text",
          code: 'Mal prompt: "explícame fútbol"\n→ Te da 5 párrafos genéricos\n\nBuen prompt:\n"Soy un niño de 9 años. Explícame el offside\nen fútbol con un ejemplo de Minecraft, en\nmáximo 3 oraciones, sin palabras técnicas."\n→ Te da exactamente lo que necesitas',
        },
      },
      {
        id: "3-2",
        title: "Las 4 reglas de oro del prompting",
        emoji: "📜",
        body:
          "Te las paso, escríbelas en tu cuaderno:\n\n1. CLARIDAD: usa palabras simples. No le hables como Shakespeare a la IA, háblale como a tu mejor amigo.\n\n2. CONTEXTO: dile quién eres tú y para qué quieres la respuesta. Ej: \"Soy un niño de 9 años aprendiendo Python, explícame qué es una variable\".\n\n3. EJEMPLOS: si quieres algo en un formato específico, ¡muéstrale un ejemplo! Ej: \"Hazme una lista así: 1. Manzana — fruta dulce / 2. Plátano — fruta amarilla / Ahora hazlo con 5 dinosaurios\".\n\n4. ROL: le puedes decir a la IA que haga de algo. Ej: \"Actúa como mi profesor de mate paciente\". Cambia totalmente cómo te responde.\n\nSi mezclas las 4, eres un mago del prompt.",
        example: {
          language: "text",
          code: 'Prompt nivel "Hechicero":\n\n"Actúa como mi mentor de programación.\nSoy un niño de 9 años aprendiendo Python.\nDame 3 ejercicios, del más fácil al más difícil,\nsobre bucles for. Ejemplo del formato:\n\n  Ejercicio 1 — fácil:\n  Imprime los números del 1 al 5.\n\nAhora dame los míos."',
        },
      },
      {
        id: "3-3",
        title: "Errores típicos al hablarle a una IA",
        emoji: "⚠️",
        body:
          "Cosas que NO funcionan bien:\n\n• Asumir que la IA te conoce. La IA no sabe tu edad ni tus gustos a menos que se los digas.\n• Pedir todo en una sola oración gigantesca. Mejor divídelo en pasos.\n• No decir el formato. Si quieres una lista, pide una lista. Si quieres tabla, pide tabla.\n• Quedarte con la primera respuesta. Si no te gusta cómo respondió, dile: \"hazlo más corto\", \"ahora con humor\", \"agrégale ejemplos\". A eso se le llama refinar.\n• Pelearte con la IA si se equivoca. La IA no se enoja, pero tampoco se ofende si le dices \"está mal, corrige X\". Es lo correcto.\n\nUna IA bien instruida es como una espada bien afilada: hace el trabajo en segundos. Una mal instruida es como una cuchara: tarda mucho y te frustra.",
        example: {
          language: "text",
          code: 'Refinando un prompt:\n\nPaso 1: "Hazme una receta de pizza"\n  → IA da receta genérica\n\nPaso 2: "Hazla más simple, soy un niño"\n  → IA simplifica\n\nPaso 3: "Ahora con sólo 5 ingredientes"\n  → IA acorta\n\nPaso 4: "Agrega un dato curioso al final"\n  → IA agrega 🎉',
        },
      },
    ],
    challenges: [
      {
        id: "3-c1",
        kind: "quiz",
        title: "¿Cuál es el mejor prompt?",
        prompt:
          "Dylan tiene que pedirle a una IA un poema sobre su mascota. ¿Cuál de estos prompts le va a dar el mejor resultado?",
        options: [
          "haz un poema",
          "poema mascota",
          "Escríbeme un poema corto de 4 versos sobre mi gato Mishi, que es naranja y duerme mucho. Tono tierno y con rima.",
          "ESCRIBE UN POEMA MUY BUENO O TE APAGO",
        ],
        correct: 2,
        explanation:
          "¡Sí! Específico, con contexto (gato naranja, duerme mucho), formato (4 versos) y tono (tierno con rima). Eso es prompting nivel Steve.",
        xp: 70,
      },
      {
        id: "3-c2",
        kind: "quiz",
        title: "¿Qué regla rompe este prompt?",
        prompt:
          '"resuélvelo" (sin más contexto)\n\n¿Qué regla de oro le falta?',
        options: [
          "Le falta usar mayúsculas",
          "Le falta CONTEXTO — la IA no sabe qué es 'lo'",
          "Le falta ser más largo de 10 palabras",
          "Le falta un emoji",
        ],
        correct: 1,
        explanation:
          "Exacto. Sin contexto, la IA no tiene idea de qué problema resolver. Siempre dile el qué, el porqué y para quién.",
        xp: 50,
      },
    ],
  },

  // ============================================================
  // MUNDO 4 — PYTHON (Jungla)
  // ============================================================
  {
    id: 4,
    slug: "python",
    name: "Mundo Python",
    biome: "jungle",
    block: "leaves",
    tagline: "Variables, condiciones, bucles y tu primer mini-juego",
    gem: "emerald",
    reward:
      "¡Otra Esmeralda para tu colección! Programaste tu primer mini-juego en Python.",
    intro:
      "La jungla está llena de pythons (sí, las serpientes), pero el Python que aprenderás aquí no muerde. Es el lenguaje de programación más fácil del mundo y el que más se usa para inteligencia artificial. Lo usan en Google, en la NASA, en Netflix y hasta para entrenar IAs como ChatGPT.\n\nEn este mundo vas a aprender los 4 ingredientes mágicos de cualquier programa: variables, condiciones (if), repeticiones (for) y funciones. Y al final, vas a programar un mini-juego: 'adivina el número'. Sí, un juego de verdad, hecho por ti.\n\nPonte serio, Dylan, porque después de este mundo ya no vas a poder ver Minecraft igual: vas a empezar a pensar en código.",
    lessons: [
      {
        id: "4-1",
        title: "Variables: cajitas con nombre",
        emoji: "📦",
        body:
          "Una variable es una cajita donde guardas algo y le pones nombre. Después puedes usar ese nombre para sacar lo que guardaste.\n\nimagina que en Minecraft tienes un cofre etiquetado 'oro'. Adentro guardaste 47 lingotes. Cuando alguien diga 'oro', sabes que hay 47.\n\nEn Python se escribe así:\n\n  oro = 47\n\nEso significa: \"crea una caja llamada 'oro' y mete adentro el número 47\". Después puedes hacer:\n\n  print(oro)         → muestra: 47\n  oro = oro + 10     → ahora hay 57\n  print(oro)         → muestra: 57\n\nLas variables pueden guardar números (47), texto (\"Dylan\"), listas ([1,2,3]) y muchas cosas más. Son la base de TODO.",
        example: {
          language: "python",
          code: 'nombre = "Dylan"\nedad = 9\nfavorito = "Minecraft"\n\nprint(nombre)\nprint(edad)\nprint("Le gusta:", favorito)',
          output: "Dylan\n9\nLe gusta: Minecraft",
        },
      },
      {
        id: "4-2",
        title: "If: cuando la compu decide",
        emoji: "🔀",
        body:
          "A veces queremos que la computadora decida algo: \"si esto, haz aquello; si no, haz lo otro\". Para eso existe `if` (que en inglés significa 'si').\n\n  vida = 5\n  if vida > 0:\n      print(\"Sigues vivo, Dylan!\")\n  else:\n      print(\"Game over\")\n\nFíjate en dos cositas importantes:\n• Los dos puntos `:` al final del if y del else.\n• Los espacios antes de `print` (a esos espacios se les llama 'indentación' y en Python son OBLIGATORIOS — le dicen a Python qué pertenece al if).\n\nEn Minecraft hay if's todo el tiempo: 'si tu vida es 0 → mueres', 'si tienes diamantes → puedes craftear', 'si es de noche → aparecen zombies'.",
        example: {
          language: "python",
          code: "diamantes = 3\nif diamantes >= 3:\n    print(\"¡Puedes craftear una espada!\")\nelse:\n    print(\"Te faltan diamantes...\")",
          output: "¡Puedes craftear una espada!",
        },
      },
      {
        id: "4-3",
        title: "For: repetir sin cansarte",
        emoji: "🔁",
        body:
          "Imagina que tienes que poner 100 bloques de piedra en fila en Minecraft. ¿Lo harías a mano? ¡No! Le pides a la computadora que repita la acción 100 veces. Eso es un bucle (loop). En Python se llama `for`.\n\n  for i in range(5):\n      print(\"Bloque\", i)\n\nEsto imprime 5 veces \"Bloque 0\", \"Bloque 1\"... hasta \"Bloque 4\". `range(5)` significa \"los números del 0 al 4\". `i` es el contador (puedes llamarlo como quieras, pero `i` es tradición).\n\nLos for también sirven para recorrer listas:\n\n  amigos = [\"Steve\", \"Alex\", \"Dylan\"]\n  for amigo in amigos:\n      print(\"Hola\", amigo)\n\nLos bucles te ahorran escribir lo mismo 100 veces. Por eso los programadores son flojos en el buen sentido: hacemos a la compu trabajar por nosotros.",
        example: {
          language: "python",
          code: "for i in range(3):\n    print(\"⚔️ Ataque\", i + 1)",
          output: "⚔️ Ataque 1\n⚔️ Ataque 2\n⚔️ Ataque 3",
        },
      },
      {
        id: "4-4",
        title: "Tu primer mini-juego: adivina el número",
        emoji: "🎮",
        body:
          "Llegó el momento. Vamos a hacer un mini-juego. La compu piensa un número entre 1 y 10, y tú tienes que adivinarlo:\n\n  import random\n\n  secreto = random.randint(1, 10)\n  intento = int(input(\"Adivina (1-10): \"))\n\n  if intento == secreto:\n      print(\"¡GANASTE!\")\n  elif intento < secreto:\n      print(\"Era más alto, era\", secreto)\n  else:\n      print(\"Era más bajo, era\", secreto)\n\nDescifrémoslo:\n• `import random` trae el módulo de números aleatorios.\n• `random.randint(1, 10)` da un número al azar entre 1 y 10.\n• `input(...)` pide al usuario que escriba algo.\n• `int(...)` convierte el texto a número.\n• `==` compara (¡con doble igual! Un solo `=` es para asignar).\n• `elif` es \"else if\" — \"si no, pero si esto otro\".\n\n¡Ese es un juego de verdad, Dylan! Sí, así de fácil empieza todo.",
        example: {
          language: "python",
          code: 'import random\nsecreto = random.randint(1, 10)\nprint("Pensando un número...")\nprint("(la compu pensó:", secreto, ")")\nintento = 7\nif intento == secreto:\n    print("¡Ganaste!")\nelse:\n    print("Casi, era", secreto)',
          output: "Pensando un número...\n(la compu pensó: 4 )\nCasi, era 4",
        },
      },
    ],
    challenges: [
      {
        id: "4-c1",
        kind: "predict",
        title: "¿Qué imprime este código?",
        prompt: "Lee con calma, Dylan. ¿Qué muestra en pantalla?",
        language: "python",
        code: "vida = 10\nvida = vida - 3\nvida = vida + 1\nprint(vida)",
        options: ["10", "7", "8", "Error"],
        correct: 2,
        explanation:
          "10 - 3 = 7, después 7 + 1 = 8. Las variables guardan el último valor que les das.",
        xp: 70,
      },
      {
        id: "4-c2",
        kind: "fillblank",
        title: "Completa el if",
        prompt:
          "Queremos que imprima 'puedes pasar' SOLO si la edad es 18 o más. ¿Qué operador va en el blanco?",
        template: "edad = 20\nif edad ___ 18:\n    print(\"puedes pasar\")",
        answers: [">=", "≥"],
        language: "python",
        explanation:
          ">= significa 'mayor o igual'. Con > puro, exactamente 18 no pasaría. Con >=, 18 SÍ pasa.",
        xp: 80,
      },
      {
        id: "4-c3",
        kind: "dragdrop",
        title: "Ordena el for",
        prompt:
          "Pon estas líneas en orden para que imprima 'Bloque 1', 'Bloque 2' y 'Bloque 3'.",
        hint: "Recuerda: los espacios al inicio de print son importantes — esa línea va dentro del for.",
        correctOrder: [
          "for i in range(3):",
          "    numero = i + 1",
          "    print(\"Bloque\", numero)",
        ],
        explanation:
          "Primero declaras el for, luego dentro calculas el número y lo imprimes. Los espacios indican que esas líneas pertenecen al for.",
        xp: 100,
      },
    ],
  },

  // ============================================================
  // MUNDO 5 — NODE (Océano)
  // ============================================================
  {
    id: 5,
    slug: "node",
    name: "Mundo Node",
    biome: "ocean",
    block: "water",
    tagline: "JavaScript del lado del servidor",
    gem: "lapis",
    reward:
      "¡Lapislázuli ganado! Ya sabes qué es Node.js y cómo funciona un servidor.",
    intro:
      "Bienvenido al océano, Dylan. Aquí vive un animal interesantísimo: Node.js. Node es como un primo mayor de Python — usa el lenguaje JavaScript (el de las páginas web), pero le da súper poderes para correr fuera del navegador.\n\nAntes de Node, JavaScript sólo vivía en el navegador (Chrome, Safari). Era como un pez encerrado en una pecera. Pero en 2009 un señor llamado Ryan Dahl dijo: \"y si saco a JavaScript de la pecera y lo dejo nadar en todo el océano de la computadora?\". Así nació Node.\n\nHoy, casi todas las apps y páginas web del mundo usan Node por debajo: Netflix, WhatsApp, Uber, LinkedIn. Vas a aprender qué es un servidor y harás uno tú mismo.",
    lessons: [
      {
        id: "5-1",
        title: "¿Qué es JavaScript y qué es Node?",
        emoji: "🟨",
        body:
          "JavaScript (JS) nació en 1995 para hacer páginas web interactivas. Cuando aprietas un botón en una web y algo cambia sin recargar la página, eso es JavaScript haciendo magia.\n\nNode.js es JavaScript pero corriendo en TU computadora, no en el navegador. Eso significa que con Node puedes:\n• Hacer servidores (computadoras que sirven páginas)\n• Leer y escribir archivos\n• Hacer bots para Discord o WhatsApp\n• Conectar con bases de datos\n\nLa sintaxis es parecida a Python pero con llaves `{}` en vez de espacios. Mira:\n\n  Python:\n    if x > 5:\n        print(\"Alto\")\n\n  JavaScript:\n    if (x > 5) {\n      console.log(\"Alto\");\n    }\n\nMismas ideas, otra forma de escribirlas.",
        example: {
          language: "javascript",
          code: 'const nombre = "Dylan";\nconst edad = 9;\nconsole.log(`Hola ${nombre}, tienes ${edad} años`);',
          output: "Hola Dylan, tienes 9 años",
        },
      },
      {
        id: "5-2",
        title: "npm: la tienda de paquetes",
        emoji: "📦",
        body:
          "npm es como una App Store, pero para programadores. Significa 'node package manager' (administrador de paquetes de Node). Ahí hay MILLONES de pedacitos de código que otros programadores han hecho y compartido gratis.\n\n¿Necesitas hacer un bot? Instalas un paquete. ¿Necesitas leer un archivo Excel? Instalas otro. ¿Necesitas hacer una web 3D? Hay paquete.\n\nLos comandos básicos:\n\n  npm init           → crea un proyecto nuevo\n  npm install xxx    → instala el paquete xxx\n  npm run dev        → corre tu programa\n\nLa filosofía: no reinventes la rueda. Si alguien ya lo hizo, úsalo. Eso te ahorra meses de trabajo. Aprender qué paquetes existen es casi tan importante como saber programar.",
        example: {
          language: "shell",
          code: '$ npm init -y\n$ npm install express\n$ npm install chalk\n$ ls node_modules\nexpress  chalk  ...y 200 paquetes que vinieron con ellos',
        },
      },
      {
        id: "5-3",
        title: "Tu primer servidor HTTP",
        emoji: "🌐",
        body:
          "Un servidor es una computadora que está siempre prendida, esperando que alguien le pida algo. Cuando entras a youtube.com, tu navegador le pide a un servidor de Google: \"oye, dame la página de YouTube\". El servidor le contesta con HTML, CSS y JavaScript.\n\nCon Node puedes hacer un servidor en 6 líneas:\n\n  const http = require(\"http\");\n\n  const server = http.createServer((req, res) => {\n    res.end(\"Hola desde el servidor de Dylan!\");\n  });\n\n  server.listen(3000);\n  console.log(\"Servidor corriendo en http://localhost:3000\");\n\nCorres eso y abres tu navegador en localhost:3000 — vas a ver tu mensaje. ¡Acabas de hacer una mini-web!\n\n`req` es lo que el cliente pidió (request). `res` es lo que tú vas a contestarle (response). Ese ida-y-vuelta es la base de TODA internet.",
        example: {
          language: "javascript",
          code: 'const http = require("http");\nconst server = http.createServer((req, res) => {\n  res.end("Hola Dylan!");\n});\nserver.listen(3000);\nconsole.log("OK en :3000");',
          output: "OK en :3000",
        },
      },
    ],
    challenges: [
      {
        id: "5-c1",
        kind: "quiz",
        title: "¿Qué es Node.js?",
        prompt: "En una frase, ¿qué es Node?",
        options: [
          "Un lenguaje de programación nuevo",
          "Una versión de Python para web",
          "JavaScript corriendo fuera del navegador",
          "Un editor de código",
        ],
        correct: 2,
        explanation:
          "Sí. Node es JavaScript que sale del navegador y corre en tu compu o en un servidor. Eso le abre un mundo enorme de posibilidades.",
        xp: 60,
      },
      {
        id: "5-c2",
        kind: "fillblank",
        title: "Completa el comando",
        prompt:
          "Quieres instalar el paquete 'express' (sirve para hacer webs). ¿Qué comando escribes?",
        template: "npm ___ express",
        answers: ["install", "i"],
        language: "text",
        explanation:
          "`npm install express` (o el atajo `npm i express`). Eso baja express a tu carpeta node_modules.",
        xp: 60,
      },
      {
        id: "5-c3",
        kind: "predict",
        title: "¿Qué muestra?",
        prompt: "Mira este JavaScript. ¿Qué imprime?",
        language: "javascript",
        code: 'const peces = ["salmón", "atún", "tiburón"];\nconsole.log(peces.length);\nconsole.log(peces[0]);',
        options: [
          "3 / salmón",
          "tiburón / 3",
          "[salmón, atún, tiburón] / salmón",
          "Error",
        ],
        correct: 0,
        explanation:
          ".length da cuántos elementos hay (3). Los arrays empiezan en 0, así que [0] es el primero (salmón).",
        xp: 80,
      },
    ],
  },

  // ============================================================
  // MUNDO 6 — IDE (Aldea)
  // ============================================================
  {
    id: 6,
    slug: "ide",
    name: "Mundo IDE",
    biome: "village",
    block: "wood",
    tagline: "Editores, terminales y atajos de teclado",
    gem: "iron",
    reward:
      "¡Otro lingote de hierro! Ya sabes moverte en un editor profesional como un ninja.",
    intro:
      "Llegamos a la aldea, Dylan. Aquí los aldeanos te van a enseñar las herramientas que usan los programadores TODOS los días. La principal se llama IDE (Integrated Development Environment, o entorno de desarrollo integrado).\n\nUn IDE es como tu cuarto de programador: tu cama (el editor donde escribes), tu escritorio (la terminal donde corres cosas), tu librero (el explorador de archivos), tu pizarrón (el debugger). Todo en un solo programa.\n\nLos IDEs más famosos son VS Code (gratis, el más popular), Xcode (para apps Apple, lo usa tu papá), Cursor (un VS Code con IA integrada), y Claude Code (¡el siguiente mundo!). Vas a aprender atajos de teclado que te van a hacer ver como hacker en TikTok.",
    lessons: [
      {
        id: "6-1",
        title: "¿Qué es un IDE y cuáles existen?",
        emoji: "💻",
        body:
          "IDE significa 'editor de código con súper poderes'. Es donde escribes, corres y debugeas tus programas — todo desde la misma ventana. Los más famosos:\n\n• VS Code (Visual Studio Code) — Gratis, hecho por Microsoft. El más usado del mundo. Funciona con TODOS los lenguajes.\n• Xcode — Sólo en Mac. Es el oficial para hacer apps de iPhone y iPad. Lo usa tu papá para hacer Sally, AuraAI, MedRecord.\n• Cursor — Es VS Code pero con IA pegada. Le hablas en español y te genera código.\n• PyCharm — Especializado para Python.\n• Sublime Text — Súper rápido, usado por gente que ama la velocidad.\n\nLa diferencia entre un IDE y el bloc de notas es como la diferencia entre un picnic y un buffet con chef. Los dos te dan de comer, pero uno es 1000 veces mejor.",
        example: {
          language: "text",
          code: "VS Code típico:\n\n┌─────────┬───────────────────┬─────────┐\n│ Files   │  index.js          │ Outline │\n│ ▸ src   │  1  const x = 5;   │ • main  │\n│ ▸ tests │  2  console.log... │ • init  │\n│         │                    │         │\n├─────────┴────────────────────┴─────────┤\n│ Terminal $ npm run dev                  │\n│ ✓ Listening on :3000                    │\n└─────────────────────────────────────────┘",
        },
      },
      {
        id: "6-2",
        title: "La terminal: tu varita mágica",
        emoji: "⌨️",
        body:
          "La terminal (también llamada consola o shell) es una ventanita negra con letras verdes donde le hablas a tu computadora con texto, no con clicks. Es lo que ves en las películas cuando alguien 'hackea'.\n\nComandos que TODO programador usa:\n\n  ls         → lista archivos en la carpeta\n  cd carpeta → entra a una carpeta\n  cd ..      → sale a la carpeta de arriba\n  pwd        → te dice en qué carpeta estás\n  mkdir mi-app → crea una carpeta\n  cat archivo.txt → muestra un archivo\n  rm archivo → BORRA (¡cuidado, no hay papelera!)\n\nEn Mac y Linux la terminal usa estos. En Windows hay una versión llamada 'PowerShell' o 'cmd' con comandos parecidos.\n\nEl 90% de los programadores hacemos más cosas en la terminal que con el mouse. Es muchísimo más rápido.",
        example: {
          language: "shell",
          code: "$ pwd\n/Users/dylan/proyectos\n$ mkdir mi-juego\n$ cd mi-juego\n$ ls\n(vacío)\n$ touch index.js\n$ ls\nindex.js",
        },
      },
      {
        id: "6-3",
        title: "Atajos de teclado que te hacen ver pro",
        emoji: "⚡",
        body:
          "Los programadores casi no usan el mouse. ¿Por qué? Porque el teclado es 5 veces más rápido. Memoriza estos atajos (en Mac usa ⌘ Cmd, en Windows usa Ctrl):\n\n  ⌘ + S          → Guardar\n  ⌘ + C / ⌘ + V  → Copiar / Pegar\n  ⌘ + Z          → Deshacer\n  ⌘ + Shift + Z  → Rehacer\n  ⌘ + F          → Buscar en el archivo\n  ⌘ + Shift + F  → Buscar en TODO el proyecto\n  ⌘ + P          → Abrir cualquier archivo por nombre\n  ⌘ + /          → Comentar línea\n  ⌘ + D          → Seleccionar la siguiente coincidencia\n  ⌘ + ` (acento) → Abrir terminal\n\nReto: si haces algo con el mouse 3 veces, busca el atajo. Te vas a sorprender de cuánto tiempo te ahorras.",
        example: {
          language: "text",
          code: "Velocidad:\n\nCon mouse:    File → Save → click → 1.5 segundos\nCon ⌘+S:      0.2 segundos\n\nEn un día programas miles de veces.\nCambia segundos en HORAS al final del año.",
        },
      },
    ],
    challenges: [
      {
        id: "6-c1",
        kind: "quiz",
        title: "¿Qué hace `cd ..`?",
        prompt: "En la terminal, ¿qué hace `cd ..`?",
        options: [
          "Borra todo",
          "Sale de la carpeta actual y va a la de arriba",
          "Crea dos archivos",
          "Cierra la terminal",
        ],
        correct: 1,
        explanation:
          "`cd ..` te lleva un nivel arriba en las carpetas. Es como apretar el botón de 'atrás' en Finder.",
        xp: 60,
      },
      {
        id: "6-c2",
        kind: "fillblank",
        title: "Crear una carpeta",
        prompt:
          "Quieres crear una carpeta llamada 'mi-app' desde la terminal. ¿Qué comando usas?",
        template: "___ mi-app",
        answers: ["mkdir"],
        language: "shell",
        explanation:
          "`mkdir mi-app` crea la carpeta. Después harías `cd mi-app` para entrar. Casi siempre van juntos.",
        xp: 70,
      },
      {
        id: "6-c3",
        kind: "quiz",
        title: "Atajo para guardar",
        prompt: "En VS Code en Mac, ¿qué atajo guarda el archivo?",
        options: ["F5", "⌘ + S", "⌘ + Q", "Tab"],
        correct: 1,
        explanation:
          "⌘+S es universal en Mac. En Windows sería Ctrl+S. Memorízalo, lo vas a usar miles de veces.",
        xp: 50,
      },
    ],
  },

  // ============================================================
  // MUNDO 7 — CLAUDE CODE (Nieve)
  // ============================================================
  {
    id: 7,
    slug: "claude-code",
    name: "Mundo Claude Code",
    biome: "snow",
    block: "ice",
    tagline: "Programar con IA que vive en tu terminal",
    gem: "diamond",
    reward:
      "¡Diamante ganado! Ahora sabes qué es Claude Code y cómo se usa con agentes y skills.",
    intro:
      "Bienvenido al bioma de nieve, Dylan. Aquí vive una IA súper especial: Claude Code. Imagínate a Claude (la IA de Anthropic, primos de los que hicieron ChatGPT) pero metida directo en tu terminal. Le hablas en español o inglés, le pides que cambie tu código, y ¡pum! lo hace.\n\nClaude Code es lo que tu papá usa todos los días para programar. En vez de teclear cada línea, le dice cosas como: 'crea una pantalla de login con Apple, validación de email y diseño Liquid Glass'. Y Claude la hace.\n\nEn este mundo aprenderás qué son los slash commands, los subagentes y los skills. Conceptos que van a ser cotidianos cuando seas grande.",
    lessons: [
      {
        id: "7-1",
        title: "¿Qué es Claude Code y para qué sirve?",
        emoji: "🤖",
        body:
          "Claude Code es una herramienta que pone a Claude (la IA) dentro de tu terminal. La instalas con un comando y desde ese momento, en cualquier carpeta, puedes escribir 'claude' y empezar a chatear con ella.\n\nLo MÁGICO es que Claude Code:\n• LEE tus archivos del proyecto.\n• EDITA archivos por ti.\n• Corre comandos de la terminal.\n• Recuerda lo que le dijiste antes.\n• Puede usar herramientas (como buscar en internet, navegar páginas, conectarse a bases de datos).\n\nEs como tener a un programador súper experimentado a tu lado, 24/7, que jamás se cansa y nunca dice 'eso está muy difícil'.\n\nEjemplo real: tu papá le dice \"agrega un botón de login con Apple a SpaceFree, pruébalo y haz commit\" — Claude lee el proyecto, modifica los archivos, corre las pruebas y hace el commit. En 30 segundos.",
        example: {
          language: "shell",
          code: "$ claude\n> hola\n👋 Hola! Soy Claude. ¿En qué proyecto trabajamos hoy?\n\n> agrega una pantalla de bienvenida\n[Lee tus archivos...]\n[Crea WelcomeScreen.swift]\n[Corre tests... ✓]\nListo, agregué la pantalla.",
        },
      },
      {
        id: "7-2",
        title: "Slash commands: hechizos rápidos",
        emoji: "⚡",
        body:
          "En Claude Code existen los slash commands: comandos que empiezan con `/` y hacen cosas específicas en un click. Son como hechizos guardados.\n\nLos que tu papá usa todos los días:\n\n  /init            → Crea el archivo CLAUDE.md del proyecto\n  /clear           → Limpia la conversación\n  /agents          → Muestra los subagentes disponibles\n  /sdd-new app     → Crea una nueva propuesta de desarrollo\n  /review          → Revisa tu código y sugiere mejoras\n  /help            → Lista todos los comandos\n\nTú puedes crear los tuyos. Si tienes una tarea que repites mucho (como 'haz commit con mensaje X y push'), la guardas como slash command y la disparas en un segundo.\n\nLos slash commands son las macros del programador moderno.",
        example: {
          language: "text",
          code: "Mis slash commands favoritos:\n\n/init              → arranca proyecto nuevo\n/sdd-new feature   → planea un cambio grande\n/review            → revisa el PR antes de subirlo\n/swift-developer   → llama al agente experto en iOS",
        },
      },
      {
        id: "7-3",
        title: "Subagentes: equipo de especialistas",
        emoji: "🛡️",
        body:
          "A veces una sola IA no basta — necesitas un equipo. Por eso Claude Code permite tener subagentes. Un subagente es una IA con un rol específico: experto en iOS, experto en testing, experto en marketing, experto en bases de datos.\n\nTu papá tiene 13 subagentes. Cuando necesita algo, llama al especialista correcto:\n\n• swift_developer  → para apps iOS\n• swift_test_runner → para hacer pruebas\n• swift_aso_marketing → para descripciones del App Store\n• disenadorpro → para diseño UI\n• hackerman → para ciberseguridad\n\nEs como Avengers: cada uno tiene su superpoder. Cuando hay una misión, llamas al que sirve. La IA principal (orquestador) coordina y los subagentes ejecutan. Eso se llama 'agent teams' o 'multi-agentes'.",
        example: {
          language: "text",
          code: 'Flujo típico:\n\nUsuario: "Haz una app de fitness"\n  ↓\nOrquestador planea →\n  swift_developer  → escribe código Swift\n  swift_test_runner → corre pruebas\n  disenadorpro    → mejora la UI\n  swift_aso_marketing → escribe descripción\n\n→ App lista para App Store en HORAS.',
        },
      },
    ],
    challenges: [
      {
        id: "7-c1",
        kind: "quiz",
        title: "¿Qué hace Claude Code?",
        prompt: "En una frase, ¿qué hace Claude Code?",
        options: [
          "Es un videojuego",
          "Una IA que vive en tu terminal y puede leer/editar/correr código por ti",
          "Un editor de fotos",
          "Una red social para programadores",
        ],
        correct: 1,
        explanation:
          "Exacto. Claude Code es Claude metida en la terminal con permisos para tocar tus archivos y comandos. Es como tener un copiloto experto al lado.",
        xp: 70,
      },
      {
        id: "7-c2",
        kind: "fillblank",
        title: "Slash command",
        prompt:
          "Los slash commands en Claude Code SIEMPRE empiezan con un símbolo. ¿Cuál?",
        template: "___review",
        answers: ["/"],
        language: "text",
        explanation:
          "El slash `/` es la firma del slash command. Ej: /review, /init, /agents.",
        xp: 50,
      },
      {
        id: "7-c3",
        kind: "quiz",
        title: "¿Qué es un subagente?",
        prompt: "¿Qué hace un subagente?",
        options: [
          "Es un virus",
          "Una IA con un rol específico (ej: experto en iOS) que el agente principal puede llamar",
          "Un comando para borrar archivos",
          "Una versión vieja de Claude",
        ],
        correct: 1,
        explanation:
          "Sí. Subagentes son especialistas. El orquestador llama al que necesita según la tarea. Es trabajo en equipo de IAs.",
        xp: 60,
      },
    ],
  },

  // ============================================================
  // MUNDO 8 — CODEX (Montaña)
  // ============================================================
  {
    id: 8,
    slug: "codex",
    name: "Mundo Codex",
    biome: "mountain",
    block: "stone",
    tagline: "El otro asistente de código: GPT/Codex",
    gem: "amethyst",
    reward:
      "¡Amatista para tu cofre! Sabes la diferencia entre Claude y Codex y cuándo usar cada uno.",
    intro:
      "Subimos a la montaña, Dylan. Aquí vive el rival amistoso de Claude: Codex. Codex es la herramienta de OpenAI (los que hacen ChatGPT) para programar. Funciona muy parecido a Claude Code, pero con su propia personalidad y modelos.\n\nNo hay 'mejor o peor' entre Claude y Codex. Son como Messi y Cristiano: dos súper estrellas que hacen cosas parecidas, cada uno con su estilo. Algunos programadores prefieren uno, otros prefieren el otro, y muchos usan los dos según el día.\n\nVas a aprender qué tienen en común, en qué se diferencian, y cuándo conviene usar cada uno.",
    lessons: [
      {
        id: "8-1",
        title: "GPT, ChatGPT y Codex: el árbol familiar",
        emoji: "🌲",
        body:
          "Para no confundirte, te lo paso por capas:\n\n• GPT: el cerebro. Es el modelo de IA en sí (GPT-4, GPT-4o, GPT-5...). Es como el motor de un coche.\n\n• ChatGPT: la cajita donde tú chateas con GPT. Es el coche entero. ChatGPT.com.\n\n• Codex: la versión de ChatGPT especializada en programar. Es como un coche de carreras: mismo motor, pero ajustado para hacer una sola cosa muy bien.\n\nCodex es el primo de Claude Code: vive en tu terminal, edita archivos, corre comandos. Y a veces lo llaman 'GPT-Code' o 'OpenAI Code' — es lo mismo.\n\nEn pocas palabras: Anthropic hizo Claude Code. OpenAI hizo Codex. Compiten amistosamente y ambos son geniales.",
        example: {
          language: "text",
          code: "Familia OpenAI:\n├─ GPT (modelo, el cerebro)\n│   ├─ ChatGPT (chat web)\n│   ├─ Codex (terminal para programar)\n│   └─ API (para apps)\n\nFamilia Anthropic:\n├─ Claude (modelo, el cerebro)\n│   ├─ Claude.ai (chat web)\n│   ├─ Claude Code (terminal)\n│   └─ API",
        },
      },
      {
        id: "8-2",
        title: "Cuándo usar Claude vs Codex",
        emoji: "⚖️",
        body:
          "Esto es una opinión basada en lo que tu papá ha probado, pero te sirve de guía:\n\nClaude Code tiende a brillar en:\n• Tareas largas que requieren contexto (mantener un proyecto completo en mente).\n• Refactorizar código existente.\n• Razonamiento paso a paso (planeación antes de actuar).\n• Trabajo con muchos archivos a la vez.\n• Subagentes y skills más maduros.\n\nCodex tiende a brillar en:\n• Tareas rápidas y específicas.\n• Generar código nuevo desde cero.\n• Integraciones con el ecosistema de OpenAI (DALL-E, voz, etc.).\n\nLa verdad: ambos hacen casi todo bien. Lo importante es PROBAR, ver con cuál te llevas mejor, y combinarlos. Muchos pros usamos los dos: Claude para el cerebro arquitectónico y Codex para tareas chicas rápidas.",
        example: {
          language: "text",
          code: "Sugerencia simple:\n\n¿Tarea grande con muchos archivos?\n  → Claude Code (mejor memoria/contexto)\n\n¿Tarea rápida y aislada?\n  → Codex o ChatGPT\n\n¿Necesitas multimodal (imagen + voz)?\n  → ChatGPT/Codex tiene mejor stack",
        },
      },
      {
        id: "8-3",
        title: "API: el cerebro vendido por kilo",
        emoji: "🧠",
        body:
          "Las dos compañías ofrecen sus modelos por API. Una API es una manera de pedirle a un programa de internet que haga algo y te conteste. Es como un menú de pizzería: tú pides 'una pepperoni', y por debajo el restaurante la prepara y te la entrega.\n\nCon la API de Claude o GPT, en vez de pedir pizza, pides respuestas de IA. Pagas por cada palabra que lees y que escribes (a esas palabras se les llama 'tokens'). Por eso si haces una app con IA, tienes que cuidar cuánto le pides.\n\nLas APIs son la forma en que se construyen apps con IA. Cuando uses Claude.ai o ChatGPT, por debajo, el sitio web está usando la API. Y tú, cuando seas programador, también podrás usar las APIs para hacer tus propios programas con IA.",
        example: {
          language: "python",
          code: 'import anthropic\n\ncliente = anthropic.Anthropic()\nrespuesta = cliente.messages.create(\n    model="claude-opus-4-7",\n    messages=[{"role":"user","content":"Hola Claude!"}]\n)\nprint(respuesta.content[0].text)',
          output: "¡Hola! ¿En qué puedo ayudarte hoy?",
        },
      },
    ],
    challenges: [
      {
        id: "8-c1",
        kind: "quiz",
        title: "¿Quién hizo Codex?",
        prompt: "¿Qué empresa hizo Codex?",
        options: ["Anthropic", "OpenAI", "Google", "Microsoft"],
        correct: 1,
        explanation:
          "Codex es de OpenAI (los de ChatGPT). Claude Code es de Anthropic. Son rivales amistosos.",
        xp: 50,
      },
      {
        id: "8-c2",
        kind: "quiz",
        title: "¿Qué son los tokens?",
        prompt:
          "Cuando usas la API de una IA, te cobran por 'tokens'. ¿Qué son?",
        options: [
          "Monedas de Minecraft",
          "Pedazos de palabras que la IA usa como unidades",
          "Tipos de archivo",
          "Días del mes",
        ],
        correct: 1,
        explanation:
          "Tokens son trocitos de palabras. La IA cuenta cada uno y te cobra por cantidad. 'Hola Dylan' son aprox. 3 tokens.",
        xp: 60,
      },
    ],
  },

  // ============================================================
  // MUNDO 9 — AGENTES (Nether)
  // ============================================================
  {
    id: 9,
    slug: "agentes",
    name: "Mundo Agentes",
    biome: "nether",
    block: "obsidian",
    tagline: "IAs que actúan, no sólo platican",
    gem: "redstone",
    reward:
      "¡Polvo de Redstone! Ya entiendes qué son los agentes y el tool use.",
    intro:
      "Cruzaste el portal al Nether, Dylan. Aquí vive el concepto más alucinante de la IA moderna: los agentes. Hasta ahora hablábamos con la IA y ella nos contestaba. Pero un agente es diferente: la IA actúa. Hace cosas en el mundo real.\n\nUn agente puede: leer tu calendario, mandar un email, comprar boletos en internet, navegar páginas web, hacer una reservación, escribir código y subirlo a GitHub. Todo solo, mientras tú duermes.\n\nEsto es nuevo (apenas 2024-2025), está creciendo súper rápido, y va a cambiar el mundo más que las redes sociales. Cuando seas grande, los agentes serán tan normales como Google hoy.",
    lessons: [
      {
        id: "9-1",
        title: "¿Qué hace a una IA un 'agente'?",
        emoji: "🤖",
        body:
          "Una IA normal (como ChatGPT en su modo chat) sólo platica. Le preguntas, responde, fin. Un agente es una IA con SUPERPODERES: tiene 'tools' (herramientas) que puede usar. Cuando le pides algo, decide qué herramienta usar, la usa, ve el resultado y sigue trabajando.\n\nEjemplo: le dices a un agente \"reserva un hotel en Cancún para el viernes\". El agente:\n1. Abre un navegador.\n2. Busca hoteles en Booking.\n3. Compara precios.\n4. Te avisa los top 3.\n5. Cuando le confirmas, hace la reserva con tu tarjeta.\n6. Te manda confirmación.\n\nTodo eso lo hizo SOLO. No fueron 6 chats, fue 1 instrucción y la IA pensó cada paso.\n\nLa fórmula del agente:  IA + herramientas + decisión = agente",
        example: {
          language: "text",
          code: "Anatomía de un agente:\n\n  ┌─────── IA (cerebro) ───────┐\n  │                             │\n  │  Decide qué hacer →         │\n  │      Usa herramienta →      │\n  │          Ve resultado →     │\n  │              Repite hasta listo │\n  └─────────────────────────────┘\n     │              │\n     ▼              ▼\n  Browser       Terminal\n  Email         Calendar\n  GitHub        Stripe...",
        },
      },
      {
        id: "9-2",
        title: "Tool use: las herramientas del agente",
        emoji: "🛠️",
        body:
          "'Tool use' (uso de herramientas) es cómo una IA llama a programas externos. La IA no ejecuta nada por sí sola — pide al sistema que ejecute una herramienta y le pase el resultado.\n\nLas herramientas más comunes:\n• Read: leer un archivo.\n• Write/Edit: escribir o editar archivos.\n• Bash: correr comandos en la terminal.\n• Browser: navegar páginas web.\n• Search: buscar en Google.\n• APIs: llamar a servicios externos.\n\nCuando le dices a Claude Code \"agrega un login\", lo que pasa por debajo es:\n1. Claude piensa: \"necesito ver la estructura del proyecto\". → Llama Read y Glob.\n2. Claude piensa: \"voy a crear el archivo Login.swift\". → Llama Write.\n3. Claude piensa: \"voy a probar que compile\". → Llama Bash con `swift build`.\n4. Si falló, lee el error, corrige y repite.\n\nLas herramientas son los brazos y piernas de la IA.",
        example: {
          language: "text",
          code: 'Decisiones del agente:\n\n[1] "leer proyecto" → Read(package.json)\n[2] "instalar dep" → Bash("npm install express")\n[3] "crear server" → Write(index.js, code)\n[4] "probar"      → Bash("npm start")\n[5] "subir a git"  → Bash("git push")\n\n→ Listo, sin tu intervención.',
        },
      },
      {
        id: "9-3",
        title: "MCP: el lenguaje universal de las herramientas",
        emoji: "🔌",
        body:
          "MCP significa Model Context Protocol. Es un estándar que inventó Anthropic en 2024 para que cualquier IA pueda conectarse a cualquier herramienta de la misma manera.\n\nAntes de MCP, cada IA tenía sus propias herramientas y no se podían compartir. Era un caos: si hacías un plugin para ChatGPT, no servía para Claude. Después de MCP, hay miles de servidores MCP disponibles que CUALQUIER IA puede usar:\n\n• MCP de GitHub → la IA puede crear PRs, issues, etc.\n• MCP de Supabase → la IA puede usar tu base de datos.\n• MCP de Vercel → la IA puede hacer deploys.\n• MCP de Obsidian → la IA puede tomar notas en tu vault.\n• MCP de Playwright → la IA puede navegar webs.\n\nTu papá tiene como 8 MCPs conectados a Claude Code. Cuando le pide algo, Claude tiene acceso a TODO ese arsenal. Por eso le sale tan rápido.",
        example: {
          language: "text",
          code: "Ecosistema MCP:\n\n  Claude Code\n    ├── MCP Supabase  (DB)\n    ├── MCP Vercel    (deploy)\n    ├── MCP GitHub    (código)\n    ├── MCP Playwright (browser)\n    ├── MCP Obsidian  (notas)\n    ├── MCP Engram    (memoria)\n    └── MCP Context7  (docs)\n\nUna IA con MCP es como Iron Man con todos sus trajes.",
        },
      },
    ],
    challenges: [
      {
        id: "9-c1",
        kind: "quiz",
        title: "¿Qué es un agente?",
        prompt: "¿Qué distingue a un agente de una IA normal?",
        options: [
          "Que es más caro",
          "Que puede actuar usando herramientas, no sólo conversar",
          "Que habla más lento",
          "Que sólo funciona en celular",
        ],
        correct: 1,
        explanation:
          "Sí. Un agente USA herramientas para hacer cosas reales (mandar emails, escribir código, navegar webs). Una IA chat sólo platica.",
        xp: 80,
      },
      {
        id: "9-c2",
        kind: "fillblank",
        title: "¿Qué significa MCP?",
        prompt:
          "MCP es el estándar para conectar IAs con herramientas. Significa Model ___ Protocol.",
        template: "Model ___ Protocol",
        answers: ["context", "Context"],
        language: "text",
        explanation:
          "Model Context Protocol. Lo inventó Anthropic y hoy lo usan todas las IAs serias.",
        xp: 60,
      },
      {
        id: "9-c3",
        kind: "predict",
        title: "Pasos de un agente",
        prompt:
          "Le dices al agente: 'lee mi correo y dime si llegó la confirmación de la pizza'. ¿Qué herramientas usaría, en orden?",
        language: "javascript",
        code: '// Le pides al agente:\n//   "¿llegó el correo de la pizza?"\n//\n// El agente piensa:',
        options: [
          "Sólo Search → busca pizza en Google",
          "Email.list → Email.read → te resume si encontró confirmación",
          "Bash → corre cualquier comando",
          "No puede hacer eso, sólo platica",
        ],
        correct: 1,
        explanation:
          "Eso. Primero lista los emails recientes, luego lee los relevantes, y te dice. Eso es tool use en acción.",
        xp: 90,
      },
    ],
  },

  // ============================================================
  // MUNDO 10 — ARQUITECTURA (End)
  // ============================================================
  {
    id: 10,
    slug: "arquitectura",
    name: "Mundo Arquitectura",
    biome: "end",
    block: "obsidian",
    tagline: "Frontend, backend, bases de datos, deploy. Final boss.",
    gem: "netherite",
    reward:
      "¡Lingote de Netherita! El máximo. Ahora entiendes cómo se construyen apps reales de principio a fin.",
    intro:
      "Llegaste al End, Dylan. Aquí vive el final boss del curso: la arquitectura completa de una app moderna. En este último mundo no vas a aprender un solo concepto, vas a aprender cómo TODO se conecta.\n\nCada app que usas (Roblox, Minecraft, YouTube, Spotify) está hecha de las mismas piezas: frontend (lo que ves), backend (lo que no ves, los servidores), base de datos (donde se guarda la info) y un deploy (cómo llega a tu celular). Cuando entiendes esas 4 piezas, ya puedes leer cualquier proyecto del mundo.\n\nAl final del mundo construirás (en tu cabeza y con un mini-desafío) tu primer proyecto completo.",
    lessons: [
      {
        id: "10-1",
        title: "Frontend vs backend",
        emoji: "🎨",
        body:
          "Toda app tiene dos lados:\n\nFRONTEND (Front = adelante): lo que ves y tocas. Botones, colores, animaciones, formularios. Vive en tu pantalla.\nLenguajes típicos: HTML, CSS, JavaScript, React, Swift (para iOS), Kotlin (para Android).\n\nBACKEND (Back = atrás): el cerebro escondido. Procesa, guarda, calcula. Vive en un servidor en algún lugar de internet.\nLenguajes típicos: Python, Node.js, Go, Rust, PHP.\n\nEjemplo con YouTube:\n• Tú aprietas play (frontend te muestra el botón).\n• El frontend le pide al backend: \"oye, dame el video xyz\".\n• El backend busca el video, prepara los chunks, te los manda.\n• El frontend los reproduce.\n\nEs un ping-pong constante entre los dos. La parte cool del frontend es el diseño. La parte cool del backend es la lógica y la velocidad.",
        example: {
          language: "text",
          code: "Anatomía típica:\n\n  Tu celular              Internet               Servidores\n  ┌────────┐              ┌────────┐             ┌─────────┐\n  │FRONTEND│ ←── HTTP ──→ │  CDN   │ ── pide ──→ │ BACKEND │\n  │ (UI)   │              │(rapido)│             │ (lógica)│\n  └────────┘              └────────┘             └─────────┘\n                                                       │\n                                                       ▼\n                                                ┌──────────┐\n                                                │ DATABASE │\n                                                └──────────┘",
        },
      },
      {
        id: "10-2",
        title: "Base de datos: el cofre gigante",
        emoji: "🗄️",
        body:
          "Una base de datos (DB) es donde la app guarda todo permanentemente: tus usuarios, tus posts, tus mensajes, tus puntajes. Si apagas el servidor y lo prendes de nuevo, todo sigue ahí. Eso es magia.\n\nLas dos familias principales:\n\nSQL (relacionales): organiza la info en tablas con filas y columnas, como Excel. Ejemplos: PostgreSQL, MySQL, SQLite.\n  Tabla 'usuarios':\n  | id | nombre | edad |\n  |----|--------|------|\n  | 1  | Dylan  | 9    |\n  | 2  | Alex   | 38   |\n\nNoSQL (documentos): guarda la info en pedacitos tipo JSON, sin tabla rígida. Ejemplos: MongoDB, Firestore.\n  { id:1, nombre:\"Dylan\", edad:9, hobbies:[\"Minecraft\",\"fútbol\"] }\n\nLas DBs hablan un lenguaje propio. SQL usa frases como `SELECT * FROM usuarios WHERE edad < 18`. Esa frase quiere decir: \"dame todos los usuarios menores de 18\".",
        example: {
          language: "text",
          code: 'SELECT nombre, edad\nFROM usuarios\nWHERE edad < 18\nORDER BY edad DESC;\n\n→ Resultado:\n  Dylan  | 9\n  (otro) | 12\n  (otro) | 15',
        },
      },
      {
        id: "10-3",
        title: "APIs: cómo hablan frontend y backend",
        emoji: "📡",
        body:
          "Una API (Application Programming Interface) es el menú de cosas que el backend ofrece. El frontend le pide al backend usando ese menú.\n\nLas APIs modernas usan HTTP (el mismo protocolo que tu navegador). Las acciones principales:\n\n  GET    → 'dame algo' (ver)\n  POST   → 'guarda algo nuevo' (crear)\n  PUT    → 'actualiza esto' (cambiar)\n  DELETE → 'borra esto'\n\nEjemplo:\n  GET    /usuarios/3       → \"dame los datos del usuario 3\"\n  POST   /posts            → \"guarda este post nuevo\"\n  DELETE /posts/42         → \"borra el post 42\"\n\nLa API regresa los datos en formato JSON, que es texto que parece JavaScript:\n\n  { \"id\": 3, \"nombre\": \"Dylan\", \"posts\": 12 }\n\nTODA la web moderna funciona así. Hasta los videojuegos online: el cliente llama APIs del servidor mil veces por segundo.",
        example: {
          language: "javascript",
          code: '// Frontend pide datos del usuario\nfetch("/api/usuarios/3")\n  .then(res => res.json())\n  .then(data => {\n    console.log("Hola", data.nombre);\n  });',
          output: "Hola Dylan",
        },
      },
      {
        id: "10-4",
        title: "Deploy: poner tu app en internet",
        emoji: "🚀",
        body:
          "Hacer la app es la mitad del trabajo. La otra mitad es 'deploy': subirla a internet para que cualquiera pueda usarla. Hay servicios que hacen esto súper fácil:\n\n• Vercel — el más popular para webs Next.js (¡la app que estás usando ahorita está en Vercel!).\n• Netlify — parecido a Vercel.\n• AWS, Google Cloud, Azure — los pesados, los usan empresas grandes.\n• Hostinger, DigitalOcean — más baratos, ideales para hobby.\n• App Store / Play Store — para apps de celular.\n\nEl proceso normal:\n1. Subes tu código a GitHub.\n2. Conectas Vercel a tu repo.\n3. Vercel detecta cambios y hace deploy automático.\n4. Te da una URL pública (ej: proyecto-dylan.vercel.app).\n\nEn 2 minutos puedes tener una app online accesible desde cualquier celular del mundo. Hace 20 años eso era IMPOSIBLE: necesitabas comprar servidores físicos, configurarlos toda la noche, y rezar que no se descompusieran.",
        example: {
          language: "shell",
          code: "$ git push origin main\n$ # Vercel detecta el push automáticamente\n$ # Build... ✓ 28s\n$ # Deploy... ✓\n$ # https://proyecto-dylan.vercel.app está LIVE 🎉",
        },
      },
    ],
    challenges: [
      {
        id: "10-c1",
        kind: "quiz",
        title: "Frontend o backend",
        prompt:
          "Estás haciendo una app de fútbol. La pantalla con los colores del equipo y el botón de 'jugar' — ¿es frontend o backend?",
        options: [
          "Backend",
          "Frontend",
          "Base de datos",
          "Las dos a la vez",
        ],
        correct: 1,
        explanation:
          "Frontend. Todo lo que VES y TOCAS es frontend. El backend está escondido haciendo cuentas en un servidor.",
        xp: 60,
      },
      {
        id: "10-c2",
        kind: "fillblank",
        title: "Acción HTTP correcta",
        prompt:
          "Quieres CREAR un post nuevo. ¿Qué acción HTTP usas? (GET, POST, PUT o DELETE)",
        template: "fetch(\"/api/posts\", { method: \"___\" })",
        answers: ["POST", "post"],
        language: "javascript",
        explanation:
          "POST = crear. GET = leer. PUT = actualizar. DELETE = borrar. (Hay un truquito: PUT vs PATCH, pero esos los aprenderás después.)",
        xp: 80,
      },
      {
        id: "10-c3",
        kind: "dragdrop",
        title: "Construye un proyecto: orden correcto",
        prompt:
          "Final boss, Dylan. Pon estos 5 pasos en el orden correcto para construir y publicar una app:",
        hint: "Empieza por planear, termina por compartir.",
        correctOrder: [
          "1. Diseñar pantallas y decidir qué hace la app",
          "2. Programar el frontend",
          "3. Programar el backend y conectar la base de datos",
          "4. Subir el código a GitHub",
          "5. Hacer deploy en Vercel y compartir el link",
        ],
        explanation:
          "¡Eso es! Diseñar → frontend → backend/DB → versionar en GitHub → deploy. Acabas de planear tu primera app de verdad.",
        xp: 150,
      },
    ],
  },
];

export const TOTAL_LESSONS = WORLDS.reduce(
  (acc, w) => acc + w.lessons.length,
  0,
);
export const TOTAL_CHALLENGES = WORLDS.reduce(
  (acc, w) => acc + w.challenges.length,
  0,
);
export const TOTAL_XP = WORLDS.reduce(
  (acc, w) => acc + w.challenges.reduce((a, c) => a + c.xp, 0),
  0,
);

export function findWorld(slug: string) {
  return WORLDS.find((w) => w.slug === slug);
}

export function findLesson(slug: string, lessonId: string) {
  const w = findWorld(slug);
  return w?.lessons.find((l) => l.id === lessonId);
}

export function findChallenge(slug: string, challengeId: string) {
  const w = findWorld(slug);
  return w?.challenges.find((c) => c.id === challengeId);
}

export function getNextLesson(slug: string, currentId: string) {
  const w = findWorld(slug);
  if (!w) return null;
  const idx = w.lessons.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx === w.lessons.length - 1) return null;
  return w.lessons[idx + 1];
}

export function getNextChallenge(slug: string, currentId: string) {
  const w = findWorld(slug);
  if (!w) return null;
  const idx = w.challenges.findIndex((c) => c.id === currentId);
  if (idx === -1 || idx === w.challenges.length - 1) return null;
  return w.challenges[idx + 1];
}
