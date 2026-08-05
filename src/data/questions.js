export const quizzes = {
  1: {
    moduleId: 1, title: 'Quiz: Fundamentos y Generacion', passingScore: 70,
    questions: [
      { id: 1, question: 'Que significa LLM?', options: ['Large Language Model', 'Linear Learning Machine', 'Limited Language Module', 'Long Lasting Memory'], correct: 0 },
      { id: 2, question: 'Que controla el parametro "temperatura"?', options: ['La velocidad', 'La creatividad de las respuestas', 'El contexto', 'El costo'], correct: 1 },
      { id: 3, question: 'Estructura recomendada para un buen prompt?', options: ['Solo la pregunta', 'Rol + Contexto + Tarea + Formato', 'Un parrafo largo', 'Una palabra clave'], correct: 1 },
      { id: 4, question: 'Que hace Chain of Thought?', options: ['Guarda historial', 'Pide razonar paso a paso', 'Convierte texto a imagen', 'Reduce tokens'], correct: 1 },
      { id: 5, question: 'Que es un token?', options: ['Moneda digital', 'Unidad de texto', 'Tipo de archivo', 'Nivel de acceso'], correct: 1 },
      { id: 6, question: 'Cual NO es herramienta de imagenes?', options: ['Midjourney', 'Leonardo.ai', 'Google Sheets', 'DALL-E'], correct: 2 },
      { id: 7, question: 'Que es CFG Scale?', options: ['Tamano de imagen', 'Fidelidad al prompt', 'Pasos de refinado', 'Resolucion'], correct: 1 },
      { id: 8, question: 'Que es Negative Prompt?', options: ['Descripcion negativa', 'Lo que NO quieres que aparezca', 'Estilo artistico', 'Fecha de creacion'], correct: 1 },
      { id: 9, question: 'Diferencia principal ChatGPT vs Claude?', options: ['Precio', 'Claude es mas analitico y seguro', 'Claude no genera codigo', 'ChatGPT no entiende espanol'], correct: 1 },
      { id: 10, question: 'Para que sirve Few-shot?', options: ['Dar ejemplos de salida', 'Reducir prompt', 'Respuestas cortas', 'Eliminar tokens'], correct: 0 }
    ]
  },
  2: {
    moduleId: 2, title: 'Quiz: Automatizacion', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un trigger?', options: ['Accion manual', 'Evento que inicia la automatizacion', 'Error del sistema', 'Tipo de API'], correct: 1 },
      { id: 2, question: 'Diferencia API vs Webhook?', options: ['No hay', 'API: tu preguntas; Webhook: te avisan', 'API es gratis', 'Webhook es mas lento'], correct: 1 },
      { id: 3, question: 'Status code de exito?', options: ['404', '500', '200', '301'], correct: 2 },
      { id: 4, question: 'Que es un payload?', options: ['Costo de llamada', 'Datos que se envian en JSON', 'Velocidad', 'Nombre del endpoint'], correct: 1 },
      { id: 5, question: 'Para que sirve Make?', options: ['Solo correos', 'Conectar apps para automatizar', 'Crear paginas', 'Diseñar graficos'], correct: 1 },
      { id: 6, question: 'Que debes evitar SIEMPRE?', options: ['Usar filtros', 'Error handlers', 'Crear loops infinitos', 'Probar datos reales'], correct: 2 },
      { id: 7, question: 'Despues de recibir un email, que paso sigue?', options: ['Borrarlo', 'Enviar contenido a IA para analizar', 'Reenviarlo', 'Archivarlo sin leer'], correct: 1 },
      { id: 8, question: 'Que es un endpoint?', options: ['Fin de conexion', 'URL para enviar/recibir datos', 'Tipo de error', 'Formato de archivo'], correct: 1 },
      { id: 9, question: 'Plataforma ideal para automatizaciones complejas?', options: ['Paint', 'Make', 'Notepad', 'Calculadora'], correct: 1 },
      { id: 10, question: 'Que es un Router en Make?', options: ['Dispositivo de red', 'Componente que dirige segun condiciones', 'Tipo de trigger', 'Error comun'], correct: 1 }
    ]
  },
  3: {
    moduleId: 3, title: 'Quiz: Agentes y Chatbots', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es RAG?', options: ['Base de datos', 'Retrieval Augmented Generation', 'Lenguaje de programacion', 'Formato de archivo'], correct: 1 },
      { id: 2, question: 'Que es un embedding?', options: ['Tipo de imagen', 'Representacion numerica del significado', 'Archivo de configuracion', 'Tipo de API'], correct: 1 },
      { id: 3, question: 'Por que son utiles los embeddings?', options: ['Respuestas cortas', 'Buscar por significado, no solo palabras', 'Reducen costo', 'Eliminan base de datos'], correct: 1 },
      { id: 4, question: 'Que es un flujo de conversacion?', options: ['Historial guardado', 'Camino que sigue un chatbot', 'Tipo de base de datos', 'Error de conexion'], correct: 1 },
      { id: 5, question: 'Herramienta ideal para principiantes?', options: ['Codigo desde cero', 'Voiceflow o Custom GPTs', 'Terminal', 'Excel'], correct: 1 },
      { id: 6, question: 'Que es un chunk?', options: ['Trozo de codigo', 'Fragmento de documento para busqueda', 'Tipo de error', 'Nivel de acceso'], correct: 1 },
      { id: 7, question: 'Que debe hacer un bot cuando no sabe?', options: ['Inventar respuesta', 'Decir que no sabe y ofrecer humano', 'Cerrar chat', 'Ignorar pregunta'], correct: 1 },
      { id: 8, question: 'Que es un nodo?', options: ['Servidor', 'Punto de decision o respuesta', 'Tipo de archivo', 'Funcion de IA'], correct: 1 },
      { id: 9, question: 'Tipos de fuente para base de conocimiento?', options: ['Solo PDFs', 'Documentos, FAQs, datos estructurados, conversaciones', 'Solo web', 'Solo imagenes'], correct: 1 },
      { id: 10, question: 'Que es una intencion?', options: ['Proposito del usuario', 'Velocidad de respuesta', 'Tamano del contexto', 'Costo por consulta'], correct: 0 }
    ]
  },
  4: {
    moduleId: 4, title: 'Quiz: Apps No-Code', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es No-Code?', options: ['Python', 'Construir apps sin codigo con interfaces visuales', 'HTML y CSS', 'Eliminar codigo'], correct: 1 },
      { id: 2, question: 'Diferencia Bubble vs Softr?', options: ['No hay', 'Bubble: apps complejas, Softr: interfaces simples', 'Softr es mas caro', 'Bubble no soporta IA'], correct: 1 },
      { id: 3, question: 'Que es Airtable?', options: ['Editor de texto', 'Base de datos visual tipo Excel mejorado', 'Servidor web', 'Lenguaje de programacion'], correct: 1 },
      { id: 4, question: 'Para que sirve Vercel?', options: ['Crear bases de datos', 'Desplegar apps frontend en la nube', 'Escribir codigo', 'Diseñar interfaces'], correct: 1 },
      { id: 5, question: 'Que es RLS en Supabase?', options: ['Tipo de usuario', 'Row Level Security', 'Formato de archivo', 'Error comun'], correct: 1 },
      { id: 6, question: 'Que necesita una PWA para offline?', options: ['Servidor dedicado', 'Service Worker y manifest', 'Conexion constante', 'Archivo PDF'], correct: 1 },
      { id: 7, question: 'Archivo que define metadatos de PWA?', options: ['package.json', 'manifest.json', 'index.html', 'README.md'], correct: 1 },
      { id: 8, question: 'Primer paso para desplegar en Vercel?', options: ['Comprar dominio', 'Conectar repositorio GitHub', 'Instalar Node.js', 'Crear base de datos'], correct: 1 },
      { id: 9, question: 'Que es un plugin en Bubble?', options: ['Tipo de DB', 'Extension que agrega funcionalidad', 'Error del sistema', 'Formato de imagen'], correct: 1 },
      { id: 10, question: 'Protocolo REQUERIDO para PWA?', options: ['HTTP', 'FTP', 'HTTPS', 'SSH'], correct: 2 }
    ]
  },
  5: {
    moduleId: 5, title: 'Quiz: Prompts Avanzados y RAG', passingScore: 70,
    questions: [
      { id: 1, question: 'Que hace RAG exactamente?', options: ['Entrena un modelo', 'Recupera documentos relevantes antes de generar respuesta', 'Crea imagenes', 'Traduce textos'], correct: 1 },
      { id: 2, question: 'Que es el chunking?', options: ['Dividir documentos en fragmentos', 'Crear embeddings', 'Entrenar modelos', 'Configurar APIs'], correct: 0 },
      { id: 3, question: 'Diferencia Few-Shot vs Zero-Shot?', options: ['No hay', 'Few-Shot da ejemplos, Zero-Shot no', 'Zero-Shot es mas lento', 'Few-Shot es mas barato'], correct: 1 },
      { id: 4, question: 'Como se mitigan las alucinaciones?', options: ['Con prompts mas largos', 'RAG + temperature baja + instrucciones explicitas', 'Usando otro modelo', 'Aumentando tokens'], correct: 1 },
      { id: 5, question: 'Que es un vector store?', options: ['Almacen de archivos', 'Base de datos optimizada para buscar por significado', 'Tipo de servidor', 'Formato de imagen'], correct: 1 },
      { id: 6, question: 'Para que sirve Chain-of-Thought?', options: ['Guardar historial', 'Que el modelo razonara paso a paso', 'Crear imagenes', 'Reducir costos'], correct: 1 },
      { id: 7, question: 'Que temperatura usarias para datos precisos?', options: ['1.0', '0.7', '0.1', '1.5'], correct: 2 },
      { id: 8, question: 'Cual es el primer paso de RAG?', options: ['Generar respuesta', 'Ingesta: procesar y indexar documentos', 'Enviar pregunta', 'Crear embeddings'], correct: 1 },
      { id: 9, question: 'Que es similitud coseno?', options: ['Distancia fisica', 'Mide que tan similares son dos vectores', 'Tipo de algoritmo', 'Formato de datos'], correct: 1 },
      { id: 10, question: 'Herramienta No-Code para RAG facil?', options: ['Photoshop', 'NotebookLM de Google', 'Word', 'PowerPoint'], correct: 1 }
    ]
  },
  6: {
    moduleId: 6, title: 'Quiz: Automatizaciones Complejas', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un iterator en Make?', options: ['Recorre una lista de elementos', 'Crea un loop infinito', 'Borra datos', 'Envia emails'], correct: 0 },
      { id: 2, question: 'Para que sirve el Array Aggregator?', options: ['Eliminar items', 'Agrupar multiples items en un array', 'Crear respuestas', 'Conectar APIs'], correct: 1 },
      { id: 3, question: 'Que hace un Router?', options: ['Divide el flujo segun condiciones', 'Conecta internet', 'Guarda archivos', 'Envia emails'], correct: 0 },
      { id: 4, question: 'Que hace "Resume" en error handling?', options: ['Detiene todo', 'Ignora error y continua', 'Revierte cambios', 'Envia alerta'], correct: 1 },
      { id: 5, question: 'Por que usar Airtable como backend?', options: ['Es gratis siempre', 'API automatica + relaciones + integraciones', 'Es mas rapido', 'No necesita internet'], correct: 1 },
      { id: 6, question: 'Que es un Linked Record en Airtable?', options: ['Conexion fisica', 'Conectar registros entre tablas', 'Tipo de campo', 'Erro de conexion'], correct: 1 },
      { id: 7, question: 'Flujo tipico de procesamiento de leads?', options: ['Enviar email directo', 'Recibir → Iterar → Buscar → Clasificar → Guardar', 'Llamar por telefono', 'Esperar que contacten'], correct: 1 },
      { id: 8, question: 'Que es un placeholder?', options: ['Texto temporal para datos faltantes', 'Tipo de error', 'Formato de archivo', 'Variable de entorno'], correct: 0 },
      { id: 9, question: 'Para que sirve el Commit en error handling?', options: ['Borrar datos', 'Guardar estado y continuar despues', 'Enviar email', 'Cerrar sesion'], correct: 1 },
      { id: 10, question: 'Que es un Rollup en Airtable?', options: ['Agregar datos de tablas relacionadas', 'Crear tablas nuevas', 'Eliminar registros', 'Conectar APIs'], correct: 0 }
    ]
  },
  7: {
    moduleId: 7, title: 'Quiz: Chatbots Multicanal', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es memoria contextual?', options: ['RAM del servidor', 'Capacidad del bot de recordar al usuario', 'Almacenamiento de archivos', 'Tipo de base de datos'], correct: 1 },
      { id: 2, question: 'Diferencia memoria de sesion vs persistente?', options: ['No hay', 'Sesion: temporal; Persistente: entre sesiones', 'Sesion es mas rapida', 'Persistente es gratis'], correct: 1 },
      { id: 3, question: 'Como funciona el multicanal?', options: ['Un bot por plataforma', 'Mismo conocimiento, multiples puntos de contacto', 'Multiples bots separados', 'Solo WhatsApp'], correct: 1 },
      { id: 4, question: 'Para que sirve Google Calendar API?', options: ['Enviar emails', 'Crear y gestionar eventos/citas', 'Crear paginas web', 'Analizar datos'], correct: 1 },
      { id: 5, question: 'Que variables guarda un bot de reservas?', options: ['Solo nombre', 'Nombre, fecha, hora, servicio', 'Direccion IP', 'Codigo postal'], correct: 1 },
      { id: 6, question: 'Herramienta con memoria de sesion?', options: ['Excel', 'Botpress con variables', 'Notepad', 'Calculadora'], correct: 1 },
      { id: 7, question: 'Flujo de una reserva?', options: ['Verificar calendario → Interpretar → Crear evento → Confirmar', 'Enviar email → Esperar → Llamar', 'Crear pagina → Publicar → Compartir', 'Ninguna de las anteriores'], correct: 0 },
      { id: 8, question: 'Que es Telegram Bot API?', options: ['Servicio de email', 'API para crear bots en Telegram', 'Red social', 'Plataforma de pagos'], correct: 1 },
      { id: 9, question: 'Recordatorios automaticos se configuran en?', options: ['El chat del usuario', 'El calendario/evento', 'La base de datos', 'El servidor de correo'], correct: 1 },
      { id: 10, question: 'Cuantos puntos de contacto recomendados?', options: ['Solo 1', '2-3 maximo', 'Todos los posibles', 'Ilimitados'], correct: 1 }
    ]
  },
  8: {
    moduleId: 8, title: 'Quiz: Apps Web Escalables', passingScore: 70,
    questions: [
      { id: 1, question: 'Cual es el metodo de auth mas seguro?', options: ['Solo password', 'OAuth + MFA', 'Sin autenticacion', 'Cookie basica'], correct: 1 },
      { id: 2, question: 'Para que sirve un webhook de Stripe?', options: ['Enviar emails', 'Confirmar pagos recibidos', 'Crear productos', 'Diseñar interfaces'], correct: 1 },
      { id: 3, question: 'Donde NUNCA guardar API keys?', options: ['Backend', 'Variables de entorno del servidor', 'En el codigo frontend', 'En Supabase'], correct: 2 },
      { id: 4, question: 'Que es SaaS?', options: ['Software como Servicio', 'Sistema de Archivos', 'Servicio de Apoyo', 'Solucion Avanzada'], correct: 0 },
      { id: 5, question: 'Flujo de usuario en SaaS freemium?', options: ['Pago directo', 'Registro → Plan gratis → Click en upgrade → Checkout → Desbloqueo', 'Invitacion exclusiva', 'Descarga de app'], correct: 1 },
      { id: 6, question: 'Patron seguro para llamar APIs de IA?', options: ['API key en frontend', 'Frontend → Backend proxy → API de IA', 'Directamente al servidor de OpenAI', 'Sin proteccion'], correct: 1 },
      { id: 7, question: 'Que es Magic Link?', options: ['Link de descarga', 'Login sin contrasena por email', 'Tipo de enlace', 'Formato de URL'], correct: 1 },
      { id: 8, question: 'Cual es la pasarela mas completa para SaaS?', options: ['PayPal basico', 'Stripe', 'Transferencia bancaria', 'Efectivo'], correct: 1 },
      { id: 9, question: 'Que es rate limiting?', options: ['Limite de velocidad del internet', 'Limitar requests por usuario/tiempo', 'Tipo de conexion', 'Formato de datos'], correct: 1 },
      { id: 10, question: 'Para que sirve el cache de respuestas?', options: ['Borrar datos', 'Evitar llamadas repetidas a la API y reducir costos', 'Crear backups', 'Enviar newsletters'], correct: 1 }
    ]
  },
  9: {
    moduleId: 9, title: 'Quiz: Agentes Autonomos', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un sistema multi-agente?', options: ['Un solo agente potente', 'Multiples agentes con roles especializados que colaboran', 'Multiples servidores', 'Un tipo de base de datos'], correct: 1 },
      { id: 2, question: 'Patron de comunicacion secuencial?', options: ['Paralelo', 'Pipeline: A → B → C', 'Debate', 'Jerarquico'], correct: 1 },
      { id: 3, question: 'Cual es el rol del Agente Orquestador?', options: ['Ejecutar todo', 'Coordinar y delegar tareas a otros agentes', 'Solo guardar datos', 'Enviar emails'], correct: 1 },
      { id: 4, question: 'Que es un bucle de retroalimentacion?', options: ['Error infinito', 'El agente re-intenta hasta lograrlo o escalar a humano', 'Reiniciar el sistema', 'Borrar datos'], correct: 1 },
      { id: 5, question: 'Herramienta para crear agentes visuales?', options: ['Photoshop', 'Relevance AI', 'Word', 'PowerPoint'], correct: 1 },
      { id: 6, question: 'Que hace un Agente Auditor?', options: ['Escribe contenido', 'Revisa calidad, ortografia y tono del output', 'Busca datos en internet', 'Configura el servidor'], correct: 1 },
      { id: 7, question: 'Maximo recomendado de iteraciones?', options: ['1', '3', '10', 'Ilimitadas'], correct: 1 },
      { id: 8, question: 'Que monitorean los agentes?', options: ['Solo internet', 'Costo, tiempo, tasa de exito, calidad', 'Solo correos', 'Nada'], correct: 1 },
      { id: 9, question: 'Ejemplo practico de multi-agente?', options: ['Un solo chatbot', 'Agencia de marketing: investigador + copywriter + estratega + auditor', 'Un formulario web', 'Un email automatizado'], correct: 1 },
      { id: 10, question: 'Patron donde agentes discuten?', options: ['Secuencial', 'Paralelo', 'Debate', 'Jerarquico'], correct: 2 }
    ]
  },
  10: {
    moduleId: 10, title: 'Quiz: Fine-Tuning', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es Fine-Tuning?', options: ['Configurar un servidor', 'Entrenar un modelo pre-existente con datos especificos', 'Crear una base de datos', 'Disenar una interfaz'], correct: 1 },
      { id: 2, question: 'Cuantos ejemplos minimos para fine-tuning?', options: ['1-5', '10-50', '1000', 'Un millon'], correct: 1 },
      { id: 3, question: 'Cuando usar RAG vs Fine-Tuning?', options: ['Siempre RAG', 'RAG: datos actualizados; Fine-Tuning: estilo/tono', 'Nunca fine-tuning', 'Siempre fine-tuning'], correct: 1 },
      { id: 4, question: 'Que es Llama 3?', options: ['Modelo comercial', 'Modelo open source de Meta', 'Un servicio de cloud', 'Un lenguaje de programacion'], correct: 1 },
      { id: 5, question: 'Que son los tokens?', options: ['Monedas digitales', 'Unidades de texto que miden input/output', 'Tipo de archivo', 'Nivel de acceso'], correct: 1 },
      { id: 6, question: 'Estrategia para reducir costos de API?', options: ['Usar siempre GPT-4', 'Modelos baratos para tareas simples, GPT-4 para criticas', 'No usar IA', 'Pagar mas'], correct: 1 },
      { id: 7, question: 'Que es Hugging Face Spaces?', options: ['Red social', 'Plataforma para desplegar modelos sin servidor', 'Editor de codigo', 'Base de datos'], correct: 1 },
      { id: 8, question: 'Ventaja de modelos open source?', options: ['Siempre mejores', 'Costo de infraestructura propio, control total', 'Sin internet', 'Mas rapidos'], correct: 1 },
      { id: 9, question: 'Que limita la calidad del fine-tuning?', options: ['El modelo base', 'Calidad y cantidad de datos de entrenamiento', 'La velocidad del internet', 'El navegador'], correct: 1 },
      { id: 10, question: 'Formato de datos para fine-tuning?', options: ['CSV simple', 'Prompt → Respuesta esperada en pares', 'Solo texto plano', 'Imagenes'], correct: 1 }
    ]
  },
  11: {
    moduleId: 11, title: 'Quiz: Bases de Datos Vectoriales', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es un vector en IA?', options: ['Flecha grafica', 'Lista de numeros que representa significado', 'Tipo de imagen', 'Archivo de texto'], correct: 1 },
      { id: 2, question: 'Que mide la similitud coseno?', options: ['Distancia fisica', 'Que tan similares son dos vectores', 'Velocidad de internet', 'Tamano del archivo'], correct: 1 },
      { id: 3, question: 'Vector store optimizado para?', options: ['Guardar imagenes', 'Buscar vectores rapidamente por significado', 'Enviar emails', 'Crear paginas web'], correct: 1 },
      { id: 4, question: 'Ejemplo de base vectorial managed?', options: ['MySQL', 'Pinecone', 'SQLite', 'Excel'], correct: 1 },
      { id: 5, question: 'Que es chunking semantico?', options: ['Dividir por tamano fijo', 'Dividir documentos por temas/parrafos logicos', 'Borrar contenido', 'Traducir textos'], correct: 1 },
      { id: 6, question: 'Herramienta para extraer texto de PDFs?', options: ['Paint', 'Unstructured.io', 'Notepad', 'Calculadora'], correct: 1 },
      { id: 7, question: 'Pipeline de indexacion correcto?', options: ['Embedding → Chunking → Almacen', 'Documento → Text extraction → Chunking → Embedding → Store', 'Guardar → Buscar → Responder', 'Crear → Borrar → Recrear'], correct: 1 },
      { id: 8, question: 'Ventaja de buscador semantico vs tradicional?', options: ['Mas barato', 'Busca por significado, no solo palabras exactas', 'Sin internet', 'Mas rapido siempre'], correct: 1 },
      { id: 9, question: 'Caso de uso de buscador semantico?', options: ['Jugar online', 'Buscar politicas empresariales en miles de documentos', 'Ver videos', 'EnviarSMS'], correct: 1 },
      { id: 10, question: 'Que es Whisper?', options: ['Tipo de chatbot', 'Modelo de OpenAI para audio a texto', 'Buscador web', 'Red social'], correct: 1 }
    ]
  },
  12: {
    moduleId: 12, title: 'Quiz: Seguridad y Gobernanza', passingScore: 70,
    questions: [
      { id: 1, question: 'Que es prompt injection?', options: ['Inyectar datos', 'Manipular el prompt para romper reglas del sistema', 'Tipo de virus', 'Formato de archivo'], correct: 1 },
      { id: 2, question: 'Cual es la mejor proteccion contra injection?', options: ['No usar IA', 'Separar system prompt del input + validar filtros', 'Contraseñas largas', 'Antivirus'], correct: 1 },
      { id: 3, question: 'Que es GDPR?', options: ['Tipo de IA', 'Regulacion de proteccion de datos de Europa', 'Un lenguaje', 'Un framework'], correct: 1 },
      { id: 4, question: 'Principio de minimizacion de datos?', options: ['Recoger todos los datos', 'Solo recoger datos necesarios', 'Borrar datos siempre', 'Compartir datos'], correct: 1 },
      { id: 5, question: 'Para que sirve el cache en IA?', options: ['Borrar datos', 'Evitar llamadas repetidas y reducir costos', 'Crear backups', 'Enviar spam'], correct: 1 },
      { id: 6, question: 'Que es streaming de respuestas?', options: ['Descargar archivos', 'Mostrar respuesta palabra por palabra mientras se genera', 'Enviar emails', 'Ver videos'], correct: 1 },
      { id: 7, question: 'Tasa de cache hit objetivo?', options: ['1%', '30%+', '100%', '0%'], correct: 1 },
      { id: 8, question: 'Que es jailbreaking en IA?', options: ['Romper un celular', 'Evitar restricciones de seguridad del modelo', 'Instalar software', 'Configurar un servidor'], correct: 1 },
      { id: 9, question: 'Que monitorean LangSmith/Vellum?', options: ['Solo internet', 'Tokens, costos, latencia, errores', 'Correos electronicos', 'Redes sociales'], correct: 1 },
      { id: 10, question: 'Objetivo de reduccion de latencia?', options: ['Mas datos', 'Respuesta en menos de 2 segundos', 'Mas costos', 'Mas usuarios'], correct: 1 }
    ]
  }
}

export function getQuiz(moduleId) {
  return quizzes[parseInt(moduleId)] || null
}

export function calculateScore(quiz, answers) {
  let correct = 0
  quiz.questions.forEach((q, idx) => {
    if (answers[idx] === q.correct) correct++
  })
  return {
    score: Math.round((correct / quiz.questions.length) * 100),
    correct,
    total: quiz.questions.length,
    passed: Math.round((correct / quiz.questions.length) * 100) >= quiz.passingScore
  }
}
