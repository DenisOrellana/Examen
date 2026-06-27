// DATASETS FOR THE EXAM REVIEW

const section1Data = [
    {
        id: 1,
        text: "La Ingeniería de Software es equivalente a la programación o codificación de software.",
        correct: 0, // 0 = Falso, 1 = Verdadero
        justification: "La codificación es únicamente una etapa del Ciclo de Vida del Desarrollo de Software (SDLC). La Ingeniería de Software es una disciplina de ingeniería completa que abarca la elicitación de requisitos, diseño de arquitectura, pruebas de calidad, despliegue, mantenimiento y gestión de proyectos."
    },
    {
        id: 2,
        text: "El modelo de desarrollo Waterfall es el más recomendado para proyectos con requisitos cambiantes y entornos de alta incertidumbre.",
        correct: 0,
        justification: "El modelo Waterfall (Cascada) es rígido y secuencial, ideal solo para proyectos con requisitos estables y bien conocidos desde el inicio. Para entornos de alta incertidumbre y requisitos cambiantes se recomiendan marcos ágiles como Scrum o Kanban."
    },
    {
        id: 3,
        text: "El principio de Responsabilidad Única (SRP) establece que una clase debe tener una sola razón para cambiar.",
        correct: 1,
        justification: "Es Verdadero. Propuesto por Robert C. Martin, establece que una clase debe tener una sola responsabilidad, lo que significa que solo debe responder a un único actor o tipo de usuario que justifique cambios en ella."
    },
    {
        id: 4,
        text: "El diagrama de secuencia en UML muestra la estructura estática de las clases y sus relaciones.",
        correct: 0,
        justification: "El diagrama de secuencia es un diagrama de comportamiento dinámico que describe la interacción temporal entre objetos y cómo se envían mensajes entre sí a lo largo del tiempo. La estructura estática se modela a través de los Diagramas de Clases."
    },
    {
        id: 5,
        text: "Los requisitos no funcionales son menos importantes que los funcionales en un sistema de software.",
        correct: 0,
        justification: "Ambos tipos de requisitos son críticos. Mientras los funcionales definen qué hace el sistema, los no funcionales (desempeño, seguridad, portabilidad, usabilidad) definen cómo se comporta y su calidad. Un sistema funcional pero lento o inseguro es inservible."
    },
    {
        id: 6,
        text: "La deuda técnica se refiere exclusivamente a errores de programación cometidos por desarrolladores novatos.",
        correct: 0,
        justification: "La deuda técnica es una metáfora de los costos futuros causados por elegir soluciones fáciles y rápidas en lugar de un enfoque limpio. Puede ser introducida conscientemente por programadores de cualquier nivel por presiones de tiempo, falta de refactorización o cambios de arquitectura."
    },
    {
        id: 7,
        text: "En Clean Architecture, las dependencias deben apuntar hacia las capas externas (frameworks y bases de datos).",
        correct: 0,
        justification: "Es lo contrario: la regla de dependencia de Clean Architecture establece que el flujo de dependencias de código fuente debe apuntar siempre hacia las capas internas (entidades y reglas de negocio). Las capas de negocio nunca deben saber nada sobre la base de datos o frameworks externos."
    },
    {
        id: 8,
        text: "El lenguaje Gherkin se utiliza para escribir criterios de aceptación en formato BDD (Behavior-Driven Development).",
        correct: 1,
        justification: "Es Verdadero. Gherkin es un lenguaje legible por humanos estructurado bajo la sintaxis 'Given-When-Then' (Dado, Cuando, Entonces) que permite definir escenarios de comportamiento entendidos por clientes, desarrolladores y herramientas automatizadas."
    },
    {
        id: 9,
        text: "La IA generativa es capaz de tomar decisiones de arquitectura compleja sin necesidad de supervisión humana.",
        correct: 0,
        justification: "La IA generativa es una excelente herramienta para sugerir patrones, refactorizar y automatizar tareas, pero carece de juicio analítico profundo, comprensión del negocio real, ética técnica y responsabilidad, por lo que la supervisión y toma de decisiones por arquitectos humanos es mandatoria."
    },
    {
        id: 10,
        text: "El diagrama de clases en UML utiliza multiplicidades como '1', '0..*' y '1..*' para definir cardinalidades en las relaciones entre clases.",
        correct: 1,
        justification: "Es Verdadero. Las multiplicidades en UML indican la cantidad de instancias de una clase que pueden relacionarse con una instancia de otra clase (ej. 1 a muchos, cero a muchos)."
    }
];

