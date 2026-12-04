/* CONTENIDO — "Máscaras", de Edgar Dennis (WAS Editorial) */
window.APP = {
  config: {
    app: "Edgar",
    wa: "522221257867",
    endpoint: "",           // URL del Apps Script (registro, pedidos y métricas)
    comunidad: "",          // enlace del grupo de WhatsApp de Edgar
    registro: true,
    sitio: "mascaras-libro-edgar-dennis.vercel.app",
    firmado: "libro.html#comprar",
    landing: "libro.html",
    editorial: "",          // enlace del libro en la tienda de WAS
    ml: "https://meli.la/2LqXBWM",
    amz: "https://www.amazon.com.mx/dp/9689795120"
  },

  libro: {
    titulo: "Máscaras",
    subtitulo: "Comprender cómo nace una adicción es el primer paso para recuperar tu vida",
    autor: "Edgar Dennis",
    autorCorto: "Edgar",
    editorial: "WAS Editorial",
    precio: "$379",
    portada: "libro.jpg",
    portadaCompacta: true,
    gancho: "Nadie elige convertirse en adicto. Yo tampoco lo elegí.",
    fraseFinal: { t: "La recuperación no empieza cuando dejas de consumir; empieza cuando te atreves a mirarte de frente.", r: "Contraportada" },
    actos: [],
    evento: null
  },

  voltea: {
    imgMuestras: "dibujo-muestras.jpg",
    imgCargas: "dibujo-cargas.jpg",
    muestras: "Lo que muestras",
    cargas: "Lo que cargas",
    muestro: "Lo que muestras",
    cargo: "Lo que cargas",
    nota: "Es el mismo dibujo: derecho sonríe, volteado llora."
  },

  prensa: null,
  tienda: null,

  acompanamiento: {
    kicker: "Nadie sale solo",
    titulo: "Únete a la comunidad de Edgar",
    texto: "En la comunidad de WhatsApp Edgar comparte reflexiones, herramientas para prevenir y avisos de sus pláticas. Para quien vive una adicción y para quien ama a alguien que la vive.",
    boton: "Entrar al grupo de WhatsApp",
    enviar: "Quiero unirme"
  },

  landing: {
    prefijo: "MS",
    titular: "Máscaras",
    bajada: "Comprender cómo nace una adicción es el primer paso para recuperar tu vida.",
    testBoton: "¿Qué máscara llevas puesta? Haz el test",
    paraQuienTitulo: "Este libro es para ti si…",
    paraQuien: [
      "Vives una adicción y ya no te reconoces en el espejo.",
      "Te dices “yo lo dejo cuando quiera”, pero ya lo intentaste y volviste a caer.",
      "Amas a alguien que consume y te preguntas mil veces: “¿por qué no para si dice que me ama?”.",
      "Eres madre, padre, educador o amigo y quieres prevenir antes de que sea demasiado tarde.",
      "Estás en recuperación y quieres cuidar lo que has logrado."
    ],
    historia: {
      titulo: "Por fuera lo tenía todo. Por dentro, una batalla que casi lo mata",
      parrafos: [
        "Edgar Dennis es ingeniero industrial y ocupó puestos gerenciales en empresas de distintas industrias. Tenía la familia que había soñado, amigos y una carrera. Por dentro llevaba años preso de una enfermedad que empezó mucho antes de la primera dosis.",
        "La adicción le costó empleos y dinero, y estuvo a punto de quitarle a su familia y la vida. El 5 de agosto de 2011 tocó fondo. Desde ese día vive limpio y sobrio.",
        "El título nace de un dibujo que hizo su hija cuando tenía tres años: el retrato de un hombre lleno de máscaras. Sin saberlo, ella vio lo que él no podía admitir.",
        "Hoy es consejero en adicciones certificado y acompaña a quienes atraviesan lo que él vivió. En este libro une las dos miradas: la del paciente que estuvo ahí y la del consejero que conoce la salida."
      ]
    },
    cita: { t: "La recuperación no empieza cuando dejas de consumir; empieza cuando te atreves a mirarte de frente.", r: "Edgar Dennis" },
    capitulosTitulo: "Lo que vas a encontrar",
    capitulosIntro: "Cinco capítulos para entender qué es una adicción, cómo se llega a ella y cómo se sale, más dos capítulos extra.",
    capitulos: [
      [1, "El secuestro", "Qué le pasa al cerebro en una adicción y por qué no basta con “echarle ganas”."],
      [2, "La maleza", "Cómo crece en silencio lo que nadie atiende a tiempo."],
      [3, "El origen", "La historia que empieza mucho antes de la primera dosis."],
      [4, "El infierno", "Lo que se vive por dentro y por fuera cuando la adicción toma el control."],
      [5, "La salida: RCP del alma", "Ríndete, confía, perdona: los tres procesos que le devuelven la vida a quien creía haberla perdido."],
      ["+", "La maleza", "Su discurso finalista en el concurso de oratoria Find Your Voice."],
      ["+", "Prevención de recaídas", "Acciones concretas para cuidar tu recuperación día a día."]
    ],
    testTitulo: "¿Qué máscara llevas puesta?",
    testTexto: "15 frases, tres minutos. Descubre qué máscara construiste para sobrevivir y da el primer paso para quitártela.",
    pedidoTitulo: "Tu ejemplar firmado y dedicado",
    pedidoTexto: "Déjanos tus datos y a quién va dedicado. Se abre WhatsApp con tu pedido listo para enviar.",
    precios: {
      uno: { precio: "$379", pago: "https://mpago.li/322TZuR", nota: "El precio ya incluye el envío. Al pagar, manda tu comprobante por el mismo WhatsApp." }
    },
    envio: "con envío incluido",
    entregaLocal: "",
    voltea: {
      img: "dibujo.jpg",
      kicker: "El dibujo de la portada",
      titulo: "Lo que muestras y lo que cargas",
      texto: "Este dibujo lo hizo la hija de Edgar cuando tenía tres años: el retrato de un hombre lleno de máscaras. Derecho, sonríe. Volteado, llora. Así se vive una adicción: por fuera, todo bien; por dentro, una batalla que nadie ve.",
      muestras: { t: "Lo que muestras", s: "Así te ven los demás" },
      cargas: { t: "Lo que cargas", s: "Así te sientes por dentro" },
      boton: "Voltéalo",
      botonVolver: "Regrésalo",
      cierre: "¿Y tú? ¿Qué cargas detrás de lo que muestras?",
      cta: "Descubre tu máscara"
    },
    gancho: {
      kicker: "Antes de seguir",
      preguntas: [
        "¿Alguna vez dijiste “no pasa nada” cuando sí pasaba?",
        "¿Te muestras fuerte para que nadie vea lo que cargas?",
        "¿Buscas algo que apague lo que sientes?"
      ],
      titulo: "Detrás de cada respuesta hay una máscara. Descubre cuál llevas tú.",
      boton: "Descubre tu máscara",
      nota: "15 frases, tres minutos. Gratis."
    },
    comprarTitulo: "¿Cómo quieres tu libro?",
    comprarTexto: "Elige la forma que te quede mejor.",
    dedicado: { titulo: "Firmado y dedicado por Edgar", texto: "Edgar lo dedica a mano para ti o para quien elijas y te lo enviamos por paquetería." },
    textoML: "Compra con tu cuenta de Mercado Libre.",
    textoAmz: "Compra con tu cuenta de Amazon.",
    combo: null,
    faq: [
      ["¿Cuál opción me conviene?", "Si lo quieres firmado y dedicado por Edgar, pídelo aquí: cuesta $379 con envío incluido. Si prefieres comprar con tu cuenta, elige Mercado Libre o Amazon."],
      ["¿Cómo pago el ejemplar dedicado?", "Con tarjeta o transferencia a través de Mercado Pago. Al enviar tu pedido aparece el botón de pago."],
      ["¿Cuándo envían el ejemplar dedicado?", "Edgar lo dedica y lo enviamos por paquetería en cuanto se confirma tu pago."],
      ["¿Puedo regalarlo?", "Sí. Escribe el nombre de la persona en la dedicatoria y la dirección donde quieres que llegue. Puede ser un buen primer paso para alguien que amas."],
      ["¿Puedo pedir más de uno?", "Sí. En el pedido dedicado eliges la cantidad, y cada ejemplar puede llevar su dedicatoria; escríbelo en el mensaje especial."]
    ],
    redes: [["Instagram", "https://www.instagram.com/edgardennis.oficial"]]
  },

  escena: "escena.jpg",
  logo: "",
  logoClaro: "",

  textos: {
    empezar: "Mirarme de frente",
    resultado: "la máscara que más llevas es",
    caja1: "La máscara",
    caja2: "Lo que puedes recuperar",
    tarjeta: "La máscara que me estoy quitando",
    tarjeta2: "Lo que estoy recuperando",
    ritualTitulo: "7 días para mirarte de frente",
    nota: "¿Qué máscara estás listo para soltar?",
    firmado: "Pide tu ejemplar",
    notaIntro: "Un ejercicio de reflexión basado en el libro. No es un diagnóstico.",
    pieLegal: "Ejercicio de reflexión; no es un diagnóstico ni sustituye atención profesional. Si tú o alguien que amas necesita orientación sobre una adicción, llama a la Línea de la Vida: 800 911 2000 (gratuita, 24 horas)."
  },

  etiquetas: { inicio: "Máscaras", preguntas: "El origen", resultado: "Mirarte de frente", ritual: "La salida" },

  tema: { cielo1: "#e9875a", cielo2: "#f3c08c", cielo3: "#f8ece2", fuerte: "#1f2340", acento: "#b08a3e", suave: "#e8d3b4", texto: "#1f2340", fondo: "#fbf7f2" },

  ritual: [
    ["Nómbrala", "Escribe: la máscara que más llevo es {nombreMin}. ¿Desde cuándo la uso? ¿Para qué me sirvió?"],
    ["{tecnica} · 1", "{paso1}"],
    ["{tecnica} · 2", "{paso2}"],
    ["{tecnica} · 3", "{paso3}"],
    ["Lo que muestras y lo que cargas", "Escribe dos columnas: lo que le muestras a los demás y lo que cargas por dentro. Después escribe lo que quieres recuperar: {naceMin}."],
    ["Lee el capítulo {cap}", "“{capTitulo}”. Subraya la frase que más te confronte."],
    ["Si no es ahora, ¿cuándo?", "Cuéntale a alguien de confianza qué máscara estás soltando. Decirlo en voz alta es el primer paso de la salida."]
  ],

  intro: {
    titulo: "¿Qué máscara llevas puesta?",
    texto: "Todos mostramos algo por fuera y cargamos otra cosa por dentro. 15 frases, tres minutos: descubre qué máscara construiste para sobrevivir y da el primer paso para quitártela.",
    verso: { t: "Nadie elige convertirse en adicto. Yo tampoco lo elegí.", r: "Edgar Dennis, Máscaras" }
  },

  escala: ["Nada", "Un poco", "Mucho, así soy yo"],

  resultados: {
    A: {
      nombre: "El que puede con todo", define: "Sostener una imagen de fuerza para no pedir ayuda",
      muestras: "Que puedes con todo y no necesitas a nadie.",
      cargas: "El cansancio de sostenerlo todo solo.",
      nace: "La libertad de decir: necesito ayuda",
      cap: 5, capTitulo: "La salida: RCP del alma",
      reflexion: "Construiste la imagen de alguien que siempre puede, que no necesita a nadie y que lo tiene controlado. Esa imagen te protegió, pero también te dejó solo con lo que más pesa. Decir “no puedo solo” no es una derrota: es el acto más valiente de todos.",
      cita: "Aceptar que tengo un problema, que no puedo solo y que necesito ayuda.",
      verso: null,
      tecnica: { titulo: "Ríndete", pasos: [
        "Escribe qué estás tratando de sostener solo en este momento, sin minimizarlo.",
        "Nombra a una persona que ya conozca el camino y pueda ayudarte: un médico, un terapeuta, un grupo de apoyo o un familiar de confianza.",
        "Pide ayuda esta semana y llega diciendo toda la verdad, sin guardarte nada. La ayuda no llega si la puerta se abre a medias."] },
      audio: ""
    },
    B: {
      nombre: "El “no pasa nada”", define: "Minimizar lo que empieza a crecer",
      muestras: "Que todo está bajo control.",
      cargas: "Lo que crece en silencio porque nadie lo atiende.",
      nace: "La atención que cuida tu jardín",
      cap: 2, capTitulo: "La maleza",
      reflexion: "Lo que no se atiende no desaparece: crece en silencio. “Es solo una vez”, “no es para tanto”, “lo tengo bajo control”. Mirar a tiempo no es exagerar, es cuidarte.",
      cita: "La adicción no creó el problema; como la maleza, solo encontró la grieta que nadie había reparado y creció dentro de ella.",
      verso: null,
      tecnica: { titulo: "Revisa tu jardín", pasos: [
        "Haz una lista de las veces que este mes te dijiste “no pasa nada” o “no es para tanto”.",
        "Elige una cosa de esa lista y atiéndela hoy, antes de que crezca.",
        "Pregúntale a alguien de confianza qué ve en tu jardín, y escúchalo aunque no te guste lo que diga."] },
      audio: ""
    },
    C: {
      nombre: "El que siente demasiado", define: "Callar una sensibilidad que nadie te enseñó a manejar",
      muestras: "Que nada te afecta.",
      cargas: "Emociones intensas que nadie te enseñó a manejar.",
      nace: "Tu sensibilidad como fortaleza",
      cap: 3, capTitulo: "El origen",
      reflexion: "Sentir con intensidad no te hace débil. El problema empieza cuando nadie te enseña qué hacer con lo que sientes y aprendes a esconderlo o a apagarlo.",
      cita: "No es un defecto de carácter; es una característica con la que se nace.",
      verso: null,
      tecnica: { titulo: "Nombra lo que sientes", pasos: [
        "Tres veces al día, detente y nombra en una palabra lo que sientes.",
        "Escribe una situación que te dolió más de lo que los demás entendieron.",
        "Comparte lo que sentiste con una persona segura, sin justificarte."] },
      audio: ""
    },
    D: {
      nombre: "La herida sin perdonar", define: "Cargar con un resentimiento o una culpa que no se ha cerrado",
      muestras: "Que eso ya quedó atrás.",
      cargas: "Un resentimiento o una culpa que te sigue quemando.",
      nace: "El perdón que corta la cadena",
      cap: 5, capTitulo: "La salida: RCP del alma",
      reflexion: "Debajo de mucho dolor hay resentimiento: hacia alguien que no estuvo, hacia la vida o hacia ti mismo. Mientras lo cargas, el que se quema eres tú. Perdonar no es olvidar ni decir que estuvo bien: es dejar de definirte por la herida.",
      cita: "Perdonar es soltar el veneno que cargas tú, queriendo que le haga daño al otro.",
      verso: null,
      tecnica: { titulo: "Perdona", pasos: [
        "Toma la decisión: escribe el nombre de quien te falta perdonar, aunque seas tú, y qué te ha costado cargar con eso.",
        "Imagina al niño que fuiste y dile lo que quizá nadie le dijo a tiempo: “Te veo. Entiendo que estabas sufriendo. Solo necesitabas ayuda y no sabías cómo pedirla”.",
        "Escribe una carta de perdón. No tienes que enviarla. Si es una culpa tuya, conviértela en responsabilidad: ¿qué puedo reparar a partir de hoy?"] },
      audio: ""
    },
    E: {
      nombre: "El que necesita escapar", define: "Buscar algo que apague lo que sientes",
      muestras: "Que solo te estás relajando o divirtiendo.",
      cargas: "Un dolor que buscas apagar para no sentirlo.",
      nace: "Aprender a vivir la vida tal y como es",
      cap: 1, capTitulo: "El secuestro",
      reflexion: "Cuando algo duele, buscas algo que lo calme rápido: una copa, la pantalla, la comida, el trabajo o cualquier otra salida. Funciona un rato, pero el alivio se vuelve costumbre y la costumbre, necesidad. Nadie elige convertirse en adicto; el camino casi siempre empieza buscando alivio.",
      cita: "Nadie elige convertirse en adicto. Yo tampoco lo elegí.",
      verso: null,
      tecnica: { titulo: "Rompe el ritual", pasos: [
        "Haz tu lista de “zonas rojas”: lugares, personas, horarios, canciones u olores que te empujan a buscar ese escape.",
        "Rompe el ritual: si siempre ocurre a la misma hora, llena ese momento con algo incompatible, como salir a caminar, bañarte, ir al gimnasio o llamar a alguien.",
        "Busca tus “zonas verdes” y una red limpia: un lugar y una persona que celebren tu nueva vida. Si estás solo, busca un grupo de apoyo o un especialista."] },
      audio: ""
    }
  },

  reactivos: [
    ["A", "Cuando algo me supera, prefiero resolverlo solo antes que pedir ayuda."],
    ["B", "Cuando algo me preocupa, me digo: “es solo una vez, no pasa nada”."],
    ["C", "Una crítica o una mirada de desaprobación me duele por días."],
    ["D", "Hay alguien a quien todavía no he podido perdonar."],
    ["E", "Cuando algo me duele, busco algo que me haga sentir mejor rápido."],
    ["A", "Me importa mucho que los demás me vean fuerte y en control."],
    ["B", "Dejo para después lo que sé que tendría que atender hoy."],
    ["C", "Siento las cosas con más intensidad que la gente a mi alrededor."],
    ["D", "Cargo con culpa por cosas que hice o que dejé de hacer."],
    ["E", "Hay algo que uso para no sentir: alcohol, pantallas, comida, trabajo u otra cosa."],
    ["A", "Por fuera parece que todo va bien, aunque por dentro estoy cansado."],
    ["B", "Me doy cuenta de los problemas cuando ya crecieron demasiado."],
    ["C", "Me da vergüenza mostrar lo que siento, así que mejor lo callo."],
    ["D", "Siento que repito heridas que viví en mi familia."],
    ["E", "He prometido dejar algo y he vuelto a caer."]
  ],

  credito: null
};
