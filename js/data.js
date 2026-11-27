/* Datos de la Actividad 5 · Nexora Soft S.A.S. */
window.NEXORA = {};
NEXORA.peligros = [
 {
  "n": 1,
  "nombre": "Cableado expuesto en rack",
  "tipo": "Condiciones de seguridad / eléctrico",
  "antes": "En el cuarto de servidores hay cables de energía y conexiones expuestas o desordenadas cerca de los equipos. Un trabajador puede entrar en contacto con una parte energizada.",
  "atel": "Descarga eléctrica, quemaduras o caída al intentar apartarse; puede generar accidente de trabajo.",
  "despues": "Retirar cables dañados y canalizar el cableado en bandejas cerradas. Aplicar bloqueo y etiquetado antes del mantenimiento; solo personal autorizado interviene el rack.",
  "controles": "Eliminación + ingeniería + administrativo",
  "clase": "Seguridad",
  "zona": "Cuarto de servidores",
  "nd": 6,
  "ne": 2,
  "nc": 60,
  "subtipo": "Eléctrico"
 },
 {
  "n": 2,
  "nombre": "Multitoma sobrecargada",
  "tipo": "Condiciones de seguridad / eléctrico",
  "antes": "Varios equipos del área TI se conectan a una misma multitoma, con riesgo de sobrecalentamiento.",
  "atel": "Corto circuito, incendio, quemaduras o inhalación de humo.",
  "despues": "Eliminar la conexión sobrecargada y solicitar circuitos y tomas suficientes, con protección eléctrica adecuada. Prohibir extensiones en cadena.",
  "controles": "Eliminación + ingeniería + administrativo",
  "clase": "Seguridad",
  "zona": "Área TI",
  "nd": 6,
  "ne": 3,
  "nc": 25,
  "subtipo": "Eléctrico"
 },
 {
  "n": 3,
  "nombre": "Cables atravesados en circulación",
  "tipo": "Condiciones de seguridad / locativo",
  "antes": "Cables de computadores o cargadores cruzan el paso entre los puestos de desarrollo.",
  "atel": "Tropiezos, caídas, golpes o esguinces.",
  "despues": "Reubicar los cables por canaletas o bandejas bajo los escritorios y retirar extensiones innecesarias.",
  "controles": "Eliminación + ingeniería",
  "clase": "Seguridad",
  "zona": "Sala de desarrollo",
  "nd": 6,
  "ne": 4,
  "nc": 10,
  "subtipo": "Locativo"
 },
 {
  "n": 4,
  "nombre": "Piso mojado durante el aseo",
  "tipo": "Condiciones de seguridad / locativo",
  "antes": "En el pasillo o cerca de la cocina queda agua mientras se realiza la limpieza.",
  "atel": "Resbalón, caída, contusión o fractura.",
  "despues": "Usar método de limpieza que reduzca el agua, secar de inmediato y aislar temporalmente el área con señalización hasta que esté seca.",
  "controles": "Sustitución + administrativo",
  "clase": "Seguridad",
  "zona": "Pasillo y cocina",
  "nd": 2,
  "ne": 2,
  "nc": 25,
  "subtipo": "Locativo"
 },
 {
  "n": 5,
  "nombre": "Temperatura elevada en cuarto de servidores",
  "tipo": "Físico / temperatura",
  "antes": "El cuarto de servidores acumula calor por los equipos y una ventilación o climatización insuficiente.",
  "atel": "Estrés térmico, mareo, deshidratación o malestar; también puede fallar el equipo y generar una emergencia eléctrica.",
  "despues": "Instalar y mantener climatización y monitoreo de temperatura; limitar permanencia y generar alarmas ante valores fuera de rango.",
  "controles": "Ingeniería + administrativo",
  "clase": "Físico",
  "zona": "Cuarto de servidores",
  "nd": 6,
  "ne": 2,
  "nc": 25,
  "subtipo": "Temperatura"
 },
 {
  "n": 6,
  "nombre": "Trabajo en altura improvisado",
  "tipo": "Condiciones de seguridad / trabajo en alturas",
  "antes": "Un trabajador se sube a una silla para alcanzar luminarias o cableado del techo.",
  "atel": "Caída a distinto nivel, golpes o fracturas.",
  "despues": "Eliminar el uso de sillas como apoyo. Contratar personal competente y usar escalera adecuada y procedimiento autorizado cuando corresponda.",
  "controles": "Eliminación + administrativo + EPP según tarea",
  "clase": "Seguridad",
  "zona": "Zonas generales (techo)",
  "nd": 10,
  "ne": 1,
  "nc": 60,
  "subtipo": "Trabajo en alturas"
 },
 {
  "n": 7,
  "nombre": "Postura encorvada frente al computador",
  "tipo": "Biomecánico / postura",
  "antes": "El trabajador se inclina hacia la pantalla porque el monitor está bajo o lejos y la silla no está ajustada.",
  "atel": "Dolor cervical y lumbar, contracturas y trastornos musculoesqueléticos.",
  "despues": "Ajustar silla y monitor, usar soporte de pantalla y organizar periféricos para mantener postura neutra.",
  "controles": "Ingeniería + administrativo",
  "clase": "Biomecánico",
  "zona": "Sala de desarrollo",
  "nd": 6,
  "ne": 4,
  "nc": 10,
  "subtipo": "Postura"
 },
 {
  "n": 8,
  "nombre": "Movimientos repetitivos de muñeca",
  "tipo": "Biomecánico / repetición",
  "antes": "Desarrolladores y soporte realizan digitación y uso continuo del mouse durante gran parte de la jornada.",
  "atel": "Dolor, hormigueo y posible trastorno musculoesquelético, incluido síndrome del túnel carpiano.",
  "despues": "Usar mouse y teclado ergonómicos cuando la evaluación lo indique, alternar tareas y programar pausas breves.",
  "controles": "Ingeniería + administrativo",
  "clase": "Biomecánico",
  "zona": "Desarrollo y soporte",
  "nd": 6,
  "ne": 4,
  "nc": 25,
  "subtipo": "Repetición"
 },
 {
  "n": 9,
  "nombre": "Fatiga visual por pantalla",
  "tipo": "Físico / iluminación y pantalla",
  "antes": "La persona trabaja muchas horas mirando pantallas, con brillo, reflejos o iluminación inadecuada.",
  "atel": "Ojos secos, visión borrosa, cefalea y fatiga visual.",
  "despues": "Ajustar iluminación y brillo, ubicar pantallas evitando reflejos, configurar pausas visuales y realizar seguimiento de molestias.",
  "controles": "Ingeniería + administrativo",
  "clase": "Físico",
  "zona": "Puestos con pantalla",
  "nd": 6,
  "ne": 4,
  "nc": 10,
  "subtipo": "Iluminación y pantalla"
 },
 {
  "n": 10,
  "nombre": "Presión por entregas urgentes",
  "tipo": "Psicosocial / organización del trabajo",
  "antes": "El equipo recibe tareas urgentes simultáneas y plazos que no consideran la capacidad real.",
  "atel": "Estrés, agotamiento, alteraciones del sueño, errores y afectación del bienestar emocional.",
  "despues": "Revisar cargas y tiempos, priorizar tareas con el líder de proyectos, distribuir recursos y establecer canales de apoyo.",
  "controles": "Administrativo",
  "clase": "Psicosocial",
  "zona": "Equipos de proyecto",
  "nd": 6,
  "ne": 3,
  "nc": 25,
  "subtipo": "Organización del trabajo"
 },
 {
  "n": 11,
  "nombre": "Ruido constante de equipos",
  "tipo": "Físico / ruido",
  "antes": "Ventiladores, alarmas o equipos del cuarto técnico generan ruido que se transmite a puestos cercanos.",
  "atel": "Dolor de cabeza, dificultad de concentración, estrés y, si la exposición es alta, afectación auditiva.",
  "despues": "Aislar acústicamente el cuarto, mantener ventiladores y equipos, y medir niveles si hay exposición relevante.",
  "controles": "Ingeniería + administrativo; protección auditiva solo si la evaluación lo requiere",
  "clase": "Físico",
  "zona": "Cuarto de servidores y puestos cercanos",
  "nd": 2,
  "ne": 4,
  "nc": 10,
  "subtipo": "Ruido"
 },
 {
  "n": 12,
  "nombre": "Manipulación de productos de limpieza",
  "tipo": "Químico",
  "antes": "Servicios generales utiliza detergentes o desinfectantes sin identificar, diluir o almacenar correctamente.",
  "atel": "Irritación de piel y ojos, dermatitis o afectación respiratoria por vapores o mezclas incompatibles.",
  "despues": "Sustituir productos irritantes por alternativas menos peligrosas cuando sea viable; conservar etiquetas y fichas de seguridad, capacitar y usar guantes adecuados.",
  "controles": "Sustitución + administrativo + EPP",
  "clase": "Químico",
  "zona": "Servicios generales",
  "nd": 6,
  "ne": 2,
  "nc": 10,
  "subtipo": "Químico"
 },
 {
  "n": 13,
  "nombre": "Mezcla o almacenamiento inadecuado de químicos",
  "tipo": "Químico / almacenamiento",
  "antes": "Envases de limpieza se dejan juntos, sin etiqueta o cerca de alimentos en la cocina/comedor.",
  "atel": "Reacción química, intoxicación, irritación o ingestión accidental.",
  "despues": "Separar almacenamiento de alimentos, mantener envases originales etiquetados y no mezclar productos.",
  "controles": "Eliminación de prácticas inseguras + administrativo",
  "clase": "Químico",
  "zona": "Cocina / comedor",
  "nd": 2,
  "ne": 2,
  "nc": 25,
  "subtipo": "Almacenamiento"
 },
 {
  "n": 14,
  "nombre": "Residuos y alimentos acumulados",
  "tipo": "Biológico / saneamiento",
  "antes": "La basura del comedor permanece abierta o se acumula, atrayendo insectos y microorganismos.",
  "atel": "Gastroenteritis, alergias, contaminación o presencia de plagas.",
  "despues": "Usar recipientes con tapa, retirar residuos a diario, limpiar superficies y establecer control de plagas.",
  "controles": "Ingeniería básica + administrativo",
  "clase": "Biológico",
  "zona": "Cocina / comedor",
  "nd": 2,
  "ne": 3,
  "nc": 10,
  "subtipo": "Saneamiento"
 },
 {
  "n": 15,
  "nombre": "Humedad y moho en aire acondicionado",
  "tipo": "Biológico / calidad del aire",
  "antes": "Se observa humedad o moho cerca de una rejilla o del equipo de aire acondicionado.",
  "atel": "Alergias, irritación respiratoria y agravamiento de síntomas en personas sensibles.",
  "despues": "Corregir filtraciones, limpiar y mantener el sistema por personal competente y reemplazar filtros según programa.",
  "controles": "Eliminación de la fuente + ingeniería",
  "clase": "Biológico",
  "zona": "Áreas con aire acondicionado",
  "nd": 2,
  "ne": 4,
  "nc": 10,
  "subtipo": "Calidad del aire"
 },
 {
  "n": 16,
  "nombre": "Estantería sobrecargada o inestable",
  "tipo": "Condiciones de seguridad / almacenamiento",
  "antes": "Cajas, periféricos o documentos se apilan en una estantería sin asegurar y con objetos pesados en altura.",
  "atel": "Caída de objetos, golpes, heridas o lesiones en espalda al intentar sostenerlos.",
  "despues": "Retirar exceso, fijar estantería a pared, ubicar cargas pesadas abajo y respetar capacidad de almacenamiento.",
  "controles": "Eliminación + ingeniería + administrativo",
  "clase": "Seguridad",
  "zona": "Zona de almacenamiento",
  "nd": 6,
  "ne": 2,
  "nc": 25,
  "subtipo": "Almacenamiento"
 },
 {
  "n": 17,
  "nombre": "Cajas bloqueando salida de emergencia",
  "tipo": "Condiciones de seguridad / evacuación",
  "antes": "Se dejan cajas o elementos frente a la salida o en la ruta de evacuación.",
  "atel": "Retraso en evacuación, golpes, atrapamiento o exposición al humo durante incendio o sismo.",
  "despues": "Retirar inmediatamente los obstáculos y mantener la ruta demarcada y libre mediante inspecciones periódicas.",
  "controles": "Eliminación + administrativo",
  "clase": "Seguridad",
  "zona": "Salida de emergencia",
  "nd": 6,
  "ne": 3,
  "nc": 60,
  "subtipo": "Evacuación"
 },
 {
  "n": 18,
  "nombre": "Riesgo eléctrico en tablero o gabinete",
  "tipo": "Condiciones de seguridad / eléctrico",
  "antes": "El tablero eléctrico o gabinete de distribución queda sin control de acceso o con señalización insuficiente.",
  "atel": "Contacto eléctrico, quemaduras, arco eléctrico o incendio.",
  "despues": "Mantener gabinete cerrado y señalizado, restringir acceso a personal autorizado y realizar mantenimiento con desenergización y procedimiento seguro.",
  "controles": "Ingeniería + administrativo + EPP especializado cuando aplique",
  "clase": "Seguridad",
  "zona": "Tablero eléctrico",
  "nd": 6,
  "ne": 1,
  "nc": 100,
  "subtipo": "Eléctrico"
 },
 {
  "n": 19,
  "nombre": "Levantamiento manual de equipos pesados",
  "tipo": "Biomecánico / manipulación de cargas",
  "antes": "Un trabajador intenta mover solo un servidor, UPS o computador pesado y voluminoso.",
  "atel": "Sobreesfuerzo, lesión lumbar, tirón muscular o golpe por caída del equipo.",
  "despues": "Usar carro de transporte o ayuda mecánica, planear el traslado y pedir apoyo de otra persona; evaluar peso y agarre antes de mover.",
  "controles": "Ingeniería + administrativo",
  "clase": "Biomecánico",
  "zona": "Cuarto de servidores / TI",
  "nd": 6,
  "ne": 1,
  "nc": 25,
  "subtipo": "Manipulación de cargas"
 },
 {
  "n": 20,
  "nombre": "Sismo y caída de objetos",
  "tipo": "Fenómenos naturales / condiciones de seguridad",
  "antes": "Durante un sismo pueden caer monitores, estanterías, equipos del rack u objetos almacenados, y dificultar la salida.",
  "atel": "Golpes, heridas, fracturas, atrapamiento o lesiones durante la evacuación.",
  "despues": "Anclar estanterías y racks, asegurar monitores y objetos, mantener rutas libres, señalizar punto de encuentro y practicar simulacros.",
  "controles": "Ingeniería + administrativo",
  "clase": "Fenómenos naturales",
  "zona": "Toda la sede",
  "nd": 2,
  "ne": 1,
  "nc": 100,
  "subtipo": "Condiciones de seguridad"
 }
];
NEXORA.glosario = [
 {
  "n": 1,
  "t": "Peligro",
  "d": "Es cualquier elemento o situación que puede ocasionar una lesión o afectar la salud de una persona.",
  "e": "La presencia de equipos eléctricos y conexiones de energía dentro del cuarto de servidores de la empresa.",
  "c": "Fundamentos"
 },
 {
  "n": 2,
  "t": "Riesgo",
  "d": "Es la posibilidad de que una persona sufra un daño al estar expuesta a un peligro.",
  "e": "Un técnico de DevOps puede sufrir una descarga eléctrica al manipular un equipo de red que presenta una falla.",
  "c": "Fundamentos"
 },
 {
  "n": 3,
  "t": "Fuente generadora",
  "d": "Es el elemento, equipo o situación de donde puede originarse un peligro.",
  "e": "Una multitoma sobrecargada que alimenta varios equipos del cuarto de servidores y puede generar un peligro eléctrico.",
  "c": "Fundamentos"
 },
 {
  "n": 4,
  "t": "Efecto posible",
  "d": "Es la consecuencia que puede presentarse cuando una persona se expone a un peligro.",
  "e": "Una descarga eléctrica durante la revisión de un servidor puede ocasionar quemaduras o lesiones.",
  "c": "Fundamentos"
 },
 {
  "n": 5,
  "t": "Acto inseguro",
  "d": "Es una acción que realiza una persona sin seguir las medidas de seguridad necesarias y que puede ocasionar un accidente.",
  "e": "Un técnico desconecta varios cables del rack de servidores sin verificar cuál corresponde a cada equipo y sin tomar las precauciones necesarias.",
  "c": "Fundamentos"
 },
 {
  "n": 6,
  "t": "Condición insegura",
  "d": "Es cuando los equipos o el lugar de trabajo no cuentan con las condiciones adecuadas para trabajar de forma segura.",
  "e": "En la sala de desarrollo hay cables atravesados por donde caminan los trabajadores, lo que puede provocar tropiezos y caídas.",
  "c": "Fundamentos"
 },
 {
  "n": 7,
  "t": "Acción preventiva",
  "d": "Es una actividad que se realiza antes de que ocurra un problema para evitar accidentes o enfermedades laborales.",
  "e": "La empresa programa revisiones de los puestos de trabajo para detectar problemas de postura antes de que los empleados presenten molestias.",
  "c": "Fundamentos"
 },
 {
  "n": 8,
  "t": "Acción correctiva",
  "d": "Es una medida que se toma para solucionar una falla o problema que ya se identificó y evitar que vuelva a ocurrir.",
  "e": "Después de encontrar una silla dañada en el área de soporte, la empresa la reemplaza para evitar que otro trabajador pueda sufrir una caída.",
  "c": "Fundamentos"
 },
 {
  "n": 9,
  "t": "Medida de intervención",
  "d": "Es una acción que se aplica para eliminar un peligro o disminuir los riesgos presentes en una actividad laboral.",
  "e": "Instalar organizadores de cables debajo de los escritorios para evitar que los trabajadores tropiecen mientras se desplazan por la oficina.",
  "c": "Fundamentos"
 },
 {
  "n": 10,
  "t": "Incidente",
  "d": "Es una situación inesperada relacionada con el trabajo que pudo ocasionar un accidente, pero que no produjo lesiones a las personas.",
  "e": "Un monitor se desprende de su soporte en un puesto de desarrollo y cae sobre el escritorio sin golpear a ningún trabajador.",
  "c": "Fundamentos"
 },
 {
  "n": 11,
  "t": "Accidente de trabajo",
  "d": "Es un suceso repentino que ocurre por causa o con ocasión del trabajo y que produce una lesión o afectación al trabajador.",
  "e": "Un técnico de soporte se cae mientras realiza una instalación en las instalaciones de un cliente y se fractura un brazo.",
  "c": "Fundamentos"
 },
 {
  "n": 12,
  "t": "Seguridad y salud en el trabajo",
  "d": "Son las actividades y medidas que se implementan para proteger la vida y la salud de los trabajadores y prevenir accidentes y enfermedades laborales.",
  "e": "La empresa organiza los puestos de trabajo, realiza capacitaciones, revisa los equipos y promueve pausas activas para cuidar a sus empleados.",
  "c": "Fundamentos"
 },
 {
  "n": 13,
  "t": "Enfermedad laboral",
  "d": "Es una enfermedad que se desarrolla como resultado de la exposición a factores de riesgo relacionados con las actividades del trabajo.",
  "e": "Un trabajador que realiza movimientos repetitivos con el teclado y el mouse puede desarrollar una enfermedad relacionada con la muñeca.",
  "c": "Fundamentos"
 },
 {
  "n": 14,
  "t": "Ergonomía",
  "d": "Es la adaptación del puesto de trabajo a las necesidades de la persona, buscando que pueda realizar sus actividades de manera cómoda y segura.",
  "e": "La empresa ajusta las sillas, escritorios y monitores de los programadores para evitar molestias físicas durante la jornada.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 15,
  "t": "Ergonomía cognitiva",
  "d": "Se relaciona con la forma en que las personas procesan información, mantienen la atención y toman decisiones mientras realizan sus actividades.",
  "e": "Un desarrollador debe revisar varias tareas y notificaciones al mismo tiempo, por lo que se organizan sus actividades para evitar la sobrecarga mental.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 16,
  "t": "Síndrome visual informático",
  "d": "Es un conjunto de molestias en los ojos y la visión que pueden aparecer por pasar muchas horas utilizando pantallas digitales.",
  "e": "Un programador presenta ojos secos, visión borrosa y dolor de cabeza después de pasar gran parte del día revisando código.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 17,
  "t": "Síndrome del túnel carpiano",
  "d": "Es una afectación que ocurre cuando se comprime un nervio de la muñeca, causando dolor, hormigueo o pérdida de sensibilidad en la mano.",
  "e": "Una persona del área de soporte presenta hormigueo en los dedos después de realizar movimientos repetitivos con el teclado y el mouse.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 18,
  "t": "Riesgo psicosocial",
  "d": "Son las condiciones relacionadas con la organización del trabajo que pueden afectar la salud mental y emocional de los trabajadores.",
  "e": "El equipo de desarrollo recibe entregas urgentes constantemente y trabaja bajo mucha presión, lo que puede generar estrés y agotamiento.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 19,
  "t": "Carga mental",
  "d": "Es el esfuerzo de concentración, memoria y atención que necesita una persona para realizar sus actividades laborales.",
  "e": "Un técnico de DevOps debe revisar varias alertas del servidor y solucionar fallas al mismo tiempo, lo que puede generar cansancio mental.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 20,
  "t": "Pausa activa",
  "d": "Es un descanso corto durante la jornada laboral en el que se realizan movimientos y ejercicios para disminuir la tensión física y mental.",
  "e": "Los programadores realizan estiramientos de brazos, cuello y espalda después de varias horas trabajando frente al computador.",
  "c": "Ergonomía y salud"
 },
 {
  "n": 21,
  "t": "COPASST",
  "d": "Es el Comité Paritario de Seguridad y Salud en el Trabajo, encargado de promover la seguridad, apoyar la prevención de accidentes y ayudar a mejorar las condiciones laborales.",
  "e": "En la empresa, el COPASST revisa los puestos de trabajo de los programadores y propone mejorar las sillas y la iluminación.",
  "c": "Gestión"
 },
 {
  "n": 22,
  "t": "Comité de Convivencia Laboral",
  "d": "Es un grupo encargado de promover buenas relaciones entre los trabajadores y prevenir situaciones de acoso laboral.",
  "e": "Cuando se presentan conflictos constantes entre dos integrantes del equipo de desarrollo, el comité puede intervenir para buscar una solución mediante el diálogo.",
  "c": "Gestión"
 },
 {
  "n": 23,
  "t": "Matriz de peligros IPER",
  "d": "Es una herramienta que permite identificar los peligros, evaluar los riesgos y establecer medidas para controlarlos.",
  "e": "La empresa utiliza una matriz para identificar riesgos como malas posturas en desarrollo, contacto con equipos eléctricos en servidores y estrés por exceso de trabajo.",
  "c": "Gestión"
 },
 {
  "n": 24,
  "t": "Jerarquía de controles",
  "d": "Es el orden de prioridad que se utiliza para elegir las medidas más adecuadas para eliminar o reducir los riesgos laborales. Primero se busca eliminar el peligro y después se consideran otras medidas de protección.",
  "e": "Si existen cables atravesados en una zona de circulación, la empresa busca retirar o reubicar el cableado antes de utilizar señalizaciones como medida adicional.",
  "c": "Gestión"
 },
 {
  "n": 25,
  "t": "Elementos de Protección Personal (EPP)",
  "d": "Son los elementos que utiliza un trabajador para protegerse de los peligros presentes durante sus actividades laborales.",
  "e": "El personal de servicios generales utiliza guantes adecuados para manipular productos de limpieza y evitar el contacto directo con sustancias irritantes.",
  "c": "Gestión"
 },
 {
  "n": 26,
  "t": "Inspección de seguridad",
  "d": "Es una revisión que se realiza en las instalaciones, equipos y puestos de trabajo para encontrar situaciones que puedan ocasionar accidentes.",
  "e": "El responsable de SST revisa el cuarto de servidores, verifica que los cables estén organizados y que el extintor se encuentre en buenas condiciones.",
  "c": "Gestión"
 },
 {
  "n": 27,
  "t": "Capacitación en SST",
  "d": "Es la formación que reciben los trabajadores para aprender a identificar peligros, prevenir accidentes y actuar de manera segura durante sus actividades.",
  "e": "La empresa realiza una capacitación sobre riesgos eléctricos y uso seguro de los equipos para el personal de DevOps y soporte técnico.",
  "c": "Gestión"
 },
 {
  "n": 28,
  "t": "Plan de emergencias",
  "d": "Es un documento que establece cómo deben actuar los trabajadores ante situaciones como incendios, sismos u otras emergencias.",
  "e": "Si se presenta un incendio en el cuarto de servidores, los trabajadores siguen las instrucciones de evacuación y se dirigen hacia el punto de encuentro.",
  "c": "Emergencias y ambiente"
 },
 {
  "n": 29,
  "t": "Brigada de emergencias",
  "d": "Es un grupo de trabajadores capacitados para apoyar la atención de emergencias, realizar evacuaciones y brindar ayuda inicial cuando sea necesario.",
  "e": "Si ocurre una emergencia en la empresa, los integrantes de la brigada orientan a los trabajadores y visitantes hacia la salida de emergencia.",
  "c": "Emergencias y ambiente"
 },
 {
  "n": 30,
  "t": "Gestión de residuos RAEE",
  "d": "Es el manejo adecuado de los residuos de aparatos eléctricos y electrónicos para evitar que se conviertan en un peligro para las personas y el medio ambiente.",
  "e": "Cuando se reemplazan computadores, discos duros o equipos de red, la empresa los lleva a la zona de RAEE para almacenarlos y entregarlos a un gestor autorizado.",
  "c": "Emergencias y ambiente"
 }
];