const section2Data = [
    {
        id: "A",
        textBefore: "El acrónimo SOLID corresponde a: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation y",
        textAfter: ".",
        answers: ["dependency inversion", "inversion de dependencias", "inversion de dependencia", "dependency inversion principle"],
        correctText: "Dependency Inversion (Inversión de Dependencias)",
        explanation: "DIP establece que los módulos de alto nivel no deben depender de módulos de bajo nivel; ambos deben depender de abstracciones. Además, las abstracciones no deben depender de los detalles, sino los detalles de las abstracciones."
    },
    {
        id: "B",
        textBefore: "Las cinco fases del SDLC (Ciclo de Vida del Software) son: Requisitos, Diseño,",
        textAfter: ", Pruebas y Mantenimiento.",
        answers: ["implementacion", "desarrollo", "codificacion", "programacion", "construccion", "implementación", "codificación", "programación", "construcción"],
        correctText: "Implementación / Desarrollo (Codificación)",
        explanation: "La fase de implementación o desarrollo es donde se escribe el código fuente que materializa los requisitos y el diseño arquitectónico definidos previamente."
    },
    {
        id: "C",
        textBefore: "El formato estándar para escribir historias de usuario es: 'Como",
        textAfter: ", quiero [acción] para [beneficio]'.",
        answers: ["rol", "usuario", "tipo de usuario", "actor", "como", "quien"],
        correctText: "Como [Rol / Usuario]",
        explanation: "La plantilla clásica de historia de usuario se compone de tres partes: el Rol (quién se beneficia), la Acción (qué quiere hacer) y el Beneficio (por qué lo necesita)."
    },
    {
        id: "D",
        textBefore: "El diagrama UML que muestra el ciclo de vida de un objeto, incluyendo estados y transiciones, se llama diagrama de",
        textAfter: ".",
        answers: ["estados", "estado", "maquina de estados", "máquina de estados"],
        correctText: "Estados (State Machine Diagram)",
        explanation: "Este diagrama describe el comportamiento de un objeto individual modelando sus diferentes estados posibles y los eventos que causan las transiciones entre ellos."
    },
    {
        id: "E",
        textBefore: "En Gherkin, los escenarios se construyen con las palabras clave Given, When, Then y",
        textAfter: ".",
        answers: ["and", "but", "y", "pero", "y/pero", "and/but"],
        correctText: "And / But (Y / Pero)",
        explanation: "Estas palabras clave se usan para encadenar múltiples precondiciones, acciones o resultados esperados dentro de un escenario de BDD."
    },
    {
        id: "F",
        textBefore: "La técnica de elicitación de requisitos que consiste en observar cómo trabaja realmente el usuario (no cómo dice que trabaja) se llama",
        textAfter: ".",
        answers: ["observacion directa", "observacion", "observación directa", "observación", "shadowing", "etnografia", "etnografía", "observacion participante", "observación participante"],
        correctText: "Observación directa (Shadowing o Etnografía)",
        explanation: "Al observar al usuario en su entorno real, el analista puede identificar tareas implícitas, ineficiencias o flujos que el usuario no mencionaría en una entrevista."
    },
    {
        id: "G",
        textBefore: "El principio SOLID que establece que 'las entidades de software deben estar abiertas para extensión pero cerradas para modificación' es el principio",
        textAfter: ".",
        answers: ["abierto cerrado", "abierto/cerrado", "open closed", "open/closed", "ocp", "principio abierto cerrado"],
        correctText: "Abierto/Cerrado (Open/Closed Principle - OCP)",
        explanation: "OCP busca evitar que al agregar funcionalidades a un sistema se tenga que alterar el código existente, minimizando el riesgo de romper características que ya funcionan."
    },
    {
        id: "H",
        textBefore: "El modelo de desarrollo que utiliza sprints cortos y feedback continuo del cliente se llama",
        textAfter: ".",
        answers: ["scrum", "agil", "desarrollo agil", "ágil", "desarrollo ágil", "metodologia agil", "metodología ágil"],
        correctText: "Scrum (o Desarrollo Ágil)",
        explanation: "Scrum es un marco ágil que divide el desarrollo en bloques de tiempo llamados Sprints (típicamente de 2 a 4 semanas) buscando inspección y adaptación constante."
    },
    {
        id: "I",
        textBefore: "El diagrama UML que muestra la interacción entre objetos en orden temporal se llama diagrama de",
        textAfter: ".",
        answers: ["secuencia", "secuencias"],
        correctText: "Secuencia (Sequence Diagram)",
        explanation: "El diagrama de secuencia describe el flujo dinámico de llamadas y mensajes organizados cronológicamente entre los objetos participantes en un escenario."
    },
    {
        id: "J",
        textBefore: "En la priorización MoSCoW, las siglas significan: Must have, Should have, Could have y",
        textAfter: ".",
        answers: ["wont have", "won't have", "wont have this time", "won't have this time", "no tendra", "no tendrá"],
        correctText: "Won't have (No se tendrá por ahora)",
        explanation: "Representa requisitos que el equipo acuerda no incluir en la iteración o entrega actual, pero que podrían ser reevaluados en el futuro."
    }
];

