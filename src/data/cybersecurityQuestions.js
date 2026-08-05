export const cybersecurityQuizzes = {
  101: {
    moduleId: 101,
    title: 'Quiz: Introduccion a la IA Generativa',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que significa LLM?', options: ['Large Language Model', 'Linear Learning Machine', 'Limited Language Module', 'Long Lasting Memory'], correct: 0 },
      { id: 2, question: 'Cual es el uso principal de los LLMs en ciberseguridad?', options: ['Crear imagenes', 'Analizar texto y generar reportes de amenazas', 'Configurar firewalls', 'Gestionar contrasenas'], correct: 1 },
      { id: 3, question: 'Que es un modelo de IA generativa?', options: ['Un antivirus', 'Un sistema que crea contenido a partir de datos de entrenamiento', 'Un firewall', 'Un router'], correct: 1 },
      { id: 4, question: 'Que parametro controla la variabilidad de respuestas?', options: ['Max tokens', 'Temperature', 'Model size', 'Batch size'], correct: 1 },
      { id: 5, question: 'Que es un caso de uso empresarial de IA generativa?', options: ['Jugar videojuegos', 'Automatizar respuestas a incidentes de seguridad', 'Crear memes', 'Ver Netflix'], correct: 1 },
      { id: 6, question: 'Cual de estos NO es un modelo de IA generativa?', options: ['GPT', 'Claude', 'DALL-E', 'Firewall'], correct: 3 },
      { id: 7, question: 'Que es fine-tuning?', options: ['Ajustar un modelo pre-entrenado con datos especificos', 'Entrenar un modelo desde cero', 'Borrar un modelo', 'Instalar un modelo'], correct: 0 },
      { id: 8, question: 'Para que sirve RAG en contexto de seguridad?', options: ['Crear virus', 'Recuperar documentos de politicas antes de responder', 'Destruir datos', 'Enviar spam'], correct: 1 },
      { id: 9, question: 'Que es un prompt?', options: ['Una contrasena', 'Instruccion o pregunta dada a un modelo de IA', 'Un tipo de malware', 'Un archivo de sistema'], correct: 1 },
      { id: 10, question: 'Cual es el riesgo principal de usar IA generativa en empresas?', options: ['Es muy barata', 'Posible fuga de datos confidenciales', 'Es lenta', 'No sirve para nada'], correct: 1 }
    ]
  },
  102: {
    moduleId: 102,
    title: 'Quiz: Conceptos de Ciberseguridad',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que significa el triada CIA?', options: ['Confidencialidad, Integridad, Disponibilidad', 'Central Intelligence Agency', 'Computer Internet Access', 'Cyber Intelligence Alliance'], correct: 0 },
      { id: 2, question: 'Que es un ataque de phishing?', options: ['Un tipo de virus', 'Intentar obtener datos mediante engano', 'Una actualizacion de software', 'Un tipo de firewall'], correct: 1 },
      { id: 3, question: 'Que es la confidencialidad en seguridad?', options: ['Que los datos esten disponibles siempre', 'Proteger datos de acceso no autorizado', 'Que los datos sean rapidos', 'Que los datos sean bonitos'], correct: 1 },
      { id: 4, question: 'Que es un ransomware?', options: ['Un tipo de firewall', 'Malware que cifra datos y pide rescate', 'Un antivirus', 'Un sistema operativo'], correct: 1 },
      { id: 5, question: 'Que es la integridad de datos?', options: ['Que los datos sean rapidos', 'Que los datos no sean alterados sin autorizacion', 'Que los datos esten en la nube', 'Que los datos sean publicos'], correct: 1 },
      { id: 6, question: 'Que es un actor de amenazas?', options: ['Un actor de cine', 'Entidad que ejecuta ataques ciberneticos', 'Un tipo de virus', 'Un empleado de IT'], correct: 1 },
      { id: 7, question: 'Que es la disponibilidad en CIA?', options: ['Que los datos esten cifrados', 'Que los sistemas esten accesibles cuando se necesiten', 'Que los datos sean confidenciales', 'Que los datos sean integros'], correct: 1 },
      { id: 8, question: 'Que es un firewall?', options: ['Un tipo de malware', 'Sistema que filtra trafico de red', 'Un antivirus', 'Un tipo de phishing'], correct: 1 },
      { id: 9, question: 'Que es un vector de ataque?', options: ['Un tipo de virus', 'Metodo o camino utilizado para comprometer un sistema', 'Un firewall', 'Un antivirus'], correct: 1 },
      { id: 10, question: 'Cual es un modelo de seguridad conocido?', options: ['Modelo OSI', 'Modelo de Defensa en Profundidad', 'Modelo de Bitcoin', 'Modelo de Red Neural'], correct: 1 }
    ]
  },
  103: {
    moduleId: 103,
    title: 'Quiz: Ingenieria Social con IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un deepfake?', options: ['Un tipo de firewall', 'Contenido audiovisual sintetico y manipulado', 'Un antivirus', 'Un tipo de phishing'], correct: 1 },
      { id: 2, question: 'Como puede la IA mejorar el phishing?', options: ['Hace phishing mas dificil', 'Personalizar mensajes de forma mas convincente', 'Eliminar phishing', 'No tiene efecto'], correct: 1 },
      { id: 3, question: 'Que es ingenieria social?', options: ['Programar computadoras', 'Manipular personas para obtener informacion confidencial', 'Construir redes sociales', 'Crear software'], correct: 1 },
      { id: 4, question: 'Como protegerse de deepfakes?', options: ['Ignorar todo', 'Verificar fuentes y usar herramientas de deteccion', 'No usar internet', 'Compartir todo'], correct: 1 },
      { id: 5, question: 'Que es spear phishing?', options: ['Pesca comun', 'Phishing dirigido a un individuo o organizacion especifica', 'Un tipo de firewall', 'Un antivirus'], correct: 1 },
      { id: 6, question: 'Que puede generar un LLM para un atacante?', options: ['Solo respuestas correctas', 'Mensajes de phishing personalizados en escala', 'Firewalls', 'Antivirus'], correct: 1 },
      { id: 7, question: 'Que es pretexting?', options: ['Tipo de virus', 'Crear un escenario falso para enganar a la victima', 'Un tipo de firewall', 'Una actualizacion'], correct: 1 },
      { id: 8, question: 'Cual es la mejor defensa contra ingenieria social?', options: ['No usar tecnologia', 'Educacion y verificacion de identidad', 'Contrasenas largas', 'Solo usar antivirus'], correct: 1 },
      { id: 9, question: 'Que es vishing?', options: ['Visual phishing', 'Phishing por telefono', 'Phishing por video', 'Phishing por email'], correct: 1 },
      { id: 10, question: 'Como detectar un email de phishing generado por IA?', options: ['Es imposible detectar', 'Analizar inconsistencias y verificar remitente', 'No recibir emails', 'Borrar todo'], correct: 1 }
    ]
  },
  104: {
    moduleId: 104,
    title: 'Quiz: Politicas de Uso Seguro de IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un data leak en IA?', options: ['Filtracion de datos confidenciales a traves de modelos de IA', 'Un tipo de virus', 'Una actualizacion', 'Un firewall'], correct: 0 },
      { id: 2, question: 'Que es una politica de uso de IA?', options: ['Un tipo de malware', 'Reglas y directrices para el uso seguro de herramientas de IA', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 3, question: 'Que es un assessment de riesgos?', options: ['Un tipo de ataque', 'Evaluacion sistematica de amenazas potenciales', 'Una actualizacion', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Cual es un riesgo de usar IA sin politicas?', options: ['Mejores resultados', 'Exposicion de datos sensibles', 'Mas productividad', 'Menos costos'], correct: 1 },
      { id: 5, question: 'Que es un DLP en contexto de IA?', options: ['Data Leakage Prevention - Prevencion de filtraciones', 'Deep Learning Protocol', 'Direct Link Protocol', 'Dynamic Load Processing'], correct: 0 },
      { id: 6, question: 'Que datos NUNCA se deben enviar a IA publica?', options: ['Informacion publica', 'Datos personales y confidenciales de clientes', 'Noticias', 'Recetas de cocina'], correct: 1 },
      { id: 7, question: 'Que es un shadow IT en IA?', options: ['Herramientas de IA no autorizadas usadas por empleados', 'Un tipo de firewall', 'Un antivirus', 'Una politica oficial'], correct: 0 },
      { id: 8, question: 'Para que sirve una matriz de clasificacion de datos?', options: ['Para clasificar musica', 'Determinar que datos pueden ser enviados a IA', 'Para clasificar imagenes', 'Para crear contrasenas'], correct: 1 },
      { id: 9, question: 'Que es un AUP (Acceptable Use Policy)?', options: ['Politica de uso aceptable de tecnologia', 'Aislamiento de Usuarios Privilegiados', 'Acceso Unico Persistente', 'Auditoria de Usuarios Principales'], correct: 0 },
      { id: 10, question: 'Cual es el primer paso para implementar politicas de IA?', options: ['Comprar licencias', 'Inventario de herramientas de IA en uso', 'Entrenar modelos', 'Desplegar chatbots'], correct: 1 }
    ]
  },
  105: {
    moduleId: 105,
    title: 'Quiz: Analisis de Logs con IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un log de seguridad?', options: ['Un tipo de virus', 'Registro chronologico de eventos del sistema', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 2, question: 'Que formato es comun para logs?', options: ['DOC', 'JSON y Syslog', 'MP3', 'JPEG'], correct: 1 },
      { id: 3, question: 'Que es anomaly detection en logs?', options: ['Crear virus', 'Identificar patrones inusuales que pueden indicar un ataque', 'Borrar logs', 'Crear backups'], correct: 1 },
      { id: 4, question: 'Que es un SIEM?', options: ['Security Information and Event Management', 'Sistema Inteligente de Entrenamiento Manual', 'Servicio de Internet y Email', 'Sistema de Ingesta de Mensajes'], correct: 0 },
      { id: 5, question: 'Como ayuda la IA en el analisis de logs?', options: ['No ayuda', 'Automatiza la deteccion de amenazas y reduce el ruido', 'Borra los logs', 'Crea virus'], correct: 1 },
      { id: 6, question: 'Que es un correlacionador de eventos?', options: ['Un tipo de virus', 'Herramienta que relaciona eventos de multiples fuentes', 'Un firewall', 'Un antivirus'], correct: 1 },
      { id: 7, question: 'Que es un false positive en seguridad?', options: ['Una amenaza real', 'Una alerta que se activa erroneamente', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que tipo de trafico es sospechoso?', options: ['Trafico HTTP normal', 'Trafico en horarios no laborales hacia IPs desconocidas', 'Trafico de backup', 'Trafico interno'], correct: 1 },
      { id: 9, question: 'Que es un log de firewall?', options: ['Un antivirus', 'Registro de conexiones aceptadas y rechazadas', 'Un tipo de virus', 'Un backup'], correct: 1 },
      { id: 10, question: 'Cual es el beneficio de usar IA para analizar logs?', options: ['Mas gastos', 'Procesar grandes volumenes de datos rapidamente', 'Borrar logs automaticamente', 'Crear virus'], correct: 1 }
    ]
  },
  106: {
    moduleId: 106,
    title: 'Quiz: Prompts para Deteccion de Amenazas',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un prompt de analisis de malware?', options: ['Una contrasena', 'Instruccion para que la IA analice codigo malicioso', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 2, question: 'Que es threat classification?', options: ['Crear virus', 'Categorizar tipos de amenazas detectadas', 'Borrar archivos', 'Enviar emails'], correct: 1 },
      { id: 3, question: 'Como estructurar un prompt para analisis de amenazas?', options: ['Solo preguntar', 'Contexto + Datos del evento + Solicitud especifica', 'Un parrafo largo', 'Una palabra'], correct: 1 },
      { id: 4, question: 'Que informacion incluir en un prompt de respuesta a incidentes?', options: ['Solo nombre', 'Timestamp, IPs afectadas, tipo de ataque, sistemas comprometidos', 'Color del servidor', 'Marca del router'], correct: 1 },
      { id: 5, question: 'Que es un IOC (Indicator of Compromise)?', options: ['Un tipo de firewall', 'Evidencia forense de una intrusion', 'Un antivirus', 'Una actualizacion'], correct: 1 },
      { id: 6, question: 'Para que sirve un prompt de revision de reglas de firewall?', options: ['Crear virus', 'Identificar reglas obsoletas o conflictivas', 'Borrar reglas', 'Enviar emails'], correct: 1 },
      { id: 7, question: 'Que es un prompt de deteccion de phishing?', options: ['Una contrasena', 'Instruccion para que IA analice un email sospechoso', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es chain-of-thought en analisis de seguridad?', options: ['Guardar historial', 'Pedir a la IA que razone paso a paso sobre una amenaza', 'Crear imagenes', 'Reducir costos'], correct: 1 },
      { id: 9, question: 'Como evaluar la calidad de un prompt de deteccion?', options: ['Por su longitud', 'Por la precision y accionabilidad de la respuesta', 'Por su color', 'Por su precio'], correct: 1 },
      { id: 10, question: 'Que es un playbook en contexto de prompts?', options: ['Un tipo de virus', 'Conjunto de instrucciones paso a paso para responder a incidentes', 'Un antivirus', 'Un firewall'], correct: 1 }
    ]
  },
  107: {
    moduleId: 107,
    title: 'Quiz: Automatizacion de Respuesta a Incidentes',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es SOAR?', options: ['Security Orchestration, Automation and Response', 'Sistema Operativo Avanzado de Redes', 'Servicio de Ordenes y Respuestas', 'Sistema de Organizacion y Analisis de Riesgos'], correct: 0 },
      { id: 2, question: 'Que es un playbook de seguridad?', options: ['Un tipo de virus', 'Flujo de pasos automaticos para responder a incidentes', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 3, question: 'Que es un alert flow?', options: ['Un tipo de malware', 'Secuencia de alertas generadas por un evento de seguridad', 'Un firewall', 'Un antivirus'], correct: 1 },
      { id: 4, question: 'Cual es el beneficio principal de automatizar respuesta a incidentes?', options: ['Mas trabajo manual', 'Reducir tiempo de respuesta y human error', 'Aumentar costos', 'Crear mas alertas'], correct: 1 },
      { id: 5, question: 'Que es un triage en seguridad?', options: ['Un tipo de virus', 'Priorizacion de incidentes segun severidad', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que hace un playbook ante un ransomware?', options: ['Pagar rescate', 'Aislar sistemas afectados, analizar propagacion, restaurar backups', 'Ignorar', 'Compartir datos'], correct: 1 },
      { id: 7, question: 'Que es enrichment en incidentes?', options: ['Empobrecer datos', 'Agregar informacion adicional a un alerta para contexto', 'Borrar datos', 'Crear virus'], correct: 1 },
      { id: 8, question: 'Que es MTTR en seguridad?', options: ['Maximo de Tráfico Total Recibido', 'Mean Time To Resolve - Tiempo promedio de resolucion', 'Metodo de Transmision de Transporte de Red', 'Metrica de Transferencia de Respuesta'], correct: 1 },
      { id: 9, question: 'Que es una escalamiento automatico?', options: ['Reducir capacidad', 'Elevar incidentes criticos a equipos especializados automaticamente', 'Borrar logs', 'Enviar emails'], correct: 1 },
      { id: 10, question: 'Cual es el paso final de un playbook de incidentes?', options: ['Pagar', 'Documentar lecciones aprendidas y actualizar defensas', 'Ignorar', 'Cerrar el sistema'], correct: 1 }
    ]
  },
  108: {
    moduleId: 108,
    title: 'Quiz: Herramientas de Seguridad con IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es Microsoft Copilot for Security?', options: ['Un tipo de firewall', 'Asistente de IA integrado en herramientas de seguridad de Microsoft', 'Un antivirus', 'Un tipo de virus'], correct: 1 },
      { id: 2, question: 'Que es una herramienta de seguridad open source con IA?', options: ['Solo productos comerciales', 'Herramientas como Security Onion con capacidades de IA', 'No existen', 'Solo pagas'], correct: 1 },
      { id: 3, question: 'Que hace CrowdStrike Falcon?', options: ['Crear virus', 'Endpoint protection con IA para detectar amenazas', 'Un firewall', 'Un antivirus basico'], correct: 1 },
      { id: 4, question: 'Que es Darktrace?', options: ['Un tipo de virus', 'Plataforma de IA para deteccion de amenazas en red', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 5, question: 'Que es Splunk con IA?', options: ['Un tipo de virus', 'SIEM con capacidades de machine learning para analisis', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Cual es el rol de IA en las herramientas EDR?', options: ['Solo guardar logs', 'Detectar comportamientos anomalous en endpoints', 'Crear virus', 'Borrar archivos'], correct: 1 },
      { id: 7, question: 'Que es un XDR?', options: ['Tipo de virus', 'Extended Detection and Response - respuesta extendida', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que beneficio aporta la IA a las herramientas de seguridad?', options: ['Mas complejidad', 'Deteccion mas rapida y reduccion de falsos positivos', 'Mas costos', 'Menos funciones'], correct: 1 },
      { id: 9, question: 'Que es un chatbot de seguridad?', options: ['Un tipo de virus', 'Asistente virtual para consultas de ciberseguridad', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 10, question: 'Cual es una herramienta open source para analisis de malware?', options: ['Photoshop', 'YARA o Cuckoo Sandbox', 'Word', 'PowerPoint'], correct: 1 }
    ]
  },
  109: {
    moduleId: 109,
    title: 'Quiz: OWASP Top 10 para LLMs',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es prompt injection en LLMs?', options: ['Inyectar datos a una base de datos', 'Manipular el prompt para que el LLM ejecute acciones no deseadas', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 2, question: 'Que es un DoS contra LLMs?', options: ['Denegacion de servicio que sobrecarga el modelo', 'Un tipo de firewall', 'Un antivirus', 'Una actualizacion'], correct: 0 },
      { id: 3, question: 'Que es insecure output design?', options: ['Salida insegura que puede ser explotada por aplicaciones aguas abajo', 'Un tipo de virus', 'Un firewall', 'Un antivirus'], correct: 0 },
      { id: 4, question: 'Que es training data poisoning?', options: ['Limpiar datos', 'Manipular datos de entrenamiento para sesgar el modelo', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 5, question: 'Que es model denial of service?', options: ['Borrar el modelo', 'Ataque que hace que el modelo sea inutilizable o costoso', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que es supply chain vulnerabilities en LLMs?', options: ['Problemas en la cadena de suministro fisica', 'Vulnerabilidades en componentes y dependencias del modelo', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 7, question: 'Que es sensitive information disclosure?', options: ['Compartir informacion publica', 'El LLM revela datos confidenciales de entrenamiento', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es insecure plugin design?', options: ['Plugins bien disenados', 'Plugins que no validan adecuadamente las entradas', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 9, question: 'Como mitigar prompt injection?', options: ['No usar LLMs', 'Validacion de entrada + separation of duties + sandboxing', 'Usar contrasenas largas', 'Solo usar antivirus'], correct: 1 },
      { id: 10, question: 'Que es excessive agency en LLMs?', options: ['El modelo tiene demasiados permisos o capacidades', 'El modelo es muy pasivo', 'Un tipo de virus', 'Un firewall'], correct: 0 }
    ]
  },
  110: {
    moduleId: 110,
    title: 'Quiz: Data Poisoning y Ataques Adversarios',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es data poisoning?', options: ['Limpiar datos', 'Contaminar datos de entrenamiento para manipular comportamiento del modelo', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 2, question: 'Que es un ataque adversario?', options: ['Un ataque fisico', 'Manipular entradas para enganar a un modelo de IA', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 3, question: 'Que es membership inversion attack?', options: ['Invertir el orden de datos', 'Determinar si un dato especifico fue usado en entrenamiento', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Que es un backdoor attack en IA?', options: ['Puerta trasera fisica', 'Insertar comportamiento oculto que se activa con un trigger', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 5, question: 'Que es model stealing?', options: ['Robar un servidor', 'Replicar un modelo mediante consultas repetidas', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que es adversarial training?', options: ['Entrenar con adversarios', 'Incluir ejemplos adversariales en el entrenamiento para mejorar robustez', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 7, question: 'Que es un perturbation en ataques?', options: ['Una perturbacion fisica', 'Cambio minimo en la entrada para causar error en el modelo', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es data sanitization?', options: ['Limpiar discos duros', 'Proceso de validar y limpiar datos antes de entrenar', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 9, question: 'Cual es un efecto del data poisoning?', options: ['Mejor rendimiento', 'El modelo sesga decisiones o falla en casos especificos', 'Mas rapido', 'Menos costos'], correct: 1 },
      { id: 10, question: 'Que es un canary trap en datos?', options: ['Una trampa fisica', 'Incluir datos unicos para rastrear filtraciones', 'Un tipo de virus', 'Un firewall'], correct: 1 }
    ]
  },
  111: {
    moduleId: 111,
    title: 'Quiz: Seguridad en Bases de Datos Vectoriales',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es una base de datos vectorial?', options: ['Base de datos normal', 'Almacen optimizado para vectores de embeddings', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 2, question: 'Que es RAG en contexto de seguridad?', options: ['Retrieval Augmented Generation - recuperacion aumentada para generar respuestas', 'Un tipo de virus', 'Un firewall', 'Un antivirus'], correct: 0 },
      { id: 3, question: 'Que es una vulnerabilidad de RAG?', options: ['El RAG es perfecto', 'Inyeccion de contexto o manipulacion de documentos recuperados', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Como proteger embeddings?', options: ['No es necesario', 'Cifrar embeddings y controlar acceso a la base vectorial', 'Borrarlos', 'Compartirlos'], correct: 1 },
      { id: 5, question: 'Que es un vector store poisoning?', options: ['Limpiar vectores', 'Insertar vectores maliciosos en la base para sesgar resultados', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 6, question: 'Que es chunking en contexto de seguridad?', options: ['Dividir archivos grandes', 'Proceso de fragmentar documentos para indexacion segura', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 7, question: 'Que es un embedding inversion attack?', options: ['Invertir el orden', 'Recuperar texto original a partir de embeddings', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es access control en bases vectoriales?', options: ['Control de acceso fisico', 'Regular quien puede consultar o modificar vectores', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 9, question: 'Cual es un riesgo de exponer vectores?', options: ['Ninguno', 'Revelar informacion sensible del dominio', 'Solo rendimiento', 'Mas rapido'], correct: 1 },
      { id: 10, question: 'Que es semantic hacking?', options: ['Hackear servidores', 'Manipular el significado semantico de consultas para evadir seguridad', 'Un tipo de virus', 'Un firewall'], correct: 1 }
    ]
  },
  112: {
    moduleId: 112,
    title: 'Quiz: Prompt Guardrails',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un prompt firewall?', options: ['Un tipo de firewall de red', 'Filtro que bloquea prompts maliciosos antes de llegar al LLM', 'Un antivirus', 'Un tipo de virus'], correct: 1 },
      { id: 2, question: 'Que es un content filter?', options: ['Filtro de aire', 'Mecanismo que detecta y bloquea contenido inapropiado', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 3, question: 'Que son production guardrails?', options: ['Barandillas fisicas', 'Controles de seguridad implementados en sistemas de IA en produccion', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Cual es el proposito de un prompt guardrail?', options: ['Hacer respuestas mas largas', 'Prevenir abusos y mantener al modelo dentro de limites seguros', 'Aumentar costos', 'Reducir velocidad'], correct: 1 },
      { id: 5, question: 'Que es input validation en guardrails?', options: ['Validar archivos', 'Verificar que las entradas del usuario cumplan con reglas establecidas', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que es output filtering?', options: ['Filtrar aire', 'Revisar y filtrar las respuestas del LLM antes de mostrarlas', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 7, question: 'Que es un rate limiter en IA?', options: ['Limitar velocidad de internet', 'Controlar cuantas solicitudes puede hacer un usuario', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es un toxicity filter?', options: ['Filtro quimico', 'Detecta y bloquea contenido toxico o hiriente', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 9, question: 'Cual es un ejemplo de guardrail tecnico?', options: ['Politica escrita', 'Regex que detecta datos personales en prompts', 'Una reunion', 'Un email'], correct: 1 },
      { id: 10, question: 'Por que son importantes los guardrails?', options: ['No son importantes', 'Protegen contra abusos y garantizan uso responsable', 'Aumentan costos', 'Reducen funciones'], correct: 1 }
    ]
  },
  113: {
    moduleId: 113,
    title: 'Quiz: Amenazas Predictivas con IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es CTI (Cyber Threat Intelligence)?', options: ['Computer Technology Integration', 'Informacion sobre amenazas ciberneticas', 'Center for Technical Information', 'Cyber Tracking Infrastructure'], correct: 1 },
      { id: 2, question: 'Que es predictive threat modeling?', options: ['Reaccionar a ataques', 'Usar IA para predecir amenazas futuras', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 3, question: 'Que es intel sharing?', options: ['Compartir internet', 'Intercambio de inteligencia de amenazas entre organizaciones', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Como la IA mejora el CTI?', options: ['No lo mejora', 'Analiza grandes volumenes de datos para identificar patrones emergentes', 'Lo empeora', 'No tiene efecto'], correct: 1 },
      { id: 5, question: 'Que es threat landscape?', options: ['Paisaje visual', 'Conjunto completo de amenazas activas en un momento dado', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que es un Indicador de Compromise (IOC)?', options: ['Un tipo de firewall', 'Evidencia que indica una intrusion activa', 'Un antivirus', 'Una actualizacion'], correct: 1 },
      { id: 7, question: 'Que es TTPs en CTI?', options: ['Tecnicas, Tacticas y Procedimientos', 'Transferencia de Tecnologias Privadas', 'Tabla de Tipos de Phishing', 'Tunel de Transporte de Paquetes'], correct: 0 },
      { id: 8, question: 'Cual es el objetivo de la amenaza predictiva?', options: ['Reaccionar despues', 'Anticiparse a ataques antes de que ocurran', 'Crear virus', 'Ignorar amenazas'], correct: 1 },
      { id: 9, question: 'Que es MITRE ATT&CK?', options: ['Un tipo de virus', 'Framework de conocimiento sobre tacticas de ataque', 'Un antivirus', 'Un firewall'], correct: 1 },
      { id: 10, question: 'Que es risk scoring con IA?', options: ['Crear virus', 'Asignar puntuacion de riesgo automatica a activos o amenazas', 'Enviar emails', 'Borrar datos'], correct: 1 }
    ]
  },
  114: {
    moduleId: 114,
    title: 'Quiz: Cumplimiento y Normativas de IA',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es el EU AI Act?', options: ['Un tipo de firewall', 'Regulacion europea que clasifica sistemas de IA por riesgo', 'Un antivirus', 'Un tipo de virus'], correct: 1 },
      { id: 2, question: 'Que es NIST AI RMF?', options: ['National Institute of Standards and Technology AI Risk Management Framework', 'Norma Internacional de Software', 'Nuevo Instituto de Seguridad Tecnologica', 'Ninguna de las anteriores'], correct: 0 },
      { id: 3, question: 'Que es auditing de sistemas de IA?', options: ['Crear virus', 'Evaluacion sistematica para verificar cumplimiento y seguridad', 'Borrar logs', 'Enviar emails'], correct: 1 },
      { id: 4, question: 'Que clasificacion de riesgo tiene el EU AI Act para IA de vigilancia?', options: ['Sin riesgo', 'Riesgo limitado', 'Alto riesgo', 'Riesgo inaceptable'], correct: 2 },
      { id: 5, question: 'Que es un AI ethics board?', options: ['Tipo de firewall', 'Comite que supervisa el uso etico de IA', 'Un antivirus', 'Un tipo de virus'], correct: 1 },
      { id: 6, question: 'Que es transparency en IA?', options: ['Ser invisible', 'Hacer visible como funciona y toma decisiones un sistema de IA', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 7, question: 'Que es accountability en IA?', options: ['Rendir cuentas por el uso de IA', 'Hacer publicos los codigos fuente', 'Crear virus', 'Borrar datos'], correct: 0 },
      { id: 8, question: 'Cual es un requisito del EU AI Act para IA de alto riesgo?', options: ['Ninguno', 'Documentacion, monitoreo humano y evaluacion de sesgos', 'Solo usar open source', 'No usar internet'], correct: 1 },
      { id: 9, question: 'Que es un model card?', options: ['Tarjeta de credito', 'Documento que describe capacidades, limitaciones y sesgos de un modelo', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 10, question: 'Por que es importante el cumplimiento normativo en IA?', options: ['No es importante', 'Protege derechos, previene abusos y establece responsabilidades', 'Es opcional', 'Solo para empresas grandes'], correct: 1 }
    ]
  },
  115: {
    moduleId: 115,
    title: 'Quiz: Sesgos y Ataques Adversarios',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un sesgo en IA?', options: ['Sesgo periodistico', 'Preferencia sistematica del modelo hacia ciertos grupos o resultados', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 2, question: 'Que es bias mitigation?', options: ['Crear sesgos', 'Tecnicas para reducir o eliminar sesgos en modelos', 'Enviar emails', 'Borrar datos'], correct: 1 },
      { id: 3, question: 'Que es un ataque adversarial?', options: ['Ataque fisico', 'Manipular entradas para causar errores en el modelo', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Que es robustez en modelos de IA?', options: ['Ser robusto fisicamente', 'Capacidad de mantener rendimiento ante entradas adversariales', 'Ser rapido', 'Ser barato'], correct: 1 },
      { id: 5, question: 'Que es fairness en IA?', options: ['Justicia en los resultados del modelo', 'Velocidad de procesamiento', 'Costo del modelo', 'Tamano del modelo'], correct: 0 },
      { id: 6, question: 'Que es un FGSM attack?', options: ['Federated Gradient Sign Method - ataque que usa gradientes para crear perturbaciones', 'Firewall Generic Security Method', 'Frecuencia General de Seguridad del Modelo', 'File Generation Security Module'], correct: 0 },
      { id: 7, question: 'Que es testing adversarial?', options: ['Probar virus', 'Evaluar modelo con entradas deliberadamente maliciosas', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 8, question: 'Que es demographic parity?', options: ['Igualdad demografica', 'Criterio de fairness donde diferentes grupos tienen mismas tasas de positivos', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 9, question: 'Cual es un efecto de los sesgos en IA?', options: ['Mejores resultados', 'Discriminacion y decisiones injustas contra ciertos grupos', 'Mas rapido', 'Menos costos'], correct: 1 },
      { id: 10, question: 'Que es interpretability en IA?', options: ['Ser interprete', 'Capacidad de entender como el modelo toma decisiones', 'Crear virus', 'Enviar emails'], correct: 1 }
    ]
  },
  116: {
    moduleId: 116,
    title: 'Quiz: Arquitecturas de IA Seguras',
    passingScore: 70,
    questions: [
      { id: 1, question: 'Que es security by design?', options: ['Disenar para ser seguro desde el inicio', 'Agregar seguridad despues', 'Crear virus', 'Enviar emails'], correct: 0 },
      { id: 2, question: 'Que es un governance plan de IA?', options: ['Plan de gobierno', 'Marco politicas y procesos para gestionar IA de forma segura', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 3, question: 'Que es defense in depth en IA?', options: ['Defensa profunda fisica', 'Multiples capas de seguridad para proteger sistemas de IA', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 4, question: 'Que es zero trust en contexto de IA?', options: ['Confianza total', 'Nunca confiar, siempre verificar cada interaccion', 'Crear virus', 'Enviar emails'], correct: 1 },
      { id: 5, question: 'Que es model isolation?', options: ['Aislar modelos', 'Separar modelos de IA de otros sistemas criticos', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 6, question: 'Que es un ML pipeline seguro?', options: ['Tuberia fisica', 'Flujo de trabajo de ML con controles de seguridad integrados', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 7, question: 'Que es confidential computing en IA?', options: ['Computacion confidencial', 'Proteger datos durante procesamiento usando hardware seguro', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 8, question: 'Que es un AI red team?', options: ['Equipo rojo de IA', 'Grupo que simula ataques para probar defensas de IA', 'Un tipo de virus', 'Un firewall'], correct: 1 },
      { id: 9, question: 'Que es threat modeling en IA?', options: ['Crear virus', 'Identificar y evaluar amenazas potenciales en sistemas de IA', 'Enviar emails', 'Borrar datos'], correct: 1 },
      { id: 10, question: 'Por que son importantes las arquitecturas seguras?', options: ['No son importantes', 'Protegen contra amenazas y garantizan confiabilidad', 'Aumentan costos', 'Reducen funciones'], correct: 1 }
    ]
  }
}