/* ---------- Pausas activas ---------- */
NEXORA.rutinas = [
  { id: "manos", nombre: "Manos y muñecas", icono: "✋", resumen: "Para quien digita y usa el mouse muchas horas (previene tensión de muñeca y dedos).",
    pasos: [
      { t: "Abrir y cerrar las manos", s: 20, anim: "pulse", txt: "Con los brazos relajados, abre los dedos al máximo y ciérralos en un puño suave. Repite con ritmo tranquilo." },
      { t: "Círculos de muñeca", s: 30, anim: "spin", txt: "Gira las muñecas 15 segundos hacia un lado y 15 hacia el otro, sin apurarte." },
      { t: "Estiramiento de flexores", s: 30, anim: "sway", txt: "Brazo extendido con la palma hacia arriba; con la otra mano lleva suavemente los dedos hacia abajo. 15 s por mano. No debe doler." },
      { t: "Estiramiento de extensores", s: 30, anim: "sway", txt: "Brazo extendido con la palma hacia abajo; con la otra mano lleva suavemente los dedos hacia ti. 15 s por mano." },
      { t: "Palmas juntas", s: 20, anim: "pulse", txt: "Junta las palmas frente al pecho y baja las manos despacio, manteniendo las palmas unidas, hasta sentir un estiramiento leve." },
      { t: "Sacudir las manos", s: 15, anim: "shake", txt: "Deja caer los brazos y sacude las manos con suavidad para soltar la tensión." }
    ] },
  { id: "cuello", nombre: "Cuello y hombros", icono: "🧍", resumen: "Alivia la tensión cervical por mirar la pantalla y por hombros elevados.",
    pasos: [
      { t: "Respiración profunda", s: 20, anim: "breathe", txt: "Espalda recta, inhala por la nariz contando 4 y exhala lento por la boca contando 6." },
      { t: "Inclinación lateral", s: 30, anim: "sway", txt: "Lleva la oreja hacia el hombro sin subir el hombro. 15 s por lado, respirando normal." },
      { t: "Giro suave de cuello", s: 20, anim: "sway", txt: "Gira la cabeza despacio para mirar por encima de un hombro y luego del otro. Sin forzar ni echar la cabeza atrás." },
      { t: "Barbilla al pecho", s: 15, anim: "pulse", txt: "Baja la barbilla hacia el pecho hasta sentir un estiramiento leve en la nuca y sostén." },
      { t: "Subir y soltar hombros", s: 20, anim: "pulse", txt: "Sube los hombros hacia las orejas, sostén 3 segundos y suéltalos de golpe." },
      { t: "Círculos de hombros", s: 20, anim: "spin", txt: "Haz círculos amplios hacia atrás con ambos hombros." },
      { t: "Juntar omóplatos", s: 20, anim: "pulse", txt: "Lleva los codos atrás y junta los omóplatos como si sostuvieras un lápiz entre ellos. Sostén y suelta." }
    ] },
  { id: "tronco", nombre: "Tronco y espalda", icono: "🧘", resumen: "Para contrarrestar horas sentado: espalda, cadera y circulación.",
    pasos: [
      { t: "Estirarse hacia arriba", s: 20, anim: "pulse", txt: "Entrelaza los dedos, gira las palmas hacia arriba y estira los brazos sobre la cabeza." },
      { t: "Torsión de tronco", s: 30, anim: "sway", txt: "Sentado con la espalda recta, gira el tronco hacia un lado apoyando la mano en el respaldo. 15 s por lado." },
      { t: "Inclinación lateral", s: 30, anim: "sway", txt: "De pie o sentado, un brazo sobre la cabeza y el tronco inclinado hacia el lado contrario. 15 s por lado." },
      { t: "Flexión hacia adelante", s: 20, anim: "pulse", txt: "Sentado, deja caer el tronco hacia los muslos con los brazos sueltos. Sube despacio, vértebra por vértebra." },
      { t: "Extensión lumbar suave", s: 15, anim: "pulse", txt: "De pie, manos en la cintura, empuja la cadera hacia adelante e inclínate muy levemente hacia atrás." },
      { t: "Caminar en el lugar", s: 30, anim: "march", txt: "Ponte de pie y camina en el sitio o por el pasillo (despejado) para reactivar la circulación." }
    ] },
  { id: "vista", nombre: "Vista", icono: "👁️", resumen: "Reduce el cansancio visual (síndrome visual informático). Incluye la regla 20-20-20.",
    pasos: [
      { t: "Parpadeo consciente", s: 20, anim: "blink", txt: "Parpadea de forma completa y lenta unas 10 veces para rehidratar el ojo." },
      { t: "Mirar lejos (20-20-20)", s: 20, anim: "far", txt: "Aparta la vista de la pantalla y mira un objeto a unos 6 metros (20 pies) o más." },
      { t: "Enfoque cerca-lejos", s: 30, anim: "far", txt: "Mira tu pulgar a unos 25 cm durante 5 s y luego un objeto lejano otros 5 s. Alterna." },
      { t: "Movimiento horizontal y vertical", s: 20, anim: "lr", txt: "Sin mover la cabeza, lleva los ojos a izquierda y derecha, y luego arriba y abajo." },
      { t: "Círculos con los ojos", s: 20, anim: "spin", txt: "Dibuja círculos grandes con la mirada, 10 s en cada sentido." },
      { t: "Palmeo", s: 20, anim: "breathe", txt: "Frota las palmas para calentarlas y cúbrelas sobre los ojos cerrados, sin presionar. Respira lento." }
    ] }
];