const section3Data = [
    {
        id: 1,
        title: "1. Técnicas de Elicitación de Requisitos",
        items: [
            "<strong>Entrevistas:</strong> Conversaciones estructuradas o informales con usuarios clave para entender sus necesidades y procesos.",
            "<strong>Cuestionarios o Encuestas:</strong> Herramientas escritas para recolectar información cuantitativa y cualitativa de un volumen alto de usuarios.",
            "<strong>Talleres de Requisitos (JAD - Joint Application Development):</strong> Reuniones colaborativas intensivas entre analistas, usuarios y programadores para consensuar requisitos en tiempo real.",
            "<strong>Observación Directa (Shadowing):</strong> Estudio en el sitio del trabajo real de los usuarios para identificar requisitos implícitos y flujos de trabajo no documentados.",
            "<strong>Prototipado:</strong> Creación de maquetas visuales (mockups) rápidas para que el cliente experimente con el sistema y valide los requisitos antes del desarrollo."
        ]
    },
    {
        id: 2,
        title: "2. Principios SOLID",
        items: [
            "<strong>S - Single Responsibility Principle (Responsabilidad Única):</strong> Una clase debe tener un solo motivo para cambiar, limitándose a una sola responsabilidad.",
            "<strong>O - Open/Closed Principle (Abierto/Cerrado):</strong> Las entidades de software deben estar abiertas para su extensión pero cerradas para su modificación.",
            "<strong>L - Liskov Substitution Principle (Sustitución de Liskov):</strong> Las subclases deben poder ser sustituidas por sus clases base sin alterar el correcto funcionamiento del programa.",
            "<strong>I - Interface Segregation Principle (Segregación de Interfaces):</strong> Es mejor tener muchas interfaces específicas que una sola interfaz de propósito general gigante; no obligar a implementar métodos que no usan.",
            "<strong>D - Dependency Inversion Principle (Inversión de Dependencias):</strong> Depender de abstracciones (interfaces), no de implementaciones concretas."
        ]
    },
    {
        id: 3,
        title: "3. Tipos de Diagramas UML (Estructural vs. Comportamiento)",
        items: [
            "<strong>Diagrama de Clases (Estructural):</strong> Describe la estructura estática del sistema mostrando sus clases, atributos, métodos y asociaciones.",
            "<strong>Diagrama de Componentes (Estructural):</strong> Muestra cómo se organizan y relacionan los componentes físicos del software (módulos, librerías).",
            "<strong>Diagrama de Casos de Uso (Comportamiento):</strong> Representa las interacciones entre los actores del sistema y las funcionalidades (casos de uso).",
            "<strong>Diagrama de Secuencia (Comportamiento):</strong> Describe cómo cooperan los objetos a lo largo del tiempo, detallando los mensajes enviados entre ellos.",
            "<strong>Diagrama de Estados (Comportamiento):</strong> Modela la vida útil de un objeto, detallando los diferentes estados que puede tomar y los eventos que provocan transiciones."
        ]
    },
    {
        id: 4,
        title: "4. Roles Principales en un Equipo de Software Moderno",
        items: [
            "<strong>Product Owner (Dueño del Producto):</strong> Representa la voz del cliente, define y prioriza el backlog de producto para maximizar el valor entregado.",
            "<strong>Scrum Master / Project Manager:</strong> Facilita el proceso de desarrollo, elimina impedimentos para el equipo y asegura la adopción de prácticas ágiles.",
            "<strong>Software Architect (Arquitecto de Software):</strong> Define los patrones de diseño del sistema, tecnologías clave y garantiza atributos de calidad a largo plazo.",
            "<strong>Software Developers (Frontend & Backend):</strong> Escriben el código, diseñan bases de datos e interfaces y ejecutan la implementación de las historias de usuario.",
            "<strong>QA Engineer / Software Tester:</strong> Diseña y ejecuta planes de prueba manuales y automatizados para asegurar la calidad del producto y reportar defectos.",
            "<strong>DevOps / Site Reliability Engineer (SRE):</strong> Gestiona las herramientas de integración y despliegue continuo (CI/CD), la infraestructura de la nube y monitoreo del sistema."
        ]
    },
    {
        id: 5,
        title: "5. Patrones de Diseño GoF (Gang of Four)",
        items: [
            "<strong>Singleton (Creacional):</strong> Garantiza que una clase tenga una única instancia en toda la aplicación y proporciona un punto de acceso global a ella.",
            "<strong>Factory Method (Creacional):</strong> Define una interfaz para crear objetos, pero permite a las subclases decidir qué clase concreta instanciar.",
            "<strong>Strategy (Comportamiento):</strong> Permite definir una familia de algoritmos, encapsular cada uno de ellos y hacerlos intercambiables en tiempo de ejecución.",
            "<strong>Observer (Comportamiento):</strong> Establece una relación de uno a muchos, de modo que cuando un objeto cambia de estado, notifica automáticamente a sus suscriptores.",
            "<strong>Adapter (Estructural):</strong> Permite que interfaces incompatibles trabajen juntas, actuando como un traductor entre dos clases."
        ]
    },
    {
        id: 6,
        title: "6. Las 4 Capas de Clean Architecture (Adentro hacia Afuera)",
        items: [
            "<strong>Capa 1: Entidades (Entities):</strong> Reglas de negocio de toda la empresa o dominio. Contienen los objetos de datos y la lógica de negocio central más estable.",
            "<strong>Capa 2: Casos de Uso (Use Cases):</strong> Reglas de negocio específicas de la aplicación. Orquestan el flujo de datos hacia y desde las entidades.",
            "<strong>Capa 3: Adaptadores de Interfaz (Interface Adapters):</strong> Traductores que convierten los datos del formato conveniente para casos de uso al formato de entrega externo (ej. Controladores, Presentadores, APIs).",
            "<strong>Capa 4: Frameworks y Controladores (Drivers & Frameworks):</strong> Capa más externa que contiene herramientas como la interfaz de usuario (web/móvil), bases de datos, librerías externas y frameworks."
        ]
    },
    {
        id: 7,
        title: "7. Categorías de la Priorización MoSCoW",
        items: [
            "<strong>Must Have (Debe tener):</strong> Requisitos obligatorios y críticos para el éxito del MVP; sin ellos el producto no puede ser lanzado.",
            "<strong>Should Have (Debería tener):</strong> Requisitos importantes pero no vitales en la fase actual. Se pueden postergar o resolver temporalmente.",
            "<strong>Could Have (Podría tener):</strong> Características deseables de bajo costo que mejoran el sistema pero que se omiten fácilmente si hay presión de tiempo.",
            "<strong>Won't Have (No tendrá por ahora):</strong> Requisitos descartados deliberadamente para la iteración o sprint actual; se consideran a futuro."
        ]
    },
    {
        id: 8,
        title: "8. Requisitos No Funcionales (Soporte en ISO 25010)",
        items: [
            "<strong>Eficiencia de Desempeño (Performance):</strong> Tiempo de respuesta, consumo de recursos y límites de capacidad del sistema bajo carga.",
            "<strong>Seguridad (Security):</strong> Protección de datos, autenticación, autorización y prevención de accesos no autorizados.",
            "<strong>Usabilidad (Usability):</strong> Grado de facilidad de aprendizaje, estética, accesibilidad e intuitividad de la interfaz para el usuario final.",
            "<strong>Mantenibilidad (Maintainability):</strong> Qué tan fácil es analizar, modificar, probar y refactorizar el código fuente en el futuro.",
            "<strong>Fiabilidad (Reliability):</strong> Capacidad de tolerar fallos, recuperarse rápidamente y mantener la continuidad operativa."
        ]
    }
];

