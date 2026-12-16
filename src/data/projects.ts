import type { ImageMetadata } from 'astro';
import sara from '../assets/projects/sara-contigo.webp';
import saraMobile from '../assets/projects/sara-contigo-mobile.webp';
import inHouse from '../assets/projects/psicologia-in-house.webp';
import inHouseMobile from '../assets/projects/psicologia-in-house-mobile.webp';
import sentio from '../assets/projects/sentio-psicoterapia.webp';
import sentioMobile from '../assets/projects/sentio-psicoterapia-mobile.webp';
import deisy from '../assets/projects/deisy-alvarez.webp';
import deisyMobile from '../assets/projects/deisy-alvarez-mobile.webp';
import blazing from '../assets/projects/blazing-soft-b2b.webp';
import blazingMobile from '../assets/projects/blazing-soft-b2b-mobile.webp';

export interface Project {
  slug: string;
  name: string;
  domain: string;
  url: string;
  description: string;
  stack: string[];
  image: ImageMetadata | null;
  mobile: ImageMetadata | null;
  alt: string;
  details: string[];
  available: boolean;
}

// Las capturas corresponden a las portadas públicas, sin datos de formularios.
export const projects: Project[] = [
  {
    slug: 'psicologia-in-house',
    name: 'Psicología In House',
    domain: 'psicologiainhouse.com.co',
    url: 'https://psicologiainhouse.com.co/',
    description:
      'Web para un equipo de psicología clínica que ofrece consultas presenciales, virtuales y a domicilio.',
    stack: ['Astro', 'JavaScript', 'CSS'],
    image: inHouse,
    mobile: inHouseMobile,
    alt: 'Página de Psicología In House con una escena de consulta y tres características del servicio en azul.',
    details: [
      'El catálogo separa la atención infantil, de adolescentes y de adultos de las terapias de pareja y familia. Cada opción lleva al mismo formulario para solicitar una cita.',
      'El formulario permite solicitar una cita por WhatsApp. En pantallas pequeñas, un menú desplegable deja espacio para la presentación y el acceso a la agenda. Las secciones del equipo y las preguntas frecuentes ayudan a elegir una terapia.',
    ],
    available: true,
  },
  {
    slug: 'sara-contigo',
    name: 'Sara Contigo',
    domain: 'saracontigo.com',
    url: 'https://saracontigo.com/',
    description:
      'Sitio personal de la psicóloga Sara Zapata para conocer su forma de trabajo y solicitar una cita.',
    stack: ['Astro', 'JavaScript', 'CSS'],
    image: sara,
    mobile: saraMobile,
    alt: 'Portada de Sara Contigo con el retrato de Sara y el botón rosa para agendar una cita.',
    details: [
      'La página presenta a Sara junto a una invitación a agendar. Más abajo, cada servicio tiene su propio acceso al formulario de contacto. Así, quien ya sabe qué necesita puede ir directo a la solicitud.',
      'Para quienes aún tienen dudas, la sección de preguntas frecuentes explica cómo es una sesión y cuánto dura. En el móvil, el botón de reserva ocupa todo el ancho y aparece antes del retrato.',
    ],
    available: true,
  },
  {
    slug: 'sentio-psicoterapia',
    name: 'Sentio Psicoterapia',
    domain: 'sentiopsicoterapia.com',
    url: 'https://sentiopsicoterapia.com/',
    description:
      'Web de psicoterapia para adolescentes y adultos con perfiles de las psicólogas, servicios y acceso a la agenda.',
    stack: ['Astro', 'JavaScript', 'CSS'],
    image: sentio,
    mobile: sentioMobile,
    alt: 'Portada de Sentio con tipografía verde y una fotografía de la consulta dentro de un arco.',
    details: [
      'La portada propone dos recorridos. Quien ya decidió iniciar un proceso puede agendar una sesión. Quien quiere conocer al equipo primero puede consultar el perfil de cada psicóloga y su enfoque de trabajo.',
      'La página distingue la psicoterapia individual de la supervisión clínica para profesionales y los talleres. En móvil, las dos acciones principales se apilan antes de la fotografía para mantenerlas a la vista.',
    ],
    available: true,
  },
  {
    slug: 'deisy-alvarez',
    name: 'Deisy Álvarez',
    domain: 'deisyalvarez.com',
    url: 'https://deisyalvarez.com/',
    description:
      'Página de formación en negocios digitales, inteligencia artificial y creación de contenido para emprendedores.',
    stack: ['Astro', 'JavaScript', 'CSS'],
    image: deisy,
    mobile: deisyMobile,
    alt: 'Portada de Deisy Álvarez con su retrato y enlaces a las opciones de formación digital.',
    details: [
      'La oferta se organiza alrededor de lo que cada visitante quiere aprender. Desde una misma sección puede elegir entre emprender, explorar la inteligencia artificial o crear contenido para su negocio.',
      'Integré enlaces a Hotmart para acceder a los productos digitales. En móvil, los enlaces a la oferta y a la universidad en línea se leen antes de la imagen principal.',
    ],
    available: true,
  },
  {
    slug: 'blazing-soft-b2b',
    name: 'Blazing Soft B2B',
    domain: 'b2b.blazingsoft.co',
    url: 'https://b2b.blazingsoft.co/',
    description:
      'Portal empresarial de Blazing Soft para explorar sus servicios de gamificación, asistentes virtuales y realidades extendidas.',
    stack: ['Astro', 'JavaScript', 'CSS', 'Splide'],
    image: blazing,
    mobile: blazingMobile,
    alt: 'Portada de Blazing Soft dividida en cuatro paneles fotográficos que enlazan a los servicios empresariales.',
    details: [
      'En la portada, cuatro paneles dan acceso a las líneas de servicio. La gamificación, los asistentes virtuales y las realidades extendidas comparten espacio con el desarrollo de soluciones a medida.',
      'La composición cambia con la pantalla. En escritorio, las imágenes se distribuyen en franjas diagonales de lado a lado. En móvil, cada servicio ocupa una fila completa y conserva su título sobre la fotografía.',
    ],
    available: true,
  },
];

export const gallery = [...projects].sort((a, b) => Number(b.available) - Number(a.available));