/* ---------- Alertas de fatiga (temporizadores) ---------- */
NEXORA.alertas = [
  { id: "ojos", nombre: "Regla 20-20-20", icono: "👁️", cadaMin: 20, descansoSeg: 20, color: "#0e7c86",
    msg: "Aparta la vista de la pantalla y mira algo a 6 metros (20 pies) durante 20 segundos.",
    desc: "Cada 20 minutos de pantalla, mira un objeto a 20 pies (≈6 m) durante 20 segundos." },
  { id: "pausa", nombre: "Pausa activa", icono: "🤸", cadaMin: 60, descansoSeg: 300, color: "#d9480f",
    msg: "Levántate y haz una rutina de pausa activa (manos, cuello, tronco). Dura unos 5 minutos.",
    desc: "Cada hora, un descanso activo de 5 minutos para manos, cuello y espalda." },
  { id: "pomodoro", nombre: "Bloque de enfoque 25/5", icono: "🍅", cadaMin: 25, descansoSeg: 300, color: "#2f9e44",
    msg: "Cierra el bloque de enfoque: guarda tu trabajo (commit) y descansa 5 minutos lejos de la pantalla.",
    desc: "Técnica Pomodoro: 25 minutos de trabajo concentrado y 5 de descanso." },
  { id: "agua", nombre: "Hidratación", icono: "💧", cadaMin: 90, descansoSeg: 30, color: "#1971c2",
    msg: "Toma agua y camina un momento. Las pausas de hidratación también rompen la postura estática.",
    desc: "Cada 90 minutos, un vaso de agua y un par de pasos." }
];