const section4Data = [
    {
        id: 0,
        title: "1. Principio de Inversión de Dependencias (DIP) de SOLID",
        html: `
            <div class="essay-text">
                <p>El <strong>Principio de Inversión de Dependencias (DIP)</strong> es el último de los principios SOLID. Su enunciado oficial establece dos reglas principales:</p>
                <ol style="margin-left: 2rem; margin-bottom: 1.2rem;">
                    <li>Módulos de alto nivel (reglas de negocio centrales) no deben depender de módulos de bajo nivel (detalles como bases de datos, clientes HTTP, UI). Ambos deben depender de <strong>abstracciones</strong> (interfaces).</li>
                    <li>Las abstracciones no deben depender de los detalles concretos; al contrario, los detalles concretos deben depender de las abstracciones.</li>
                </ol>
                <p>En el diseño tradicional de software, las clases de negocio instancian directamente a las clases de utilidad (ej. una clase <code>UserService</code> crea un <code>MySQLDatabase</code> directamente en su constructor). Esto crea un fuerte acoplamiento: si necesitas cambiar MySQL por MongoDB, debes reescribir la lógica de negocio. DIP <em>invierte</em> esta jerarquía colocando una interfaz en medio, permitiendo inyectar cualquier implementación concreta sin modificar el núcleo de la aplicación.</p>
                
                <h4 style="color: var(--accent-cyan); margin: 1.5rem 0 0.8rem 0; font-family: 'Outfit';">Ejemplo Práctico en TypeScript</h4>
                <p>A continuación se ilustra cómo pasamos de un código mal acoplado a uno que aplica DIP mediante interfaces:</p>
            </div>

            <pre><code><span class="code-comment">// --- CÓDIGO ACOPLADO (Sin DIP) ---</span>
<span class="code-keyword">class</span> <span class="code-type">MySQLDatabase</span> {
    <span class="code-keyword">public</span> save(<span class="code-type">data</span>: <span class="code-type">string</span>): <span class="code-type">void</span> {
        <span class="code-type">console</span>.log(<span class="code-string">"Guardando en MySQL..."</span>);
    }
}

<span class="code-keyword">class</span> <span class="code-type">UserManager</span> {
    <span class="code-keyword">private</span> db: <span class="code-type">MySQLDatabase</span>;
    <span class="code-keyword">constructor</span>() {
        <span class="code-comment">// Dependencia directa de bajo nivel instanciada internamente</span>
        <span class="code-keyword">this</span>.db = <span class="code-keyword">new</span> <span class="code-type">MySQLDatabase</span>();
    }
    <span class="code-keyword">public</span> registerUser(<span class="code-type">user</span>: <span class="code-type">string</span>): <span class="code-type">void</span> {
        <span class="code-keyword">this</span>.db.save(<span class="code-type">user</span>);
    }
}

<span class="code-comment">// --- CÓDIGO APLICANDO DIP (Inversión de Dependencia) ---</span>
<span class="code-comment">// 1. Creamos una abstracción (Interface)</span>
<span class="code-keyword">interface</span> <span class="code-type">DatabaseConnector</span> {
    save(<span class="code-type">data</span>: <span class="code-type">string</span>): <span class="code-type">void</span>;
}

<span class="code-comment">// 2. Las clases de bajo nivel implementan la interfaz</span>
<span class="code-keyword">class</span> <span class="code-type">MySQLDatabaseDIP</span> <span class="code-keyword">implements</span> <span class="code-type">DatabaseConnector</span> {
    <span class="code-keyword">public</span> save(<span class="code-type">data</span>: <span class="code-type">string</span>): <span class="code-type">void</span> {
        <span class="code-type">console</span>.log(<span class="code-string">"Guardando en MySQL limpiamente..."</span>);
    }
}

<span class="code-keyword">class</span> <span class="code-type">MongoDatabaseDIP</span> <span class="code-keyword">implements</span> <span class="code-type">DatabaseConnector</span> {
    <span class="code-keyword">public</span> save(<span class="code-type">data</span>: <span class="code-type">string</span>): <span class="code-type">void</span> {
        <span class="code-type">console</span>.log(<span class="code-string">"Guardando en MongoDB limpiamente..."</span>);
    }
}

<span class="code-comment">// 3. La clase de alto nivel depende únicamente de la interface</span>
<span class="code-keyword">class</span> <span class="code-type">UserManagerDIP</span> {
    <span class="code-keyword">private</span> db: <span class="code-type">DatabaseConnector</span>;
    
    <span class="code-comment">// Inyección de Dependencias por Constructor</span>
    <span class="code-keyword">constructor</span>(<span class="code-type">db</span>: <span class="code-type">DatabaseConnector</span>) {
        <span class="code-keyword">this</span>.db = <span class="code-type">db</span>;
    }
    
    <span class="code-keyword">public</span> registerUser(<span class="code-type">user</span>: <span class="code-type">string</span>): <span class="code-type">void</span> {
        <span class="code-keyword">this</span>.db.save(<span class="code-type">user</span>);
    }
}</code></pre>

            <div class="essay-text">
                <h4 style="color: var(--accent-cyan); margin: 1.5rem 0 0.8rem 0; font-family: 'Outfit';">¿Por qué es fundamental para la Mantenibilidad?</h4>
                <p>La inyección de dependencias a través de interfaces desacopla por completo los componentes. Esto ofrece beneficios clave:</p>
                <ul>
                    <li><strong>Fácil de probar (Testability):</strong> Permite simular (mockear) la base de datos fácilmente en pruebas unitarias inyectando un mock que cumpla con <code>DatabaseConnector</code>, evitando llamadas reales a la base de datos.</li>
                    <li><strong>Flexibilidad ante cambios:</strong> Si cambiamos a MongoDB, creamos una nueva clase de base de datos y la pasamos al inicializar, sin tocar ni una sola línea de código dentro de <code>UserManagerDIP</code>.</li>
                    <li><strong>Paralelismo:</strong> Un equipo puede desarrollar la lógica de negocio basándose en la interfaz mientras otro equipo escribe la implementación de base de datos.</li>
                </ul>
            </div>
        `
    },
    {
        id: 1,
        title: "2. Proceso de Ingeniería de Requisitos & Asistencia de IA",
        html: `
            <div class="essay-text">
                <p>La <strong>Ingeniería de Requisitos</strong> es la fase sistemática de descubrir, modelar, documentar y verificar los servicios y restricciones de un sistema de software. Su ciclo completo abarca:</p>
                
                <div style="background: var(--bg-primary); border: 1px solid var(--border-color); padding: 1.5rem; border-radius: var(--border-radius); margin: 1.5rem 0;">
                    <p><strong>1. Elicitación:</strong> Descubrimiento de requisitos mediante técnicas de interacción con stakeholders.</p>
                    <p><strong>2. Análisis y Negociación:</strong> Clasificación de requisitos, detección de conflictos (ej. rendimiento vs costo), y negociación para consensuar prioridades.</p>
                    <p><strong>3. Especificación:</strong> Documentación formal de requisitos. Se suelen redactar especificaciones de requerimientos de software (SRS), Historias de Usuario en Scrum, o escenarios en lenguaje Gherkin.</p>
                    <p><strong>4. Validación:</strong> Revisión del documento para asegurar que sea realizable, consistente y cumpla con las verdaderas necesidades del cliente antes de codificar.</p>
                </div>

                <h4 style="color: var(--accent-cyan); margin: 1.5rem 0 0.8rem 0; font-family: 'Outfit';">Asistencia de la IA en cada fase</h4>
                <p>La Inteligencia Artificial (especialmente modelos LLM) puede actuar como un co-piloto del analista de sistemas:</p>
                <ul>
                    <li><strong>Elicitación:</strong> La IA puede generar guías de preguntas para entrevistas específicas de un dominio (ej. salud o finanzas), previniendo omitir áreas de regulación críticas.</li>
                    <li><strong>Análisis:</strong> Procesar y resumir notas de reuniones para extraer ideas clave, identificar inconsistencias de lógica en requisitos opuestos y sugerir soluciones de compromiso.</li>
                    <li><strong>Especificación:</strong> Convertir descripciones informales del cliente a especificaciones estructuradas, redactando automáticamente historias de usuario en formato <em>"Como/Quiero/Para"</em> con criterios de aceptación Gherkin detallados.</li>
                    <li><strong>Validación:</strong> Revisar documentos de requisitos en búsqueda de ambigüedades, vaguedades (ej. 'el sistema debe ser rápido'), términos sin definir o contradicciones técnicas.</li>
                </ul>

                <h4 style="color: var(--accent-cyan); margin: 1.5rem 0 0.8rem 0; font-family: 'Outfit';">Técnicas de Elicitación (Ejemplos Concretos)</h4>
                <p><strong>Técnica A: Entrevistas Semiestructuradas.</strong> El analista se reúne con el gerente de bodega de un e-commerce. A través de preguntas abiertas predefinidas y ramificaciones improvisadas, se descubre cómo manejan el stock crítico y qué alertas necesitan cuando hay escasez.</p>
                <p><strong>Técnica B: Observación Directa (Shadowing).</strong> Un analista pasa un día observando al cajero de un supermercado utilizar el sistema de punto de venta actual. Esto le permite notar que el cajero realiza 5 clics innecesarios para buscar productos sin código de barra, descubriendo un requisito de usabilidad no verbalizado.</p>
            </div>
        `
    },
    {
        id: 2,
        title: "3. Diferencia entre Diagramas UML: Clases, Secuencia y Estados",
        html: `
            <div class="essay-text">
                <p>UML provee diagramas específicos para modelar vistas estáticas (estructura) y dinámicas (comportamiento) del software:</p>
                
                <table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.9rem;">
                    <thead>
                        <tr style="background: var(--bg-primary); border-bottom: 2px solid var(--border-color);">
                            <th style="padding: 10px; text-align: left; color: var(--accent-cyan);">Diagrama</th>
                            <th style="padding: 10px; text-align: left; color: var(--accent-cyan);">Tipo</th>
                            <th style="padding: 10px; text-align: left; color: var(--accent-cyan);">Propósito</th>
                            <th style="padding: 10px; text-align: left; color: var(--accent-cyan);">Componentes Clave</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: 10px; font-weight: 600;">Clases</td>
                            <td style="padding: 10px;">Estructural</td>
                            <td style="padding: 10px;">Define la estructura estática del modelo de datos.</td>
                            <td style="padding: 10px;">Clases (atributos, métodos), asociaciones, herencia, multiplicidades.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: 10px; font-weight: 600;">Secuencia</td>
                            <td style="padding: 10px;">Comportamiento (Dinámico)</td>
                            <td style="padding: 10px;">Muestra el flujo temporal de mensajes entre objetos para un caso de uso.</td>
                            <td style="padding: 10px;">Objetos/Actores (Líneas de vida), mensajes síncronos/asíncronos, activaciones.</td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border-color);">
                            <td style="padding: 10px; font-weight: 600;">Estados</td>
                            <td style="padding: 10px;">Comportamiento (Dinámico)</td>
                            <td style="padding: 10px;">Describe la vida útil y cambio de estado de un objeto individual.</td>
                            <td style="padding: 10px;">Estados (inicial, intermedio, final), transiciones, eventos disparadores.</td>
                        </tr>
                    </tbody>
                </table>

                <h4 style="color: var(--accent-cyan); margin: 2rem 0 0.8rem 0; font-family: 'Outfit';">Aplicación en un Sistema de E-Commerce</h4>
            </div>

            <div class="card">
                <h4 style="font-family: 'Outfit'; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-folder-tree" style="margin-right: 8px;"></i>A) Diagrama de Clases: Estructura del Carrito</h4>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">Modelamos la relación estática entre el Carrito de compras, los Ítems agregados y los Productos disponibles:</p>
                <div class="diagram-container">
                    <pre class="mermaid">
                    classDiagram
                        class Carrito {
                            -id: String
                            -fechaCreacion: Date
                            +agregarProducto(p: Producto, cant: int)
                            +eliminarProducto(p: Producto)
                            +calcularTotal() double
                        }
                        class ItemCarrito {
                            -cantidad: int
                            -precioUnitario: double
                            +obtenerSubtotal() double
                        }
                        class Producto {
                            -id: String
                            -nombre: String
                            -precio: double
                            -stock: int
                            +actualizarStock(cant: int) boolean
                        }
                        Carrito "1" *-- "0..*" ItemCarrito : contiene
                        ItemCarrito "1" --> "1" Producto : referencia
                    </pre>
                    <div class="diagram-title">Uso: Se diseña al estructurar el código y base de datos para representar el carrito del usuario.</div>
                </div>
            </div>

            <div class="card">
                <h4 style="font-family: 'Outfit'; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-route" style="margin-right: 8px;"></i>B) Diagrama de Secuencia: Flujo de Compra / Pago</h4>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">Muestra el orden temporal del proceso de pago interactuando con una API de pasarela externa:</p>
                <div class="diagram-container">
                    <pre class="mermaid">
                    sequenceDiagram
                        actor Cliente as Cliente Web
                        participant UI as Interfaz E-commerce
                        participant Compra as Controlador Checkout
                        participant Banco as Pasarela Pago (Stripe)

                        Cliente->>UI: Clic en "Confirmar y Pagar"
                        UI->>Compra: iniciarPago(idCarrito)
                        Compra->>Banco: enviarTransaccion(tarjeta, total)
                        activate Banco
                        Banco-->>Compra: autorizacionExitosa(idTransaccion)
                        deactivate Banco
                        Compra->>UI: actualizarCarritoVacio()
                        UI-->>Cliente: Mostrar "¡Pedido Confirmado!"
                    </pre>
                    <div class="diagram-title">Uso: Ideal para coordinar cómo interactúan los subsistemas durante el pago seguro.</div>
                </div>
            </div>

            <div class="card">
                <h4 style="font-family: 'Outfit'; color: var(--text-primary); margin-bottom: 1rem;"><i class="fa-solid fa-arrows-spin" style="margin-right: 8px;"></i>C) Diagrama de Estados: Ciclo de Vida del Pedido</h4>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">Modelamos los estados válidos de una orden de compra desde su creación hasta la entrega final:</p>
                <div class="diagram-container">
                    <pre class="mermaid">
                    stateDiagram-v2
                        [*] --> PendientePago : Generar pedido
                        PendientePago --> Cancelado : Expiró tiempo límite / Cliente cancela
                        PendientePago --> Pagado : Pago procesado con éxito
                        Pagado --> Preparando : Asignado a bodega
                        Preparando --> Enviado : Despachado a courier
                        Enviado --> Entregado : Cliente firma recibido
                        Cancelado --> [*]
                        Entregado --> [*]
                    </pre>
                    <div class="diagram-title">Uso: Crucial para programar la lógica del estado en la base de datos y enviar correos de seguimiento automáticos.</div>
                </div>
            </div>
        `
    },
    {
        id: 3,
        title: "4. Caso de Estudio: Startup de Salud Digital",
        html: `
            <div class="essay-text">
                <p style="background: var(--bg-primary); border-left: 3px solid var(--accent-purple); padding: 1rem; border-radius: 0 var(--border-radius) var(--border-radius) 0; margin-bottom: 1.5rem; font-style: italic;">
                    "Una startup está desarrollando un sistema de gestión de salud digital. El equipo es pequeño (5 desarrolladores) y los requisitos cambian frecuentemente por regulaciones y feedback de usuarios. Tienen 3 meses para tener un MVP (Producto Mínimo Viable)."
                </p>

                <div class="case-study-sub">
                    <h4>a) ¿Qué modelo de ciclo de vida utilizarías y por qué?</h4>
                    <p>Recomiendo utilizar <strong>Scrum (un enfoque Ágil iterativo e incremental)</strong>. Las razones fundamentales son:</p>
                    <ul>
                        <li><strong>Requisitos altamente cambiantes:</strong> Al ser regulado por el sector salud y alimentado por retroalimentación directa del usuario, Waterfall fallaría catastróficamente al no tolerar cambios a mitad de camino. Scrum maneja la incertidumbre a través del product backlog priorizado al final de cada ciclo.</li>
                        <li><strong>Plazo crítico de 3 meses para un MVP:</strong> Trabajar en Sprints cortos de 2 semanas nos permite entregar incrementos funcionales al final de cada ciclo. Esto asegura tener una versión mínima utilizable funcionando al final de la semana 12.</li>
                        <li><strong>Equipo pequeño (5 personas):</strong> Un tamaño idóneo para autogestionarse en reuniones cortas diarias (Daily Standup) y mantener la comunicación directa sin burocracia.</li>
                    </ul>
                </div>

                <div class="case-study-sub">
                    <h4>b) ¿Qué principios de diseño aplicarías para asegurar mantenibilidad?</h4>
                    <p>Dada la criticidad de un sistema de salud (que procesará datos sensibles de pacientes) y la necesidad de pivotar rápido, aplicaría:</p>
                    <ul>
                        <li><strong>Clean Architecture (Arquitectura Limpia):</strong> Separar las reglas del negocio de salud (ej. cálculo de dosis, agenda médica) de la interfaz de usuario web y del motor de base de datos. Si en el futuro cambiamos de base de datos o migramos de web a una app móvil nativa, el núcleo de la aplicación médica queda intacto.</li>
                        <li><strong>Principio de Responsabilidad Única (SRP):</strong> Evitar que las clases adquieran múltiples responsabilidades (ej. que la clase del paciente se encargue de registrarse y a la vez de enviar correos). Esto facilita la refactorización rápida sin efectos colaterales indeseados.</li>
                        <li><strong>Principio de Inversión de Dependencias (DIP):</strong> Usar inyección de dependencias para bases de datos o APIs de salud externas. Esto permite testear la lógica de cálculo médico usando mocks sin depender de integraciones externas lentas.</li>
                    </ul>
                </div>

                <div class="case-study-sub">
                    <h4>c) ¿Cómo integrarías IA en el proceso de desarrollo?</h4>
                    <p>Para acelerar la salida al mercado en 3 meses, se puede integrar IA de tres maneras estratégicas:</p>
                    <ul>
                        <li><strong>Copilotos de Código (ej. GitHub Copilot, Gemini en IDE):</strong> Para autocompletar código repetitivo, escribir plantillas de controladores y acelerar la codificación de interfaces en TypeScript/React.</li>
                        <li><strong>Generación Automática de Pruebas Unitarias:</strong> La IA puede leer la lógica de validación médica y crear múltiples casos de prueba automáticamente para verificar que el código funciona y no hay regresiones tras cada cambio.</li>
                        <li><strong>Traductor de Regulaciones Médicas a BDD:</strong> Utilizar IA para leer extractos de leyes de salud de Honduras o normas HIPAA y traducirlos automáticamente a historias de usuario y criterios de aceptación en Gherkin, asegurando cumplimiento regulatorio desde la fase de análisis.</li>
                    </ul>
                </div>

                <div class="case-study-sub">
                    <h4>d) ¿Qué diagramas UML priorizarías para la documentación?</h4>
                    <p>En un entorno ágil con tiempo limitado, debemos documentar de manera pragmática y ligera. Priorizaría:</p>
                    <ul>
                        <li><strong>Diagrama de Casos de Uso:</strong> Para acordar formalmente con el Product Owner y stakeholders el alcance exacto del MVP (qué funcionalidades entran y cuáles se postergan).</li>
                        <li><strong>Diagrama de Clases del Dominio:</strong> Para alinear al equipo sobre el modelo de datos de salud (ej. la relación entre Paciente, Expediente Clínico, Doctor y Cita).</li>
                        <li><strong>Diagramas de Secuencia para Casos de Uso Críticos:</strong> Específicamente para documentar flujos donde la seguridad es vital, como la encriptación de datos de pacientes al enviarse a la base de datos o la pasarela de telemedicina.</li>
                    </ul>
                </div>
            </div>
        `
    }
];

