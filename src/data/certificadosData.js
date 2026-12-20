// Certificados que se muestran en la sección "Certificados" (del más reciente al más antiguo)
//
// Campos:
//   titulo       -> nombre del certificado o curso
//   emisor       -> institución o plataforma que lo otorga
//   detalle      -> (opcional) instructor, calificación u otro dato breve
//   fecha        -> texto libre (ej. "Marzo 2025")
//   duracion     -> (opcional) horas del curso
//   imagen       -> (opcional) captura del certificado en /public/certificados/
//   icono        -> (opcional) icono de Font Awesome cuando no hay imagen
//   url          -> (opcional) enlace para verificar la credencial
//   credencialId -> (opcional) folio o ID de la credencial
//   habilidades  -> etiquetas de lo aprendido

export default [
  {
    titulo: 'Vibe Coding: De forma responsable',
    emisor: 'DevTalles',
    detalle: 'Fernando Herrera',
    fecha: 'Octubre 2026',
    imagen: '/certificados/devtalles-vibe-coding.jpg',
    url: '/certificados/devtalles-vibe-coding.pdf',
    credencialId: 'rtwcsjde4z',
    habilidades: ['Vibe Coding', 'IA aplicada al desarrollo', 'Buenas prácticas'],
  },
  {
    titulo: 'n8n + MCP: Automatización y agentes de IA inteligentes',
    emisor: 'Udemy',
    detalle: 'Fernando Herrera · DevTalles',
    fecha: 'Julio 2026',
    duracion: '18 horas',
    imagen: '/certificados/udemy-n8n-mcp.jpg',
    url: 'https://ude.my/UC-492ad02c-7190-4ac4-9d0b-5887feca0b55',
    credencialId: 'UC-492ad02c-7190-4ac4-9d0b-5887feca0b55',
    habilidades: ['n8n', 'MCP', 'Agentes de IA', 'Automatización'],
  },
  {
    titulo: 'Laravel 12: de cero a experto',
    emisor: 'Udemy',
    detalle: 'Victor Arana Flores',
    fecha: 'Mayo 2026',
    duracion: '22.5 horas',
    imagen: '/certificados/udemy-laravel-12.jpg',
    url: 'https://ude.my/UC-710021fb-e53e-4b3b-a887-c22479fb9a9c',
    credencialId: 'UC-710021fb-e53e-4b3b-a887-c22479fb9a9c',
    habilidades: ['Laravel', 'PHP', 'Backend'],
  },
]