/* ---------- Puesto ideal: puntos del diagrama ---------- */
NEXORA.puesto = [
  { n: 1, t: "Silla ergonómica", v: "Altura regulable, respaldo con soporte lumbar, base de 5 apoyos con ruedas y apoyabrazos ajustables.", m: "Pies planos en el piso; rodillas y caderas cerca de 90°–100°." },
  { n: 2, t: "Escritorio y espacio libre", v: "Superficie a una altura que permita codos a 90°–100° al digitar y espacio libre bajo la mesa para las piernas.", m: "Mantener al menos 60 cm de espacio libre para piernas y sin objetos bajo el escritorio." },
  { n: 3, t: "Monitor", v: "Borde superior de la pantalla a la altura de los ojos o apenas por debajo; a un largo de brazo, con ligera inclinación hacia atrás.", m: "Distancia aproximada 50–70 cm. Si hay dos pantallas, la principal al frente y alineadas." },
  { n: 4, t: "Teclado y mouse", v: "A la altura de los codos, con las muñecas en posición neutra y el mouse pegado al teclado.", m: "Evitar apoyar la muñeca sobre bordes duros; usar mouse/teclado ergonómicos si la evaluación lo indica." },
  { n: 5, t: "Iluminación", v: "Luz uniforme en el plano de trabajo, pantalla sin reflejos y ventanas de lado, no de frente ni de espalda.", m: "Orientativo 300–500 lux en el puesto; verificar con medición y el reglamento técnico de iluminación aplicable." },
  { n: 6, t: "Periféricos de apoyo", v: "Soporte de portátil o elevador de pantalla, diadema para reuniones y reposapiés si los pies no apoyan.", m: "El portátil solo se usa con teclado y mouse externos para no encorvar el cuello." },
  { n: 7, t: "Gestión de cables", v: "Cables recogidos en bandeja bajo el escritorio o canaleta, con amarres reutilizables; regletas fijas y con protección.", m: "Ningún cable en el piso ni en zonas de paso. Prohibidas las extensiones en cadena." },
  { n: 8, t: "Pausas y movimiento", v: "Cambios de posición frecuentes y pausa activa programada; el puesto deja espacio para estirarse.", m: "Usa el módulo de Pausas activas y las alertas de fatiga de este portal." }
];