// INTERACTIVE REVIEW APP MANAGER

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Navigation
    initNavigation();
    
    // Render Sections
    renderSection1();
    renderSection2();
    renderSection3();
    renderSection4(0); // Load first essay by default
});

// 1. NAVIGATION CONTROL
function initNavigation() {
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll(".content-section");
    
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const target = item.getAttribute("data-target");
            
            // Toggle nav active class
            navItems.forEach(n => n.classList.remove("active"));
            item.classList.add("active");
            
            // Toggle sections
            sections.forEach(sec => {
                sec.classList.remove("active");
                if (sec.id === target) {
                    sec.classList.add("active");
                }
            });
            
            // If Section 4 is clicked, trigger mermaid render again just in case
            if (target === "section-4") {
                setTimeout(() => {
                    mermaid.run({ querySelector: '.mermaid' });
                }, 100);
            }
        });
    });
}

// 2. RENDER SECCIÓN I (VERDADERO / FALSO)
function renderSection1() {
    const container = document.getElementById("tf-questions-container");
    container.innerHTML = "";
    
    section1Data.forEach(item => {
        const itemEl = document.createElement("div");
        itemEl.className = "tf-item";
        
        const isTrue = item.correct === 1;
        const btnVClass = isTrue ? "tf-btn btn-verdadero selected-true" : "tf-btn btn-verdadero";
        const btnFClass = !isTrue ? "tf-btn btn-falso selected-false" : "tf-btn btn-falso";
        const justClass = isTrue ? "tf-justification visible correct" : "tf-justification visible incorrect";
        const badgeText = isTrue ? "¡Verdadero!" : "¡Falso!";
        
        itemEl.innerHTML = `
            <div class="tf-header">
                <div class="tf-statement">${item.id}. ${item.text}</div>
                <div class="tf-actions">
                    <button class="${btnVClass}" onclick="checkTF(${item.id}, 1, this)">1 (V)</button>
                    <button class="${btnFClass}" onclick="checkTF(${item.id}, 0, this)">0 (F)</button>
                </div>
            </div>
            <div class="${justClass}" id="tf-just-${item.id}">
                <div class="status-badge">${badgeText}</div>
                <p>${item.justification}</p>
            </div>
        `;
        container.appendChild(itemEl);
    });
}

