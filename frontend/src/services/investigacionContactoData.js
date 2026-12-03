import { Cpu, Library, Users } from 'lucide-react'

export const contactoHeroData = {
  title: ['Líneas de', 'Comunicación'],
  subtitle: 'Unidad centralizada del Instituto de Estadística Teórica y Aplicada. Conectamos la academia con el sector público y privado mediante soluciones basadas en datos.',
  phoneTitle: 'Central Telefónica',
  phones: '2612824 – 2612844',
  email: 'ieta@umsa.bo',
  hours: '09:00 - 17:00',
  sedeText: 'Sede Sur: Cota Cota'
}

export const contactoUbicacionData = {
  title: '¿Cómo Llegar al IETA?',
  image: '/images/investigacion/ieta_location.jpg',
  mapEmbedUrl: 'https://www.google.com/maps?q=-16.5399342,-68.0678758+(Instituto+de+Estad%C3%ADstica+Te%C3%B3rica+y+Aplicada+IETA)&z=18&output=embed',
  mapLink: 'https://maps.app.goo.gl/8r1yMbyj8KJhYw586',
  description: 'Calle 27 de Cota Cota. Edificio de la Facultad de Ciencias Puras y Naturales, Bloque de Laboratorios.',
  reference: 'El instituto no se encuentra en el Monoblock Central. Estamos en el bloque académico de investigación científica, rodeados de los laboratorios de Física y Química.'
}

export const contactoInfraestructuraData = {
  title: 'Capacidades Técnicas',
  subtitle: 'Infraestructura diseñada para soportar procesamiento analítico de alta demanda y consulta bibliográfica científica.',
  facilities: [
    { title: 'Labs. Big Data', icon: Cpu, desc: 'Equipos de alto rendimiento optimizados para procesamiento paralelo y simulación de modelos complejos.' },
    { title: 'Biblioteca Especializada', icon: Library, desc: 'Acervo técnico con censos históricos, libros clásicos de estadística y journals internacionales.' },
    { title: 'Salas de Consultoría', icon: Users, desc: 'Espacios modernos para la defensa de tesis, memorias de pasantía y reuniones ejecutivas.' }
  ]
}

export const contactoFormTypes = [
  'Institución Pública', 
  'Empresa Privada', 
  'Investigador Externo', 
  'Estudiante UMSA'
]

export const contactoScientificLinks = [
  { name: 'Revista Varianza', type: 'IETA - UMSA', url: '#' },
  { name: 'JASA (Journal of ASA)', type: 'Internacional', url: 'https://amstat.tandfonline.com/toc/uasa20/current' },
  { name: 'Revista Colombiana de Estadística', type: 'Regional', url: '#' },
  { name: 'Investigación Operacional', type: 'Científica', url: '#' },
  { name: 'Portal SciELO', type: 'Indexador', url: 'https://scielo.org/' },
  { name: 'Latindex', type: 'Indexador', url: 'https://www.latindex.org/' }
]