NEXORA.medidas = [
  ["Codos", "90°–100° al digitar", "Escritorio y silla"],
  ["Rodillas / cadera", "≈90°–100°, pies apoyados", "Silla y reposapiés"],
  ["Pantalla (distancia)", "50–70 cm (un brazo)", "Monitor"],
  ["Pantalla (altura)", "Borde superior a la altura de los ojos", "Monitor"],
  ["Muñecas", "Posición neutra (sin doblar)", "Teclado y mouse"],
  ["Iluminación", "300–500 lux orientativo, sin reflejos", "Luminarias / ventanas"],
  ["Pausa visual", "20-20-20", "Alertas de fatiga"],
  ["Pausa activa", "5 min cada hora", "Rutinas del portal"]
];

/* ---------- Lista de chequeo QA ---------- */
NEXORA.qa = [
  { cat: "Carga mental y riesgo psicosocial", ref: "Res. 2646/2008 · Ergonomía cognitiva", items: [
    "El plan de sprint o entrega se estimó con la capacidad real del equipo (sin horas extra permanentes).",
    "Cada persona tiene prioridades claras y no más de dos tareas críticas a la vez.",
    "Existen espacios sin interrupciones (bloques de enfoque) para programar o probar.",
    "Las notificaciones y reuniones no fragmentan toda la jornada.",
    "Hay un canal conocido para reportar presión excesiva, acoso o conflictos (Comité de Convivencia Laboral).",
    "Los turnos de guardia o despliegues nocturnos se rotan y tienen descanso compensatorio.",
    "Los plazos urgentes se revisan con el líder de proyectos y se documentan los riesgos.",
    "Se aplica periódicamente la batería de riesgo psicosocial y se revisan sus resultados."
  ] },
  { cat: "Fatiga visual", ref: "Síndrome visual informático · 20-20-20", items: [
    "Las alertas 20-20-20 están activas en el puesto o en el navegador.",
    "El brillo y el contraste de la pantalla se ajustan a la luz del entorno.",
    "No hay reflejos ni luz directa sobre la pantalla (ventanas, lámparas).",
    "El tamaño de letra del editor y los temas (claro/oscuro) son cómodos para el usuario.",
    "La pantalla está a 50–70 cm y su borde superior a la altura de los ojos o más abajo.",
    "El personal reporta ardor, visión borrosa o dolor de cabeza y se hace seguimiento.",
    "Se ofrecen exámenes de salud ocupacional visual según el programa de vigilancia."
  ] },
  { cat: "Puesto de trabajo ergonómico", ref: "Ergonomía · Puesto ideal", items: [
    "La silla es regulable, con soporte lumbar y los pies quedan apoyados.",
    "Los codos forman 90°–100° al digitar y las muñecas permanecen neutras.",
    "Teclado y mouse están al alcance sin estirar los brazos.",
    "Hay espacio libre bajo el escritorio y no se almacenan cajas bajo él.",
    "Se usan soporte de portátil, mouse y teclado externos cuando se trabaja en portátil.",
    "Se realiza la pausa activa programada (manos, cuello, tronco y vista)."
  ] },
  { cat: "Condiciones seguras del entorno", ref: "GTC 45 · Plan de emergencias", items: [
    "No hay cables sueltos ni atravesados en zonas de circulación.",
    "Las multitomas no están sobrecargadas ni conectadas en cadena.",
    "El tablero eléctrico y el rack están cerrados, señalizados y con acceso restringido.",
    "Las rutas de evacuación y la salida de emergencia están despejadas y demarcadas.",
    "El extintor adecuado para riesgo eléctrico está vigente y visible.",
    "El botiquín está completo y señalizado.",
    "La temperatura del cuarto de servidores se monitorea y tiene alarma.",
    "Los residuos electrónicos (RAEE) se separan y entregan a un gestor autorizado."
  ] },
  { cat: "Ciclo de desarrollo (SDLC)", ref: "ISO/IEC 25000 · Gestión del cambio", items: [
    "Planeación: la definición de «terminado» incluye tiempo para pruebas y descanso.",
    "Desarrollo: se programan revisiones de código en horario laboral y de forma rotativa.",
    "Pruebas (QA): las pruebas largas se reparten para no concentrar cargas en pocas personas.",
    "Despliegue: se evita desplegar fuera de jornada; si es necesario, hay plan y relevo.",
    "Soporte: la atención a incidentes tiene turnos, escalamiento y desconexión definida.",
    "Retrospectiva: se revisa cada sprint el bienestar del equipo y se registran acciones de mejora."
  ] }
];