window.checkTF = function(id, selectedAnswer, button) {
    const item = section1Data.find(q => q.id === id);
    const parent = button.parentElement;
    const buttons = parent.querySelectorAll(".tf-btn");
    const justificationBox = document.getElementById(`tf-just-${id}`);
    
    // Clear active button states
    buttons.forEach(btn => {
        btn.classList.remove("selected-true", "selected-false");
    });
    
    // Apply selected button state
    if (selectedAnswer === 1) {
        button.classList.add("selected-true");
    } else {
        button.classList.add("selected-false");
    }
    
    // Check answer correctness
    const isCorrect = item.correct === selectedAnswer;
    
    justificationBox.className = "tf-justification visible";
    if (isCorrect) {
        justificationBox.classList.add("correct");
        justificationBox.querySelector(".status-badge").textContent = "¡Correcto!";
    } else {
        justificationBox.classList.add("incorrect");
        justificationBox.querySelector(".status-badge").textContent = "Incorrecto";
    }
};

// 3. RENDER SECCIÓN II (COMPLETACIÓN)
function renderSection2() {
    const container = document.getElementById("comp-questions-container");
    container.innerHTML = "";
    
    section2Data.forEach(item => {
        const itemEl = document.createElement("div");
        itemEl.className = "comp-item";
        
        // Prefill with the first valid answer
        const prefilledValue = item.answers[0];
        
        itemEl.innerHTML = `
            <div class="comp-statement">
                <strong>Pregunta ${item.id}:</strong> ${item.textBefore} 
                <input type="text" class="comp-input correct" id="comp-input-${item.id}" value="${prefilledValue}" onkeydown="handleCompKeydown(event, '${item.id}')"> 
                ${item.textAfter}
            </div>
            <div class="comp-controls">
                <button class="comp-btn" onclick="checkCompletion('${item.id}')">Verificar</button>
            </div>
            <div class="comp-explanation visible" id="comp-exp-${item.id}">
                <p style="color: var(--success); font-weight: 600; margin-bottom: 0.3rem;">Respuesta Correcta: ${item.correctText}</p>
                <p style="color: var(--text-muted); font-size: 0.9rem;">${item.explanation}</p>
            </div>
        `;
        container.appendChild(itemEl);
    });
}

