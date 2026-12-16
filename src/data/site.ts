export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const path = (route = '') => `${base}/${route ? route + '/' : ''}`;

export const author = {
  name: 'Miguel Ángel Madroñero',
  email: 'mams2208@outlook.com',
  linkedin: 'https://www.linkedin.com/in/miguel-%C3%A1ngel-madro%C3%B1ero-sequeira-front-end/',
  github: 'https://github.com/MiguelAngelMadronero',
};

export const menu = [
  ['', 'Inicio'],
  ['sobre-mi', 'Sobre mí'],
  ['experiencia', 'Experiencia'],
  ['trabajo', 'Trabajo'],
  ['proyectos', 'Proyectos'],
] as const;
