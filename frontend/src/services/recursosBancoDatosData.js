import { httpClient } from '../api/httpClient';
import { seccionPaginaApi } from './seccionPaginaService';
import { resolveMediaUrl } from './carouselUtils';

export const bancoDatosData = {
  hero: {
    eyebrow: 'ACCESO ABIERTO (OPEN DATA)',
    title: ['REPOSITORIO Y', 'BANCO DE DATOS'],
    highlight: 'BANCO DE DATOS',
    description:
      'Plataforma centralizada para la descarga de microdatos oficiales de censos y encuestas nacionales para investigación estadística y ciencia de datos.',
    stats: [
      { value: '19+', label: 'PROYECTOS Y CENSOS', icon: 'database' },
      { value: '80+', label: 'MICRODATOS DISPONIBLES', icon: 'library' },
    ],
  },
  datasets: [
    {
      id: 'ds-001',
      titulo: 'Censo Nacional de Población y Vivienda 1976',
      categoria: 'Censos',
      ano: 1976,
      decada: 'Históricos',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '380 MB',
      descripcion:
        'Base de datos histórica oficial del Censo Nacional de Población y Vivienda de 1976. Contiene el consolidado nacional de población y vivienda, y bases de datos desagregadas por personas y viviendas en formato CSV.',
      archivos: [
        { nombre: 'Censo Nacional 1976 - BOLIVIA (Completo)', formato: 'CSV', tamano: '290 MB', url: 'https://drive.google.com/file/d/12gjhJ9_j02UAedZ9xrhKrrLKDY6oVSNT/view?usp=sharing' },
        { nombre: 'Personas - Chuquisaca', formato: 'CSV', tamano: '35 MB', url: 'https://drive.google.com/file/d/1TR7qJLR9vIQWpfVwwCOuv5Q5ZOAD0Sqy/view?usp=sharing' },
        { nombre: 'Personas - Pando', formato: 'CSV', tamano: '10 MB', url: 'https://drive.google.com/file/d/1khiVibP-1BRqvYIs5s9rEvjicW9zgOP5/view?usp=sharing' },
        { nombre: 'Vivienda - Chuquisaca', formato: 'CSV', tamano: '25 MB', url: 'https://drive.google.com/file/d/1Xk0IFjr0xGLr1vVK9dk8ObvFT4sMbuIk/view?usp=sharing' },
        { nombre: 'Vivienda - Pando', formato: 'CSV', tamano: '20 MB', url: 'https://drive.google.com/file/d/1mF54yKRczCveR6BfBOWQzh03X1gKwivn/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-002',
      titulo: 'Censo Nacional de Población y Vivienda 1992',
      categoria: 'Censos',
      ano: 1992,
      decada: 'Históricos',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '532 MB',
      descripcion:
        'Base de datos histórica del Censo de Población y Vivienda de 1992. Incluye el consolidado nacional de población y vivienda, y bases regionales en formato CSV.',
      archivos: [
        { nombre: 'Censo Nacional 1992 - BOLIVIA (Completo)', formato: 'CSV', tamano: '435 MB', url: 'https://drive.google.com/file/d/19U6vxMfh37sP-kTtsEi3d4qj1ZikgVQv/view?usp=sharing' },
        { nombre: 'Personas - Chuquisaca', formato: 'CSV', tamano: '45 MB', url: 'https://drive.google.com/file/d/17ree_T9z9TLJnKDu2uuD1TO-zXgRXmyU/view?usp=sharing' },
        { nombre: 'Personas - Pando', formato: 'CSV', tamano: '12 MB', url: 'https://drive.google.com/file/d/1-XbIgvinV7PlBI2V8xFWCMgmyPDNMGsI/view?usp=sharing' },
        { nombre: 'Vivienda - Chuquisaca', formato: 'CSV', tamano: '30 MB', url: 'https://drive.google.com/file/d/1k7HTy1Zk-LYYlilgGiklnHBY0d8yx5rR/view?usp=sharing' },
        { nombre: 'Vivienda - Pando', formato: 'CSV', tamano: '10 MB', url: 'https://drive.google.com/file/d/1-XbIgvinV7PlBI2V8xFWCMgmyPDNMGsI/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-003',
      titulo: 'Censo Nacional de Población y Vivienda 2001',
      categoria: 'Censos',
      ano: 2001,
      decada: 'Históricos',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '480 MB',
      descripcion:
        'Base de datos histórica con información demográfica y de vivienda relevada a nivel nacional en el Censo 2001 en formato CSV.',
      archivos: [
        { nombre: 'Censo Nacional de Población y Vivienda 2001 - BOLIVIA', formato: 'CSV', tamano: '480 MB', url: 'https://drive.google.com/file/d/1SnbS5OsCy3eB4OjWwDgvazMReni0yEw0/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-004',
      titulo: 'Censo Nacional de Población y Vivienda 2012',
      categoria: 'Censos',
      ano: 2012,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '650 MB',
      descripcion:
        'Base de datos completa con información demográfica, migración, educación, salud y vivienda del Censo Nacional de Población y Vivienda 2012 en formato CSV.',
      archivos: [
        { nombre: 'Censo Nacional de Población y Vivienda 2012 - BOLIVIA', formato: 'CSV', tamano: '650 MB', url: 'https://drive.google.com/file/d/1Ij5JVDHYrlUpKEQjkpNOjE5szTQNdGHA/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-005',
      titulo: 'Censo Nacional Agropecuario 2013',
      categoria: 'Censos',
      ano: 2013,
      decada: '2010s',
      formatos: ['REDATAM (ZIP)'],
      fuente: 'INE',
      tamano: '85 MB',
      descripcion:
        'Base de datos oficial completa del Censo Agropecuario 2013 en formato de base de datos REDATAM comprimida en ZIP.',
      archivos: [
        { nombre: 'Censo Nacional Agropecuario 2013 - BOLIVIA (REDATAM)', formato: 'REDATAM (ZIP)', tamano: '85 MB', url: 'https://drive.google.com/file/d/1Ene0DVVmZtBAyfvfNl6bA9zxaaWcjMZK/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-006',
      titulo: 'INE - Encuesta a Hogares 2011',
      categoria: 'Encuestas de Hogares',
      ano: 2011,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '85 MB',
      descripcion:
        'Microdatos oficiales de la Encuesta a Hogares 2011 en formato CSV (comprimidos en ZIP). Incluye módulos de personas, viviendas, equipamientos y gastos.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '25 MB', url: 'https://drive.google.com/file/d/155GuvpnH_4ffv9QuB0ZbWUDZ_Jr--lhu/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '18 MB', url: 'https://drive.google.com/file/d/1LQDkP0CBvCK_kOthbLq8eT_NFR7y6i6D/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '12 MB', url: 'https://drive.google.com/file/d/11L3xjG8s_sr1zDXHW41sjT3sYZHxGQL0/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '15 MB', url: 'https://drive.google.com/file/d/1ZBGUaBlHevDeEb7GzlcD2ajlkkokFt3U/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '15 MB', url: 'https://drive.google.com/file/d/1Lk7lZcchY-dYYCjqrPo5yV77Yng88WZX/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-007',
      titulo: 'INE - Encuesta a Hogares 2012',
      categoria: 'Encuestas de Hogares',
      ano: 2012,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '90 MB',
      descripcion:
        'Microdatos oficiales de la Encuesta a Hogares 2012 en formato CSV. Contiene información detallada sobre las condiciones socioeconómicas de la población boliviana.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '26 MB', url: 'https://drive.google.com/file/d/154QaEkOeOrjL987pfDzsRtireRr1EKas/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '19 MB', url: 'https://drive.google.com/file/d/1gChpLzxmJ9d6o6a1adfyl89O54PclMIM/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '13 MB', url: 'https://drive.google.com/file/d/1SmV9MyDye98i_MR1SAaRjyiGCdWRKYcN/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '16 MB', url: 'https://drive.google.com/file/d/1wZqC4GqxB6VQCmvaF3zYvqk05h4G9ejp/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '16 MB', url: 'https://drive.google.com/file/d/1Qvq_Xf2YORpHV8v60oeDXWiCk8Fn2K3S/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-008',
      titulo: 'INE - Encuesta a Hogares 2013',
      categoria: 'Encuestas de Hogares',
      ano: 2013,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '92 MB',
      descripcion:
        'Microdatos oficiales de la Encuesta a Hogares 2013 en formato CSV, útiles para la evaluación de políticas de desarrollo e indicadores sociodemográficos nacionales.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '27 MB', url: 'https://drive.google.com/file/d/1HUQWQi38Hv8i-RZGULUrrhwlGq5fS99y/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '19 MB', url: 'https://drive.google.com/file/d/1bn5vQAQhLM-aQzd-_HDcf7k93Aw5xshv/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '13 MB', url: 'https://drive.google.com/file/d/17VAyC2fsr5c-pXphdSMFQGBd0cBHSYT8/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '16 MB', url: 'https://drive.google.com/file/d/16IvDvSynlRNkbZmIHcZP_ZSloIet5tfy/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '17 MB', url: 'https://drive.google.com/file/d/1KiQ8f8YdBJsq-7pt8kDmCuDrkyFmi6xA/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-009',
      titulo: 'INE - Encuesta a Hogares 2014',
      categoria: 'Encuestas de Hogares',
      ano: 2014,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '95 MB',
      descripcion:
        'Microdatos oficiales de la Encuesta a Hogares 2014 en formato CSV, con variables sobre educación, vivienda, ingresos y ocupación.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '28 MB', url: 'https://drive.google.com/file/d/1exwlhmhRwHOW-1yzTWVZ71IrstSFJYRa/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '20 MB', url: 'https://drive.google.com/file/d/1Npi6QjD96sPN4pPViaGrX8JuYGhQsWeR/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '14 MB', url: 'https://drive.google.com/file/d/1NQPRiF76OTMgnk-_8gszRkiGAV8xEZX7/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '16 MB', url: 'https://drive.google.com/file/d/1KjaCXa5TXI7KqucRV4mm9cR_5QTIQNVZ/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '17 MB', url: 'https://drive.google.com/file/d/1OrsSEoEcSB6G1RubPY0ICM4XAp_nVuYD/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-010',
      titulo: 'INE - Encuesta a Hogares 2015',
      categoria: 'Encuestas de Hogares',
      ano: 2015,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '95 MB',
      descripcion:
        'Microdatos de la Encuesta a Hogares correspondiente a la gestión 2015 en formato CSV. Incluye variables de condiciones de vida de la población.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '28 MB', url: 'https://drive.google.com/file/d/1SD9WdqZxyxgVq7HfAW9vzEZ9NbYWX17K/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '20 MB', url: 'https://drive.google.com/file/d/1VNDE9NAFDj5cLdcOgaATQRiSdLz697lC/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '14 MB', url: 'https://drive.google.com/file/d/18FZ_a_Ach9bRO41uJXeZ7U76VOlCxhZX/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '16 MB', url: 'https://drive.google.com/file/d/1bGCVi6aQdsxcKcma46ui7fwtO-uKqTal/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '17 MB', url: 'https://drive.google.com/file/d/1__FhY1qqgZq5_N536niu4DQwMS2V0xnu/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-011',
      titulo: 'INE - Encuesta a Hogares 2016',
      categoria: 'Encuestas de Hogares',
      ano: 2016,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '92 MB',
      descripcion:
        'Microdatos oficiales de la Encuesta a Hogares 2016 en formato CSV. Contiene módulos adicionales de turismo y seguridad alimentaria.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '28 MB', url: 'https://drive.google.com/file/d/1jK10SFeoCt5IlyKME8BVM8Ylkyz1XAzI/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '20 MB', url: 'https://drive.google.com/file/d/1W4tkHjj_iBgY7gL7CqhYEcCVEIw-ia8k/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '14 MB', url: 'https://drive.google.com/file/d/1bGCVi6aQdsxcKcma46ui7fwtO-uKqTal/view?usp=sharing' },
        { nombre: 'Seguridad Alimentaria (CSV)', formato: 'CSV', tamano: '15 MB', url: 'https://drive.google.com/file/d/186Z0GDQlSS-keGdhTs_kOzXUQHVe9dZ0/view?usp=sharing' },
        { nombre: 'Turismo (CSV)', formato: 'CSV', tamano: '15 MB', url: 'https://drive.google.com/file/d/1QoPeoXOrVOIcM_ZYJjB23DbxNdhNm8nz/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-012',
      titulo: 'INE - Encuesta a Hogares 2017',
      categoria: 'Encuestas de Hogares',
      ano: 2017,
      decada: '2010s',
      formatos: ['CSV'],
      fuente: 'INE',
      tamano: '125 MB',
      descripcion:
        'Microdatos de la Encuesta a Hogares 2017 en formato CSV. Incluye una amplia gama de variables socioeconómicas y un módulo especial de acceso a cultura.',
      archivos: [
        { nombre: 'Personas (CSV)', formato: 'CSV', tamano: '30 MB', url: 'https://drive.google.com/file/d/1MbYlfG-Yrb8Fro_kQIsTGsYECclBQXVh/view?usp=sharing' },
        { nombre: 'Vivienda (CSV)', formato: 'CSV', tamano: '22 MB', url: 'https://drive.google.com/file/d/1tU_-xGe5Ryu65gewdl-DOgq8eR-PBngr/view?usp=sharing' },
        { nombre: 'Equipamiento (CSV)', formato: 'CSV', tamano: '15 MB', url: 'https://drive.google.com/file/d/1f7EMM_d-UnKwpGHfW2EN9Efyy_lrlSv8/view?usp=sharing' },
        { nombre: 'Gasto Alimentario (CSV)', formato: 'CSV', tamano: '18 MB', url: 'https://drive.google.com/file/d/1Gz1brwnIOk2AJUgIF4sVVIUzc2MTfbJc/view?usp=sharing' },
        { nombre: 'Gasto No Alimentario (CSV)', formato: 'CSV', tamano: '18 MB', url: 'https://drive.google.com/file/d/1HnnfiWdkfzvSGjHI1Ztf7Rd0ozz3CuJr/view?usp=sharing' },
        { nombre: 'Seguridad Alimentaria (CSV)', formato: 'CSV', tamano: '12 MB', url: 'https://drive.google.com/file/d/13ljB2g0v9ZZq9hC9LqvXGVmpmPFZP-n1/view?usp=sharing' },
        { nombre: 'Cultura 2017 (CSV)', formato: 'CSV', tamano: '10 MB', url: 'https://drive.google.com/file/d/1Rvk9pO00hW9qkev2MCev9YaJEUZD0Vh_/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-013',
      titulo: 'Encuesta Sociodemográfica - Metropolitana 2014',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2014,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '110 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica del Área Metropolitana de La Paz (gestión 2014) en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/15ognmV66aV4Tif4j84f1lJ_WtI37RIb3/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '35 MB', url: 'https://drive.google.com/file/d/1oOzc1qWW6tJR-k4ndFghxuO714jw-Pc0/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/18a19RoqQqWHEHxXEX-lZxtFjhM7Thgry/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1cZQnWltor6H86wZB9XbIxqBZogVbw_2S/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-014',
      titulo: 'Encuesta Sociodemográfica - Valles Sur 2012',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2012,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '105 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región de Valles Sur de la gestión 2012 en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '22 MB', url: 'https://drive.google.com/file/d/1CqA-OsVg39XibTulZe9FWy8i-ekk11Ru/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/1wRJh3xPJlK-yzrK84gELO0ZS8FoPA1ie/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/120KzcnhiLmu9XxiDCCoVbhjraYQVV2iW/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1Lcg5xNOAzWAXAhiju5vi0cazAK12erSl/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-015',
      titulo: 'Encuesta Sociodemográfica - Valles Norte 2012',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2012,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '106 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región de Valles Norte de la gestión 2012 en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '23 MB', url: 'https://drive.google.com/file/d/1etWRcZVY3-xsKMh9kByEidzDLcBGTCQG/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/15VpTVVymHs49pf6srtCfTz3UH4rcczJl/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1iAIn1B2rSxumH-scEttnaL0hDxN4-R8Q/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1gDmvUNPGsgUCuEQ14M2xsFEc_sEygQEZ/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-016',
      titulo: 'Encuesta Sociodemográfica - Yungas 2012',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2012,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '108 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región de Yungas (gestión 2012) en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1SggqErvsXCWcf3RESl-y3WDgc116eqSj/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/14jgrnlTnjGkckGQLwDYOzXv6ChGp1Jdv/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1dUt6EaGBE9uyyvxxH-yM78976Iu6kZNX/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1kmei6dSe6U7dZuPVQ8ZZA0JU7PUl-2C7/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-017',
      titulo: 'Encuesta Sociodemográfica - Amazonía 2012',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2012,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '105 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región amazónica (gestión 2012) en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '22 MB', url: 'https://drive.google.com/file/d/1HFrzu1ehl6YyaUTVsm1YOZF8MZFhwCAE/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/1N-GmIBQqsO5IxJdXMAuyvl_k5sIBZGLz/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1aQQCc68WWYtAX9Wg0xmGE5zFRlWTc-HC/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1ac27Db2Kn-4p4W-K2X8XVVUg69g_qMnV/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-018',
      titulo: 'Encuesta Sociodemográfica - Altiplano Sur 2011',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2011,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '105 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región de Altiplano Sur (gestión 2011) en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '22 MB', url: 'https://drive.google.com/file/d/1M4OM5f3n2bJ-85iOw_nvi0Bb4CIwMuwe/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/1GUUkM9uW9ZAt_p0-iem06LTgqbNlop0Q/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/13zRzI9xijPPcvh2zlubUtaZYK0bst1kn/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/19vvsja8n6_WB4z4Y1_OUr04wVZ0ZEKj7/view?usp=sharing' },
      ],
    },
    {
      id: 'ds-019',
      titulo: 'Encuesta Sociodemográfica - Altiplano Norte 2011',
      categoria: 'Encuestas Sociodemográficas',
      ano: 2011,
      decada: '2010s',
      formatos: ['SPSS'],
      fuente: 'INE',
      tamano: '105 MB',
      descripcion:
        'Microdatos correspondientes a la Encuesta Sociodemográfica en la región de Altiplano Norte (gestión 2011) en formato original de SPSS (SAV).',
      archivos: [
        { nombre: 'Vivienda (SPSS)', formato: 'SPSS', tamano: '22 MB', url: 'https://drive.google.com/file/d/1O6QX8tI-dGEqC7jhOiKOolF8riM0GYkH/view?usp=sharing' },
        { nombre: 'Población (SPSS)', formato: 'SPSS', tamano: '33 MB', url: 'https://drive.google.com/file/d/1-bkkgsYBUOCySgRB0KqEeSVwl-T83kls/view?usp=sharing' },
        { nombre: 'Pecuaria (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1P048rwfOybmlrZaBT-p1lPaeGRy-Svom/view?usp=sharing' },
        { nombre: 'Agrícola (SPSS)', formato: 'SPSS', tamano: '25 MB', url: 'https://drive.google.com/file/d/1NYI3N7E_RuruSEVlN07UnPKQv0KVl8w7/view?usp=sharing' },
      ],
    },
  ],
  filtros: {
    tipos: ['Censos', 'Encuestas de Hogares', 'Encuestas Sociodemográficas'],
    formatos: ['CSV', 'SPSS', 'REDATAM (ZIP)'],
    decadas: ['2020s', '2010s', 'Históricos'],
  },
};

function buildSectionMap(sections) {
  const map = {};
  if (Array.isArray(sections)) {
    for (const s of sections) {
      const key = s.claveCampo || s.clave_campo;
      if (key) map[key] = s.valor;
    }
  }
  return {
    get: (key) => map[key],
  };
}

export async function loadBancoDatosPageData() {
  try {
    const [sections, dbBancos, dbArchivos] = await Promise.all([
      seccionPaginaApi.list('/recursos/banco-datos').catch(() => []),
      httpClient('/banco-datos').catch(() => []),
      httpClient('/datos-archivo').catch(() => []),
    ]);

    const secMap = buildSectionMap(sections);

    const hero = {
      eyebrow: secMap.get('rec_banco_hero_eyebrow') || bancoDatosData.hero.eyebrow,
      title: [
        secMap.get('rec_banco_hero_titulo_01') || bancoDatosData.hero.title[0],
        secMap.get('rec_banco_hero_titulo_02') || bancoDatosData.hero.title[1],
      ],
      description: secMap.get('rec_banco_hero_descripcion') || bancoDatosData.hero.description,
      stats: [
        {
          value: secMap.get('rec_banco_stats_c1_val') || bancoDatosData.hero.stats[0]?.value || '19+',
          label: secMap.get('rec_banco_stats_c1_lbl') || bancoDatosData.hero.stats[0]?.label || 'PROYECTOS Y CENSOS',
          icon: 'database',
        },
        {
          value: secMap.get('rec_banco_stats_c2_val') || bancoDatosData.hero.stats[1]?.value || '80+',
          label: secMap.get('rec_banco_stats_c2_lbl') || bancoDatosData.hero.stats[1]?.label || 'MICRODATOS DISPONIBLES',
          icon: 'library',
        },
      ],
    };

    let mappedDatasets = bancoDatosData.datasets;
    if (Array.isArray(dbBancos) && dbBancos.length > 0) {
      const archivosList = Array.isArray(dbArchivos) ? dbArchivos : [];

      const dbAdapted = dbBancos.map((b) => {
        const myArchivos =
          (Array.isArray(b.archivos) && b.archivos.length > 0 && b.archivos) ||
          (Array.isArray(b.datos_archivo) && b.datos_archivo.length > 0 && b.datos_archivo) ||
          archivosList.filter((a) => (a.idBancoDatos ?? a.id_banco_datos) === b.id);

        const formatos = Array.from(new Set(myArchivos.map((a) => a.formato || 'CSV')));
        if (formatos.length === 0) formatos.push('CSV');

        const decada = b.anio >= 2020 ? '2020s' : b.anio >= 2010 ? '2010s' : 'Históricos';

        return {
          id: b.id ? `ds-db-${b.id}` : `ds-${Math.random()}`,
          titulo: b.titulo,
          categoria: b.tipo || 'Censos',
          ano: b.anio || 2026,
          decada,
          formatos,
          fuente: b.fuente || 'INE',
          tamano: myArchivos[0]?.peso || 'Variable',
          descripcion: b.resumen || '',
          archivos: myArchivos.map((a) => ({
            nombre: a.titulo,
            formato: a.formato || 'CSV',
            tamano: a.peso || 'N/A',
            url: resolveMediaUrl(a.linkDescarga || a.link_descarga || '') || '#',
          })),
        };
      });

      mappedDatasets = [...dbAdapted, ...bancoDatosData.datasets];
    }

    return {
      hero,
      datasets: mappedDatasets,
      filtros: bancoDatosData.filtros,
      texts: {
        placeholder: secMap.get('rec_banco_buscador_placeholder'),
        resultsTitle: secMap.get('rec_banco_resultados_titulo'),
      },
    };
  } catch (err) {
    console.error('Error cargando datos dinámicos de Banco de Datos:', err);
    return bancoDatosData;
  }
}