window.handleCompKeydown = function(event, id) {
    if (event.key === "Enter") {
        checkCompletion(id);
    }
};

window.checkCompletion = function(id) {
    const item = section2Data.find(q => q.id === id);
    const input = document.getElementById(`comp-input-${id}`);
    const explanation = document.getElementById(`comp-exp-${id}`);
    
    const userValue = input.value.trim().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // Remove accents
        
    const isCorrect = item.answers.some(ans => {
        const normalizedAns = ans.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        return userValue === normalizedAns;
    });
    
    input.classList.remove("correct", "incorrect");
    if (isCorrect) {
        input.classList.add("correct");
    } else {
        input.classList.add("incorrect");
    }
    
    explanation.className = "comp-explanation visible";
};

// 4. RENDER SECCIÓN III (ENUMERACIÓN)
function renderSection3() {
    const container = document.getElementById("enum-questions-container");
    container.innerHTML = "";
    
    section3Data.forEach(item => {
        const cardEl = document.createElement("div");
        cardEl.className = "enum-card open"; // Open class by default
        
        let listItemsHtml = "";
        item.items.forEach(li => {
            listItemsHtml += `<li><i class="fa-solid fa-caret-right"></i><span>${li}</span></li>`;
        });
        
        cardEl.innerHTML = `
            <button class="enum-header" onclick="toggleAccordion(this)">
                <span>${item.title}</span>
                <i class="fa-solid fa-chevron-down enum-icon"></i>
            </button>
            <div class="enum-content" style="max-height: max-content;">
                <div class="enum-list-wrapper">
                    <ul class="enum-list">
                        ${listItemsHtml}
                    </ul>
                </div>
            </div>
        `;
        container.appendChild(cardEl);
    });
}

