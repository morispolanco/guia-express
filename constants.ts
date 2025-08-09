
import { Module } from './types';

export const modulesData: Module[] = [
    {
        id: "module1",
        title: "Módulo 1: Comunicación",
        lessons: [
            {
                id: "lesson1-1",
                title: "Lección 1.1: Proceso de Comunicación",
                declarativeContent: "Definición del proceso de comunicación y sus elementos.",
                proceduralContent: "Definición de los elementos fundamentales de la comunicación y otros componentes (emisor, receptor, mensaje, código, canal, contexto, ruido) e identificación de estos elementos en distintos actos comunicativos.",
                exampleHtml: `<h4>Ejemplo:</h4><p>En una conversación entre dos amigos:</p><ul><li><strong>Emisor:</strong> La persona que habla</li><li><strong>Receptor:</strong> La persona que escucha</li><li><strong>Mensaje:</strong> El contenido de lo que se dice</li><li><strong>Código:</strong> El idioma español</li><li><strong>Canal:</strong> El aire (sonidos)</li><li><strong>Contexto:</strong> La situación en la que se desarrolla la conversación</li><li><strong>Ruido:</strong> Sonidos externos que pueden interferir en la comunicación</li></ul>`,
            },
            {
                id: "lesson1-2",
                title: "Lección 1.2: Funciones del Lenguaje",
                declarativeContent: "Definición de las funciones del lenguaje (informativa, emotiva, apelativa, poética, fática, metalingüística).",
                proceduralContent: "Identificación de las funciones del lenguaje en oraciones, párrafos y textos, y reconocimiento de las relaciones existentes entre los elementos de la comunicación y las funciones del lenguaje.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Función informativa o referencial:</strong> "La Tierra gira alrededor del Sol." (Transmite información objetiva)</li><li><strong>Función emotiva o expresiva:</strong> "¡Estoy tan feliz hoy!" (Expresa sentimientos del emisor)</li><li><strong>Función apelativa o conativa:</strong> "Por favor, cierra la puerta." (Busca una reacción del receptor)</li><li><strong>Función poética o estética:</strong> "En el silencio solo se escucha el susurro del viento." (Preocupa la forma del mensaje)</li><li><strong>Función fática:</strong> "Hola, ¿me escuchas?" (Establece, mantiene o finaliza la comunicación)</li><li><strong>Función metalingüística:</strong> "La palabra 'casa' es un sustantivo." (Usa el lenguaje para hablar del lenguaje)</li></ul>`,
            },
             {
                id: "lesson1-3",
                title: "Lección 1.3: Argumentación",
                declarativeContent: "Definición de juicio, razonamiento y argumentación. Estructura y características del juicio, del razonamiento y de la argumentación. Elementos de la argumentación: apertura, desarrollo, cierre. Tipos de argumentación, según contenido, finalidad, capacidad persuasiva, función. Silogismos: definición, estructura, tipos y reglas. Falacias: definición, clasificación y principales tipos.",
                proceduralContent: "Distinción de la estructura y características del juicio, del razonamiento y de la argumentación. Identificación de los elementos de la argumentación. Diferenciación de los tipos de argumentación.",
                exampleHtml: `<h4>Ejemplo:</h4><p><strong>Estructura de la argumentación:</strong></p><ul><li><strong>Apertura:</strong> Presentación del tema y tesis. Ejemplo: "El uso de energías renovables es fundamental para el futuro del planeta."</li><li><strong>Desarrollo:</strong> Argumentos que respaldan la tesis. Ejemplo: "Las energías renovables no producen emisiones de CO2, son inagotables y cada vez más accesibles económicamente."</li><li><strong>Cierre:</strong> Conclusión que refuerza la tesis. Ejemplo: "Por lo tanto, es imperativo que los gobiernos y ciudadanos promuevan y adopten fuentes de energía renovable."</li></ul><p><strong>Silogismo:</strong></p><ul><li><strong>Premisa mayor:</strong> Todos los mamíferos tienen vértebras.</li><li><strong>Premisa menor:</strong> El perro es un mamífero.</li><li><strong>Conclusión:</strong> El perro tiene vértebras.</li></ul>`,
            },
        ],
    },
    {
        id: "module2",
        title: "Módulo 2: Lenguaje",
        lessons: [
            {
                id: "lesson2-1",
                title: "Lección 2.1: Niveles de la lengua",
                declarativeContent: "Estudio de los diferentes registros o niveles de uso de la lengua según la situación comunicativa y el nivel sociocultural del hablante.",
                proceduralContent: "Identificación de los niveles de la lengua (superestándar, estándar y subestándar) en diferentes textos o diálogos. Diferenciación entre lengua culta, coloquial, popular y vulgar.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Nivel Superestándar (Científico-técnico, literario):</strong> "La ontología estudia el ser en cuanto tal."</li><li><strong>Nivel Estándar (Culto, Coloquial):</strong> "Vamos al cine esta tarde."</li><li><strong>Nivel Subestándar (Popular, Vulgar):</strong> "Haiga lo que haiga, yo voy."</li></ul>`
            },
            {
                id: "lesson2-2",
                title: "Lección 2.2: Vicios del lenguaje",
                declarativeContent: "Definición de los vicios del lenguaje como usos incorrectos que atentan contra la claridad y pureza del idioma.",
                proceduralContent: "Reconocimiento de barbarismos, solecismos, cacofonías, anfibologías, redundancias y otros vicios comunes en la expresión oral y escrita.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Barbarismo:</strong> "Comprastes" en lugar de "Compraste".</li><li><strong>Solecismo:</strong> "Hubieron muchos problemas" en lugar de "Hubo muchos problemas".</li><li><strong>Cacofonía:</strong> "Parece que aparece por allá."</li><li><strong>Redundancia:</strong> "Subir para arriba."</li></ul>`
            }
        ],
    },
    {
        id: "module3",
        title: "Módulo 3: Ortografía",
        lessons: [
             {
                id: "lesson3-1",
                title: "Lección 3.1: Uso de mayúsculas",
                declarativeContent: "Reglas generales y casos especiales del uso de las letras mayúsculas.",
                proceduralContent: "Aplicación correcta de las mayúsculas al inicio de oración, en nombres propios, siglas, después de punto, etc.",
                exampleHtml: `<h4>Ejemplo:</h4><p>Se escribe con mayúscula:</p><ul><li>Al principio de un escrito: "<strong>H</strong>oy es un buen día."</li><li>Nombres propios: "<strong>M</strong>aría, <strong>G</strong>uatemala, <strong>O</strong>céano <strong>P</strong>acífico."</li><li>Siglas: "<strong>ONU</strong> (Organización de las Naciones Unidas)."</li></ul>`
            },
            {
                id: "lesson3-2",
                title: "Lección 3.2: Acentuación",
                declarativeContent: "Reglas de acentuación gráfica (tilde) en palabras agudas, graves, esdrújulas y sobreesdrújulas. Diptongo, triptongo e hiato.",
                proceduralContent: "Clasificación de palabras según su sílaba tónica y aplicación de la tilde según las reglas generales y casos de tilde diacrítica.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Aguda con tilde:</strong> canci<strong>ón</strong> (termina en 'n').</li><li><strong>Grave con tilde:</strong> <strong>á</strong>rbol (no termina en 'n', 's' o vocal).</li><li><strong>Esdrújula:</strong> tel<strong>é</strong>fono (siempre llevan tilde).</li><li><strong>Tilde diacrítica:</strong> "<strong>Tú</strong> tienes <strong>tu</strong> libro."</li></ul>`
            },
            {
                id: "lesson3-3",
                title: "Lección 3.3: Signos de puntuación",
                declarativeContent: "Función y uso correcto de los principales signos de puntuación: punto, coma, punto y coma, dos puntos, puntos suspensivos, comillas, paréntesis, signos de interrogación y exclamación.",
                proceduralContent: "Utilización adecuada de los signos de puntuación para dar sentido, claridad y estructura a los textos.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Coma enumerativa:</strong> "Compré pan, leche, huevos y queso."</li><li><strong>Punto y coma:</strong> "Trabajó toda la noche; sin embargo, no terminó el proyecto."</li><li><strong>Dos puntos:</strong> "Querida amiga: Te escribo para contarte..."</li></ul>`
            }
        ],
    },
    {
        id: "module4",
        title: "Módulo 4: Gramática y Vocabulario",
        lessons: [
            {
                id: "lesson4-1",
                title: "Lección 4.1: Categorías gramaticales",
                declarativeContent: "Clasificación de las palabras según su función en la oración: sustantivos, adjetivos, pronombres, determinantes, verbos, adverbios, preposiciones, conjunciones e interjecciones.",
                proceduralContent: "Identificación de las diferentes categorías gramaticales en oraciones y textos.",
                exampleHtml: `<h4>Ejemplo:</h4><p>En la oración "El perro grande corre rápidamente":</p><ul><li><strong>El:</strong> Determinante (artículo)</li><li><strong>perro:</strong> Sustantivo</li><li><strong>grande:</strong> Adjetivo</li><li><strong>corre:</strong> Verbo</li><li><strong>rápidamente:</strong> Adverbio</li></ul>`
            },
            {
                id: "lesson4-2",
                title: "Lección 4.2: La oración y sus partes",
                declarativeContent: "Definición de oración. Estructura básica de la oración simple: sujeto y predicado. Tipos de sujeto y predicado.",
                proceduralContent: "Análisis de oraciones para identificar el sujeto, el predicado y sus respectivos núcleos.",
                exampleHtml: `<h4>Ejemplo:</h4><p>Oración: "Los estudiantes aplicados leen muchos libros."</p><ul><li><strong>Sujeto:</strong> Los estudiantes aplicados</li><li><strong>Predicado:</strong> leen muchos libros</li><li><strong>Núcleo del sujeto:</strong> estudiantes</li><li><strong>Núcleo del predicado:</strong> leen</li></ul>`
            },
            {
                id: "lesson4-3",
                title: "Lección 4.3: Relaciones semánticas",
                declarativeContent: "Estudio del significado de las palabras: sinonimia, antonimia, homonimia (homófonas y homógrafas) y paronimia.",
                proceduralContent: "Diferenciación y uso adecuado de sinónimos, antónimos, homónimos y parónimos para enriquecer el vocabulario y evitar ambigüedades.",
                exampleHtml: `<h4>Ejemplo:</h4><ul><li><strong>Sinónimos:</strong> feliz / contento</li><li><strong>Antónimos:</strong> alto / bajo</li><li><strong>Homófonas (suenan igual):</strong> hola / ola</li><li><strong>Parónimos (parecidas):</strong> aptitud / actitud</li></ul>`
            }
        ],
    },
    {
        id: "module5",
        title: "Módulo 5: Exposición Oral y Escrita",
        lessons: [
            {
                id: "lesson5-1",
                title: "Lección 5.1: El párrafo",
                declarativeContent: "Definición, estructura (idea principal e ideas secundarias) y características de un párrafo. Tipos de párrafo (introductorio, de desarrollo, de conclusión).",
                proceduralContent: "Redacción de párrafos coherentes y cohesionados, identificando y desarrollando una idea principal clara.",
                exampleHtml: `<h4>Ejemplo de Párrafo de Desarrollo:</h4><p><strong>(Idea Principal)</strong> La tecnología ha transformado radicalmente la educación en las últimas décadas. <strong>(Idea Secundaria)</strong> Plataformas en línea permiten el acceso a cursos de universidades prestigiosas desde cualquier parte del mundo. <strong>(Idea Secundaria)</strong> Además, herramientas interactivas como simuladores y laboratorios virtuales enriquecen la experiencia de aprendizaje. <strong>(Idea Secundaria)</strong> Esto ha democratizado el conocimiento y ha ofrecido nuevas oportunidades para estudiantes y profesionales.</p>`
            },
            {
                id: "lesson5-2",
                title: "Lección 5.2: El resumen y la síntesis",
                declarativeContent: "Diferencia entre resumen y síntesis. Técnicas para elaborar resúmenes y síntesis de manera efectiva.",
                proceduralContent: "Aplicación de técnicas de subrayado, anotación y esquematización para extraer las ideas principales de un texto y elaborar un resumen objetivo o una síntesis interpretativa.",
                exampleHtml: `<h4>Diferencia Clave:</h4><ul><li><strong>Resumen:</strong> Reduce un texto a sus ideas principales, usando las palabras del autor. Es objetivo.</li><li><strong>Síntesis:</strong> Reorganiza e integra las ideas principales de uno o más textos con las palabras propias, añadiendo una interpretación personal. Es más subjetivo y constructivo.</li></ul>`
            },
            {
                id: "lesson5-3",
                title: "Lección 5.3: Técnicas de exposición oral",
                declarativeContent: "Elementos de una buena exposición oral: planificación, estructura, lenguaje corporal, uso de la voz y material de apoyo.",
                proceduralContent: "Planificación y práctica de una exposición oral, controlando el nerviosismo y utilizando recursos verbales y no verbales para mantener la atención de la audiencia.",
                exampleHtml: `<h4>Consejos para una Exposición Oral:</h4><ul><li><strong>Planifica:</strong> Estructura tu discurso en introducción, desarrollo y conclusión.</li><li><strong>Ensaya:</strong> Practica varias veces para dominar el contenido y el tiempo.</li><li><strong>Habla claro:</strong> Modula tu voz en volumen y velocidad.</li><li><strong>Contacto visual:</strong> Mira a diferentes personas de la audiencia.</li><li><strong>Apóyate:</strong> Utiliza diapositivas sencillas con imágenes y poco texto.</li></ul>`
            }
        ],
    },
    {
        id: "module6",
        title: "Módulo 6: Comprensión Lectora",
        lessons: [
            {
                id: "lesson6-1",
                title: "Lección 6.1: Niveles de comprensión lectora",
                declarativeContent: "Descripción de los tres niveles principales de la comprensión lectora: literal, inferencial y crítico.",
                proceduralContent: "Práctica de la lectura en sus diferentes niveles: identificar información explícita (literal), deducir información implícita (inferencial) y emitir juicios sobre el texto (crítico).",
                exampleHtml: `<h4>Ejemplo con un texto: "El niño corría con un abrigo grueso."</h4><ul><li><strong>Nivel Literal:</strong> ¿Qué llevaba puesto el niño? -> Un abrigo grueso.</li><li><strong>Nivel Inferencial:</strong> ¿Qué estación del año podría ser? -> Invierno u otoño (hacía frío).</li><li><strong>Nivel Crítico:</strong> ¿Crees que es adecuado que un niño corra abrigado? -> Depende del contexto, podría ser bueno para entrar en calor o malo si se sobrecalienta.</li></ul>`
            },
            {
                id: "lesson6-2",
                title: "Lección 6.2: Ideas principales y secundarias",
                declarativeContent: "Diferenciación entre la idea principal (lo más importante que el autor dice sobre el tema) y las ideas secundarias (que explican, ejemplifican o amplían la idea principal).",
                proceduralContent: "Identificación de la idea principal y las ideas secundarias en párrafos y textos completos.",
                exampleHtml: `<h4>Ejemplo:</h4><p>"Los bosques son vitales para el planeta <strong>(Idea Principal)</strong>. Producen oxígeno, regulan el clima y son el hogar de millones de especies <strong>(Ideas Secundarias)</strong>."</p>`
            },
            {
                id: "lesson6-3",
                title: "Lección 6.3: Tipos de texto",
                declarativeContent: "Clasificación de los textos según su intención comunicativa: narrativo, descriptivo, expositivo, argumentativo e instructivo.",
                proceduralContent: "Reconocimiento de la estructura y características de diferentes tipos de texto para mejorar su comprensión.",
                exampleHtml: `<h4>Ejemplos de Tipos de Texto:</h4><ul><li><strong>Narrativo:</strong> "Había una vez un rey..." (Cuenta una historia).</li><li><strong>Descriptivo:</strong> "La casa era grande, con paredes blancas y un tejado rojo." (Describe cómo es algo).</li><li><strong>Argumentativo:</strong> "Se debe prohibir fumar en lugares públicos para proteger la salud de todos." (Defiende una idea).</li><li><strong>Expositivo:</strong> "El sistema solar está compuesto por el Sol y los planetas que giran a su alrededor." (Explica un tema).</li></ul>`
            }
        ],
    },
];
