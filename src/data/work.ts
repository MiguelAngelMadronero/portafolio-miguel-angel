export interface CaseStudy {
  slug: string;
  number: string;
  category: string;
  name: string;
  title: string;
  summary: string;
  metric: string;
  unit: string;
  visual: 'import' | 'calendar' | 'progress' | 'quality' | 'interface';
  diagramAlt: string;
  stack: string[];
  context: string;
  challenge: string;
  contribution: string;
  solution: string;
  architecture: string;
  impact: string;
}

export const work: CaseStudy[] = [
  {
    slug: 'importacion-masiva',
    number: '01',
    category: 'Automatización · Datos',
    name: 'Importación masiva desde Excel',
    title: 'Mil usuarios. Un solo archivo.',
    summary:
      'Un importador en Python y Django que revisa los datos de hasta 1.000 usuarios antes de guardarlos en PostgreSQL.',
    metric: '1.000',
    unit: 'usuarios por archivo',
    visual: 'import',
    diagramAlt:
      'Una marca de verificación sobre una hoja de cálculo representa la validación del archivo completo.',
    stack: ['Python', 'Django', 'OpenPyXL', 'PostgreSQL'],
    context:
      'El equipo de administración necesitaba dar de alta a grupos grandes de usuarios. Los registros individuales se podían reunir en una sola hoja de Excel.',
    challenge:
      'Una carga masiva también puede multiplicar los errores. Quien preparaba el archivo necesitaba saber qué corregir antes de que los datos llegaran a la base de datos.',
    contribution:
      'Desarrollé el importador y el reporte de errores. Incorporé una condición para autorizar la carga solo cuando todos los registros pasaran las validaciones.',
    solution:
      'Usé OpenPyXL para leer la hoja de cálculo y Django para comprobar los datos. Si el proceso detecta errores, devuelve el reporte y detiene la importación. El administrador puede corregir el archivo y volver a enviarlo.',
    architecture:
      'Separé la lectura y la validación de la escritura en PostgreSQL. La decisión de guardar se toma para el archivo completo, incluso cuando solo hay un registro inválido.',
    impact:
      'El equipo puede registrar hasta 1.000 usuarios con un solo archivo y corregir los errores antes de guardar el lote.',
  },
  {
    slug: 'agendamiento-academico',
    number: '02',
    category: 'Backend · Arquitectura',
    name: 'Arquitectura y agendamiento académico',
    title: 'Agendar no debería ser complicado.',
    summary:
      'Cómo adapté el modelo de salones y niveles de una plataforma educativa en producción sin perder compatibilidad con los registros existentes.',
    metric: 'FK → M:N',
    unit: 'evolución del modelo de datos',
    visual: 'calendar',
    diagramAlt:
      'Un calendario con una fecha seleccionada y un reloj representan la disponibilidad de clases y las reservas.',
    stack: ['Django', 'Django REST Framework', 'PostgreSQL', 'JavaScript'],
    context:
      'La plataforma de gestión del aprendizaje (LMS) ya gestionaba clases y reservas. Para mostrar horarios disponibles, el sistema debía tener en cuenta la relación entre los salones y los niveles académicos.',
    challenge:
      'El modelo anterior usaba una clave foránea que limitaba las combinaciones posibles. Cambiar esa relación afectaba tanto a las búsquedas como a las reservas que ya estaban registradas.',
    contribution:
      'Refactoricé la relación entre salones y niveles, adapté los filtros de agendamiento y desarrollé las APIs para buscar clases, cancelar reservas y consultar el historial y las próximas clases.',
    solution:
      'Actualicé las consultas de disponibilidad para contemplar las nuevas asociaciones. Incorporé las restricciones y validaciones de reserva, además de la paginación de los resultados.',
    architecture:
      'Sustituí la clave foránea (ForeignKey) por una relación de muchos a muchos (ManyToManyField) en Django. Así, un salón puede asociarse con varios niveles y un mismo nivel puede tener varios salones.',
    impact:
      'Las búsquedas y las reservas admiten las nuevas combinaciones de salones y niveles. Los registros que se crearon con la relación anterior siguen siendo compatibles.',
  },
  {
    slug: 'seguimiento-academico',
    number: '03',
    category: 'Producto · Automatización',
    name: 'Seguimiento académico y automatización',
    title: 'El progreso, siempre visible.',
    summary:
      'Reglas de asistencia y avance de curso en Django, con reportes de progreso que Celery procesa y envía por correo.',
    metric: '4',
    unit: 'habilidades evaluadas',
    visual: 'progress',
    diagramAlt:
      'Cuatro columnas y una flecha ascendente ilustran el seguimiento de las cuatro habilidades del curso.',
    stack: ['Python', 'Django', 'Celery', 'APIs REST', 'AJAX'],
    context:
      'Estudiantes, docentes y administradores necesitaban consultar el avance del curso. La asistencia, las unidades completadas y la evaluación de habilidades aportaban información distinta sobre ese recorrido.',
    challenge:
      'Había que determinar cuándo avanzaba cada estudiante y comunicar su progreso periódicamente. Al mismo tiempo, el calendario y las próximas clases debían reflejar los cambios sin recargar toda la vista.',
    contribution:
      'Implementé las reglas de asistencia, avance de curso y finalización de unidades. También incorporé la evaluación de expresión escrita, comprensión lectora, expresión oral y comprensión auditiva.',
    solution:
      'Usé Celery para procesar los datos y enviar los reportes por correo. En la interfaz, las solicitudes AJAX permiten actualizar el calendario y las próximas clases de forma independiente.',
    architecture:
      'Separé el procesamiento recurrente de las solicitudes que atiende Django. Las tareas de Celery trabajan en segundo plano y la interfaz puede solicitar solo la información que necesita actualizar.',
    impact:
      'La plataforma registra el avance en cuatro habilidades. Los reportes se envían automáticamente y el calendario se actualiza sin una recarga completa de la página.',
  },
  {
    slug: 'reportes-y-calidad',
    number: '04',
    category: 'Ingeniería · Calidad',
    name: 'Reportes y pruebas automatizadas',
    title: 'Datos útiles. Software confiable.',
    summary:
      'Consultas con Django ORM, exportaciones a Excel y pruebas de regresión para proteger los flujos críticos de la aplicación.',
    metric: 'QA',
    unit: 'reglas y casos límite',
    visual: 'quality',
    diagramAlt:
      'Una lupa amplía las verificaciones de un reporte para ilustrar las pruebas de los datos y las reglas de negocio.',
    stack: ['Django ORM', 'OpenPyXL', 'TestCase', 'APITestCase', 'unittest.mock', 'coverage'],
    context:
      'El equipo administrativo trabajaba con grandes volúmenes de información. Necesitaba consultar conjuntos concretos de registros en la aplicación y llevar esos datos a Excel.',
    challenge:
      'Cada cambio en una consulta o en una regla de negocio podía alterar un flujo que ya se usaba en producción. Había que comprobar también las respuestas ante errores y la compatibilidad con el comportamiento anterior.',
    contribution:
      'Construí reportes con filtros avanzados y tablas interactivas. Desarrollé la exportación a Excel y amplié las pruebas automatizadas de modelos, reglas de negocio y endpoints.',
    solution:
      'Usé QuerySets del ORM de Django para aplicar los filtros y OpenPyXL para generar los archivos. Añadí pruebas de regresión que contemplan errores, casos límite y comportamientos heredados.',
    architecture:
      'Organicé las comprobaciones por nivel. Con TestCase verifiqué el comportamiento de los modelos y sus reglas. Con APITestCase comprobé las respuestas de la API ante distintas solicitudes.',
    impact:
      'El equipo puede consultar y exportar los datos filtrados. Las pruebas permiten volver a comprobar los flujos críticos cuando cambia la aplicación.',
  },
  {
    slug: 'interfaces-react',
    number: '05',
    category: 'Frontend · Integración',
    name: 'Interfaces con React y TypeScript',
    title: 'Interfaces que conectan con el negocio.',
    summary:
      'Formularios, búsquedas y tablas conectadas a APIs REST para plataformas educativas y de gestión de cobranzas.',
    metric: 'API',
    unit: 'interfaces conectadas',
    visual: 'interface',
    diagramAlt:
      'Dos vistas de una aplicación y un cursor ilustran la relación entre el perfil de usuario y las acciones disponibles.',
    stack: ['React', 'TypeScript', 'APIs REST', 'JavaScript'],
    context:
      'Trabajé en aplicaciones de educación y gestión de cobranzas. En ambas, las personas consultaban datos de los servicios REST y realizaban distintas tareas según su perfil.',
    challenge:
      'Una misma pantalla podía ofrecer acciones distintas a cada usuario. La interfaz debía reflejar sus permisos, facilitar la búsqueda de registros y funcionar en pantallas de distintos tamaños.',
    contribution:
      'Desarrollé formularios dinámicos, tablas, filtros, búsquedas y paginación con React y TypeScript. Integré esas vistas con las APIs y adapté su distribución a diferentes dispositivos.',
    solution:
      'Conecté las consultas de las tablas y los formularios con los servicios REST. Apliqué las reglas de cada perfil para determinar qué secciones mostrar y qué acciones habilitar.',
    architecture:
      'Distinguí entre la visibilidad de una sección y la disponibilidad de una acción. Esa separación permite mostrar la información que corresponde al perfil y habilitar únicamente los controles que puede utilizar.',
    impact:
      'Cada perfil puede consultar, filtrar y recorrer los datos de la API desde una interfaz que presenta las acciones correspondientes a sus permisos.',
  },
];

export const skills = [
  [
    'Backend & datos',
    'Python',
    'Django',
    'Django REST Framework',
    'PostgreSQL',
    'SQL',
    'Django ORM',
    'Celery',
    'OpenPyXL',
  ],
  [
    'Frontend',
    'React',
    'TypeScript',
    'JavaScript',
    'Astro',
    'HTML5',
    'CSS3',
    'Bootstrap 5',
    'jQuery',
    'AJAX',
  ],
  ['Calidad & herramientas', 'TestCase', 'APITestCase', 'unittest.mock', 'coverage', 'Git', 'Docker'],
];