window.toggleAccordion = function(header) {
    const card = header.parentElement;
    const isOpen = card.classList.contains("open");
    
    // Close other accordions
    document.querySelectorAll(".enum-card").forEach(c => {
        c.classList.remove("open");
        const content = c.querySelector(".enum-content");
        content.style.maxHeight = null;
    });
    
    if (!isOpen) {
        card.classList.add("open");
        const content = card.querySelector(".enum-content");
        content.style.maxHeight = content.scrollHeight + "px";
    }
};

// 5. RENDER SECCIÓN IV (EXPOSITIVAS)
function renderSection4(index) {
    const menuButtons = document.querySelectorAll(".essay-menu-btn");
    const container = document.getElementById("essay-content-container");
    
    // Set active button
    menuButtons.forEach((btn, idx) => {
        btn.classList.remove("active");
        if (idx === index) {
            btn.classList.add("active");
        }
    });
    
    const data = section4Data[index];
    container.innerHTML = `
        <div class="essay-post active">
            <h3>${data.title}</h3>
            ${data.html}
        </div>
    `;
    
    // Configure click listeners for essay buttons
    menuButtons.forEach((btn, idx) => {
        btn.onclick = () => {
            renderSection4(idx);
        };
    });
    
    // Trigger Mermaid rendering after DOM has updated
    setTimeout(() => {
        try {
            mermaid.run({ querySelector: '.mermaid' });
        } catch (e) {
            console.error("Mermaid error:", e);
        }
    }, 50);
}