/* ---------- Emergencias ---------- */
NEXORA.emergencias = [
  { id: "corto", nombre: "Corto circuito en estación o rack", icono: "⚡", pasos: [
    ["Cualquier trabajador", "Detecta humo, olor a quemado o chispas en una estación o en el rack e informa de inmediato al personal de TI."],
    ["Personal TI", "Identifica el equipo afectado y verifica si se puede aislar sin exponerse."],
    ["Personal TI", "Si es posible, aísla el equipo. Si no, corta la energía del área afectada y avisa al coordinador SST."],
    ["Líder de evacuación", "Evalúa la magnitud, activa la alarma general si es necesario e instruye al brigadista."],
    ["Brigadista", "Atiende el conato con el extintor adecuado para riesgo eléctrico solo si es seguro; nunca usa agua."],
    ["Coordinador SST", "Verifica el área, confirma que no hay heridos y registra el incidente para su investigación."],
    ["Fin", "Emergencia controlada. Se retoman labores cuando SST lo autorice."]
  ] },
  { id: "incendio", nombre: "Incendio en sala de servidores", icono: "🔥", pasos: [
    ["Personal TI", "Detecta el incendio o la activación del sistema de extinción y notifica de inmediato al coordinador SST y a la brigada."],
    ["Coordinador SST", "Activa la alarma de evacuación y acude a la sala solo hasta donde sea seguro."],
    ["Coordinador SST", "Activa la alarma contra incendios y llama a los organismos de socorro (Bomberos)."],
    ["Brigadista", "Ayuda a evacuar a las personas con movilidad reducida y cierra puertas para frenar el humo."],
    ["Líder de evacuación", "Verifica que las áreas queden vacías y dirige a todos al punto de encuentro."],
    ["Líder de evacuación", "Hace el conteo del personal y visitantes en el punto de encuentro."],
    ["Organismos de socorro", "Reciben la alerta, llegan al sitio, atienden heridos y controlan el incendio."],
    ["Fin", "Emergencia controlada. Regreso a labores solo con autorización de SST."]
  ] },
  { id: "sismo", nombre: "Evacuación por sismo", icono: "🌎", pasos: [
    ["Todos", "Durante el temblor: agáchate, cúbrete bajo estructura firme y aléjate de ventanas, estanterías y del rack."],
    ["Líder de evacuación", "Al terminar el movimiento, da la orden de evacuar por las rutas demarcadas, sin ascensores."],
    ["Brigadista", "Revisa el área y apoya a quien lo necesite; cierra gas y energía si es seguro."],
    ["Personal TI", "Si hay tiempo y es seguro, apaga o protege equipos críticos; la prioridad es la vida, no los equipos."],
    ["Líder de evacuación", "Conduce a todos al punto de encuentro externo y hace el conteo."],
    ["Coordinador SST", "Evalúa daños, comunica con organismos de socorro y autoriza el reingreso solo tras la inspección."],
    ["Fin", "Emergencia controlada. Se revisan daños y se actualiza el plan de emergencias."]
  ] }
];

NEXORA.roles = [
  ["Brigadista", "Atiende el conato de incendio y apoya a quienes necesitan ayuda."],
  ["Líder de evacuación", "Da la orden de salida, verifica áreas y cuenta al personal."],
  ["Personal TI", "Aísla o apaga equipos de forma segura y reporta fallas eléctricas."],
  ["Coordinador SST", "Dirige la respuesta, activa alarmas y llama a los organismos de socorro."],
  ["Organismos de socorro", "Bomberos, Cruz Roja o Defensa Civil: atienden heridos y controlan la emergencia."]
];

/* ---------- Equipo / empresa ---------- */
NEXORA.cargos = [
  ["Gerente general", 1], ["Coordinador SST", 1], ["Administrador/contador", 1], ["Talento humano", 1],
  ["Líder de proyectos", 1], ["Desarrolladores backend", 4], ["Desarrolladores frontend", 4], ["Analistas QA", 2],
  ["Diseñadores UX/UI", 2], ["DevOps/infraestructura", 1], ["Soporte técnico", 3], ["Comerciales", 2],
  ["Servicios generales", 1], ["Recepcionista/vigilancia", 1]
];
