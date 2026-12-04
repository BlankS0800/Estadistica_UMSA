# Manual de Uso — Panel de Administrador (`/admin`)
**Portal Web Oficial — Carrera de Estadística (UMSA)**

Este manual está dirigido al personal administrativo, docentes encargados y editores responsables de mantener actualizado el contenido del portal web sin necesidad de conocimientos de programación.

---

## Índice

1. [Acceso e Inicio de Sesión](#1-acceso-e-inicio-de-sesión)
2. [Conociendo la Interfaz del Panel](#2-conociendo-la-interfaz-del-panel)
3. [Accesos Rápidos](#3-accesos-rápidos)
4. [Cómo Editar Textos y Enlaces de una Página](#4-cómo-editar-textos-y-enlaces-de-una-página)
5. [Cómo Subir o Cambiar Imágenes y Carruseles](#5-cómo-subir-o-cambiar-imágenes-y-carruseles)
6. [Gestión de Módulos Dinámicos (Registros / CRUD)](#6-gestión-de-módulos-dinámicos-registros--crud)
   - [6.1. Noticias de Portada](#61-noticias-de-portada)
   - [6.2. Plantel Docente, Administrativo y Auxiliares](#62-plantel-docente-administrativo-y-auxiliares)
   - [6.3. Autoridades (HCC, HCF) y Convenios](#63-autoridades-hcc-hcf-y-convenios)
   - [6.4. Pregrado (Malla Curricular, Convalidaciones y Calendario Académico)](#64-pregrado-malla-curricular-convalidaciones-y-calendario-académico)
   - [6.5. Estudiantes (CEE, Auxiliaturas, Pasantías y Sociedad Científica)](#65-estudiantes-cee-auxiliaturas-pasantías-y-sociedad-científica)
   - [6.6. Recursos (Biblioteca, Revistas, Documentos PDF, Tesis y Banco de Datos)](#66-recursos-biblioteca-revistas-documentos-pdf-tesis-y-banco-de-datos)
7. [Gestión de Usuarios Administradores](#7-gestión-de-usuarios-administradores)
8. [Cierre de Sesión y Buenas Prácticas de Seguridad](#8-cierre-de-sesión-y-buenas-prácticas-de-seguridad)
9. [Solución de Problemas Frecuentes](#9-solución-de-problemas-frecuentes)

---

## 1. Acceso e Inicio de Sesión

1. Abre tu navegador web (Chrome, Edge o Firefox) e ingresa a la dirección del panel:
   - **Producción:** `https://<tu-dominio>/admin/login`
   - **Entorno local:** `http://localhost:8080/admin/login`
2. Ingresa tu **Correo** institucional y tu **Contraseña**.
3. Haz clic en el botón **Ingresar**.

> **Nota:** La sesión permanece activa durante **24 horas**. Al vencer ese plazo, el sistema te redirigirá automáticamente a la pantalla de inicio de sesión.

![Pantalla de inicio de sesión del panel administrador](docs/capturas/01-login.png)
*Captura 1: Pantalla de inicio de sesión (`/admin/login`).*

---

## 2. Conociendo la Interfaz del Panel

Una vez dentro de `/admin/editor`, la pantalla se divide en tres zonas principales:

1. **Barra superior:** muestra el título del panel, el selector de páginas agrupadas en 6 categorías (`Inicio`, `Institucional`, `Pregrado`, `Estudiantes`, `Recursos`, `Contacto`), la pestaña **Usuarios** a la derecha, el enlace **Ver página en vivo** y el botón **Cerrar sesión**.
2. **Panel izquierdo (lista de secciones):** permite buscar un campo por nombre, filtrar por tipo (`Todos`, `Textos`, `Imágenes/Carruseles`) y desplegar o colapsar los grupos de contenido (`Expandir todos` / `Colapsar todos`).
3. **Área derecha (editor activo):** muestra las pestañas de la página seleccionada:
   - **Contenido de Página:** edita los textos, enlaces, imágenes y carruseles propios de esa página.
   - **Pestañas de gestión de datos (CRUD):** aparecen en las páginas que administran listas dinámicas (por ejemplo: *Noticias*, *Plantel Docente y Administrativo*, *Gestión de Materias y Planes*, *Documentos Digitales*, etc.).

![Vista general del panel de administración](docs/capturas/02-panel-general.png)
*Captura 2: Vista general del panel `/admin/editor` con selector de páginas, accesos rápidos y lista de secciones.*

---

## 3. Accesos Rápidos

En la parte superior del editor encontrarás accesos directos a las tareas más frecuentes de la carrera:

| Acceso rápido | Destino | Uso habitual |
| :--- | :--- | :--- |
| **Noticias** | Inicio → Noticias | Publicar, editar o caducar noticias y comunicados |
| **Banner Inicio** | Inicio → Contenido de Página | Cambiar fotos y textos del carrusel principal |
| **Auxiliaturas** | Estudiantes → Convocatorias de Auxiliatura | Publicar plazas, fechas de cierre y estados |
| **Docentes** | Institucional → Plantel Docente y Administrativo | Agregar o editar docentes, administrativos y auxiliares |
| **Convalidaciones** | Pregrado → Contenido de Página | Actualizar la tabla oficial de convalidaciones |

---

## 4. Cómo Editar Textos y Enlaces de una Página

1. Selecciona la **página** en el menú superior (ej. *Institucional → Acerca de la carrera*).
2. Asegúrate de estar en la pestaña **Contenido de Página**.
3. En el panel izquierdo, haz clic sobre el grupo que deseas editar (ej. *Portada (Hero)*, *Historia y Contexto*, *Misión*, *Visión*) o utiliza el buscador para encontrar un texto específico.
4. Selecciona el campo deseado. En el área derecha verás:
   - El **nombre amigable** del campo y su identificador interno.
   - Una etiqueta amarilla **Sin guardar** apenas modifiques el texto (y un punto ámbar en la lista izquierda).
   - Botones **Anterior** y **Siguiente** para recorrer rápidamente los campos del mismo grupo.
5. Edita el texto y haz clic en **Guardar cambios** (o presiona `Ctrl + S`).
6. Espera la notificación verde de confirmación. El cambio se refleja de inmediato en el portal público.

> **Consejo:** Si editas un campo de tipo **Enlace**, puedes escribir una ruta interna (ej. `/pregrado/admisiones`) o una URL completa que empiece con `https://`.

![Edición de textos en el panel administrador](docs/capturas/03-editor-textos.png)
*Captura 3: Editor de campos de texto con indicador de cambios sin guardar y navegación entre secciones.*

---

## 5. Cómo Subir o Cambiar Imágenes y Carruseles

### 5.1. Imágenes individuales
1. Selecciona un campo marcado con la etiqueta **Imagen**.
2. En el área derecha verás una zona de carga:
   - **Arrastra y suelta** la imagen desde tu computadora, o
   - Haz clic en la zona punteada para seleccionarla desde tus archivos.
3. Verifica la vista previa y haz clic en **Guardar cambios**.

### 5.2. Carruseles de imágenes
En secciones como el banner principal de Inicio, Acreditación o Autoridades verás campos con la etiqueta **Carrusel**:
1. Puedes **agregar nuevas diapositivas** subiendo imágenes.
2. Puedes **reordenar**, editar el texto/leyenda de cada imagen o **eliminar** diapositivas antiguas.
3. Al finalizar, presiona **Guardar cambios**.

### Requisitos de archivos permitidos
| Tipo de archivo | Formatos aceptados | Tamaño máximo |
| :--- | :--- | :--- |
| **Imágenes** | `JPG`, `JPEG`, `PNG`, `WEBP`, `GIF` | **10 MB** |
| **Documentos** | `PDF` | **25 MB** |

### 5.3. Dimensiones Recomendadas por Apartado (para evitar recortes)

Para que ninguna fotografía, portada o logotipo salga cortado en computadora o celular, respeta las dimensiones y proporciones indicadas para cada sección:

| Apartado / Página | Campo o módulo | Dimensión recomendada (px) | Proporción | Notas de encuadre |
| :--- | :--- | :--- | :--- | :--- |
| **Inicio** | Banner / Carrusel principal (Slides) | `1920 × 800` (o `1920 × 1080`) | `16:9` panorámica | Mantener el motivo principal centrado horizontal y verticalmente; evitar texto pegado a los bordes. |
| **Inicio** | Imagen de Noticias | `1200 × 750` | `16:10` horizontal | Se recorta a `16:10` (`object-cover`). Ideal para fotos de eventos o comunicados horizontales. |
| **Institucional → Acerca** | Imagen de portada (Hero) | `1200 × 800` | `3:2` horizontal | Contenedor de `400 px` de alto (`object-cover`). |
| **Institucional → Acreditación** | Carrusel de portada | `1200 × 800` | `3:2` horizontal | Contenedor `aspect-[3/2]` (`object-cover`). |
| **Institucional → Autoridades** | Carrusel de portada | `1200 × 900` | `4:3` horizontal | Contenedor `aspect-[4/3]` (`object-cover`). |
| **Institucional → Autoridades** | Director(a) de Carrera / Académico(a) | `600 × 720` | `5:6` vertical | Retrato vertical (`240×288 px`). Centrar el rostro en el tercio superior. |
| **Institucional → Autoridades** | Miembros HCC, HCF y Estudiantiles | `500 × 500` | `1:1` cuadrada | Avatar cuadrado con bordes redondeados; mantener el rostro centrado. |
| **Institucional → Autoridades** | Organigrama institucional | `1600 × 900` (o superior) | Horizontal libre | Se muestra completa sin recortar (`object-contain`). Usar alta resolución para lectura clara. |
| **Institucional → Plantel** | Portada (Hero) | `1200 × 800` | `3:2` horizontal | Contenedor de `450 px` de alto (`object-cover`). |
| **Institucional → Plantel** | Fotos de Docentes, Administrativos y Auxiliares | `500 × 500` (o `600 × 720` si es Director/a) | `1:1` cuadrada | Dejar aire alrededor de la cabeza y hombros para evitar recortes en tarjetas circulares o cuadradas. |
| **Institucional → Convenios** | Portada (Hero) | `1200 × 800` | `3:2` horizontal | Contenedor de `450 px` de alto (`object-cover`). |
| **Institucional → Convenios** | Logo / Imagen de cada convenio | `400 × 400` | `1:1` cuadrada | Se ajusta completa sin recortar (`object-contain`). Preferir PNG/WEBP con fondo transparente o blanco. |
| **Institucional → Reglamentos** | Portada (Hero) | `1200 × 800` | `3:2` horizontal | Contenedor de `450 px` de alto (`object-cover`). |
| **Institucional → Reglamentos** | Resolución Histórica | `1200 × 900` | `4:3` horizontal | Vista previa de `400 px` de alto; al hacer clic se abre completa sin recorte. |
| **Pregrado → Malla Curricular** | Imagen de la Malla | `1920 × 1080` (o superior) | Horizontal libre | Se muestra completa sin recortes para lectura y descarga. |
| **Pregrado → Convalidaciones** | Tabla oficial de convalidaciones | `1600 × 1100` (o superior) | Libre (ancho completo) | Se muestra completa sin recortar; asegurar tipografía nítida. |
| **Pregrado → Calendario Académico** | Calendario (Imagen o PDF) | Mín. `1400 px` de ancho o **PDF** | Libre (sin recorte) | Acepta imagen (JPG/PNG/WEBP) o documento PDF (hasta 25 MB). Se muestra completo y descargable. |
| **Recursos → Biblioteca / Revistas** | Imagen de portada (Hero) | `1920 × 700` (o `1920 × 1080`) | `16:9` panorámica | Fondo panorámico (`object-cover`). |
| **Recursos → Revistas** | Portada de cada revista | `800 × 600` | `4:3` horizontal | Contenedor de `256 px` de alto (`object-cover`). |
| **Contacto** | Galería de sedes / instalaciones | `1200 × 750` | `16:10` horizontal | Contenedor de `256 px` de alto (`object-cover`). |

> **Recomendación general:** Usa imágenes bien iluminadas en formato `.jpg` o `.webp` (idealmente menores a 1 MB, salvo documentos o tablas de alta resolución) para que el portal cargue rápido en celulares.

![Carga de imágenes y editor de carruseles](docs/capturas/04-editor-imagenes-carrusel.png)
*Captura 4: Zona de carga de imágenes (arrastrar y soltar) y vista previa en el editor.*

---

## 6. Gestión de Módulos Dinámicos (Registros / CRUD)

Además de textos fijos, el panel administra tablas completas de registros donde puedes **Crear**, **Editar** y **Eliminar** elementos.

### 6.1. Noticias de Portada
- **Ruta en el panel:** `Inicio` → pestaña **Noticias** (o acceso rápido **Noticias**).
- **Campos principales:** Categoría, color de etiqueta, fecha, título, extracto, imagen opcional (`1200 × 750 px`, relación `16:10`), tiempo de lectura, enlace, estado (`published` / `draft`) y fecha de expiración (opcional).
- **Tip:** Si dejas la noticia sin imagen, el portal la muestra automáticamente con el diseño institucional de **Comunicado Oficial**. Si colocas fecha de expiración, se ocultará sola al vencer.

![Gestión de noticias en el panel administrador](docs/capturas/05-crud-noticias.png)
*Captura 5: Módulo de gestión de Noticias (listado, creación y edición).*

### 6.2. Plantel Docente, Administrativo y Auxiliares
- **Ruta en el panel:** `Institucional → Plantel docente y administrativo` → pestaña **Plantel Docente y Administrativo**.
- Permite gestionar por separado:
  - **Docentes:** nombre, grado académico, tipo, resumen CV, correo, **cargo de autoridad opcional** (`Director(a) de Carrera`, `Director(a) Academico(a)`, `HCC` o `HCF`) y fotografía (`500 × 500 px`, o `600 × 720 px` vertical si ocupa Dirección).
  - **Administrativos:** nombre, cargo, correo y fotografía (`500 × 500 px`).
  - **Auxiliares:** nombre, tipo, materia, paralelo, días, horario, aula y fotografía (`500 × 500 px`).

![Gestión de plantel docente y administrativo](docs/capturas/06-crud-plantel.png)
*Captura 6: Módulo de gestión de Plantel Docente, Administrativo y Auxiliares.*

### 6.3. Autoridades (HCC, HCF) y Convenios
- **Autoridades Docentes (Dirección, HCC y HCF):** se asignan desde `Institucional → Plantel docente y administrativo` eligiendo el **Cargo de autoridad** correspondiente (`Director(a) de Carrera`, `Director(a) Academico(a)`, `HCC` para Honorable Consejo de Carrera o `HCF` para Honorable Consejo Facultativo).
- **Autoridades Estudiantiles (HCC):** `Institucional → Autoridades` → pestaña **Representación Estudiantil (HCC)** (fotografía recomendada `500 × 500 px`).
- **Convenios:** `Institucional → Convenios interinstitucionales` → pestaña **Convenios Interinstitucionales** (título, descripción, sector, **enlace del documento** y **logo/imagen** recomendada `400 × 400 px`).
- **Reglamentos y Resoluciones:** `Institucional → Reglamentos y resoluciones` → pestaña **Contenido de Página** (los grupos *Marco Normativo Universitario* y *Reglamentos Internos* incluyen los campos `Enlace` editables para cada documento).

### 6.4. Pregrado (Malla Curricular, Convalidaciones y Calendario Académico)
- **Malla Curricular:** `Pregrado → Malla curricular` → pestaña **Gestión de Materias y Planes** (planes de estudio, siglas, horas, prerrequisitos y semestre) y pestaña **Contenido de Página** para la imagen descargable de la malla (`1920 × 1080 px` o superior).
- **Convalidaciones:** `Pregrado → Convalidaciones` → pestaña **Contenido de Página** para actualizar la tabla oficial (`1600 × 1100 px` o superior), pasos y etiqueta del botón de descarga.
- **Calendario Académico:** `Pregrado → Calendario académico` → pestaña **Contenido de Página** → campo **Documento / Imagen del Calendario** (`calendario_documento_archivo`), donde puedes subir directamente un **PDF** (máx. 25 MB) o una **imagen** (mín. `1400 px` de ancho) que se visualiza y descarga desde el portal.
- **Admisiones:** `Pregrado → Admisiones` → pestaña **Contenido de Página** para actualizar textos, requisitos y enlaces de admisión.

![Gestión de materias y malla curricular](docs/capturas/07-crud-pregrado.png)
*Captura 7: Módulo de gestión de Materias y Planes de Estudio (Pregrado).*

### 6.5. Estudiantes (CEE, Auxiliaturas, Pasantías y Sociedad Científica)
- **Centro de Estudiantes:** `Estudiantes → Centro de estudiantes` → pestaña **Directiva Estudiantil**.
- **Auxiliaturas:** `Estudiantes → Auxiliaturas` → pestaña **Convocatorias de Auxiliatura** (materia, tipo, descripción, fechas, plazas y estado).
- **Pasantías:** `Estudiantes → Pasantías y bolsa de trabajo` → pestaña **Pasantías y Empleo** (título, tipo, empresa, área, fecha de cierre y requisitos).
- **Sociedad Científica:** `Estudiantes → Sociedad científica` → pestañas **Publicaciones Estudiantiles**, **Matriz Científica** y **Miembros** (gestión CRUD de nombre y cargo/rol de cada integrante).

### 6.6. Recursos (Biblioteca, Revistas, Documentos PDF, Tesis y Banco de Datos)
- **Biblioteca:** `Recursos → Biblioteca` → pestañas **Catálogo de Libros** y **Autores**. El portal muestra únicamente los registros guardados en la base de datos e incluye un botón inferior para buscar más libros en el catálogo KOHA de la UMSA.
- **Revistas:** `Recursos → Revistas` → pestaña **Revistas Académicas** (permite gestionar las publicaciones de la base de datos, incluyendo portada opcional de `800 × 600 px`).
- **Documentos Digitales (PDF):** `Recursos → Documentos` → pestaña **Documentos Digitales** (permite subir directamente archivos `.pdf` de hasta 25 MB o pegar un enlace externo).
- **Tesis:** `Recursos → Tesis` → pestaña **Tesis de Grado**. El portal muestra únicamente las tesis guardadas en la base de datos e incluye un botón inferior hacia Cyber-Tesis UMSA.
- **Banco de Datos:** `Recursos → Banco de datos` → pestañas **Bancos de Datos** y **Archivos de Datos**.

![Gestión de documentos digitales y recursos](docs/capturas/08-crud-documentos.png)
*Captura 8: Módulo de gestión de Documentos Digitales y subida de archivos PDF.*

---

## 7. Gestión de Usuarios Administradores

Desde la pestaña **Usuarios** (ubicada en el extremo derecho de la barra de navegación superior) puedes administrar las cuentas con acceso al panel de administración.

### 7.1. Crear un nuevo usuario
1. Haz clic en la pestaña **Usuarios** en la barra superior del panel.
2. Completa el formulario **Nuevo Usuario Administrador**:
   - **Correo Institucional (`@umsa.bo`):** es **obligatorio** que el correo termine en `@umsa.bo` (por ejemplo: `nombre.apellido@umsa.bo`). El sistema validará este requisito tanto en el formulario como en el servidor y no permitirá correos de otros dominios.
   - **Contraseña:** debe tener al menos **8 caracteres**.
   - **Confirmar Contraseña:** vuelve a escribir la misma contraseña para evitar errores de tipeo (puedes marcar *Mostrar contraseñas* si necesitas verificarla).
3. Haz clic en **Crear Usuario**. El nuevo administrador aparecerá inmediatamente en la tabla inferior y podrá iniciar sesión en `/admin/login`.

### 7.2. Editar o eliminar usuarios existentes
- **Buscar:** utiliza el buscador sobre la tabla para filtrar cuentas por correo electrónico.
- **Editar:** haz clic en **Editar** en la fila del usuario para actualizar su correo institucional (`@umsa.bo`) o restablecer su contraseña (si dejas los campos de contraseña vacíos, se conserva la contraseña actual).
- **Eliminar:** haz clic en **Eliminar** y confirma la acción para revocar permanentemente el acceso de un administrador.
  - Por seguridad, tu propia cuenta aparece marcada como **Tu cuenta** y tiene el botón **Eliminar** deshabilitado para evitar que te quedes sin acceso accidentalmente.
  - El sistema tampoco permite eliminar el último usuario administrador registrado.

![Gestión de usuarios administradores](docs/capturas/09-gestion-usuarios.png)
*Captura 9: Módulo de Gestión de Usuarios Administradores con validación obligatoria `@umsa.bo`.*

---

## 8. Cierre de Sesión y Buenas Prácticas de Seguridad

1. Al terminar de editar, haz clic en **Cerrar sesión** en la esquina superior derecha (especialmente en equipos compartidos de oficina o laboratorio).
2. **No compartas tus credenciales** por grupos públicos de mensajería; crea una cuenta individual `@umsa.bo` para cada responsable desde la pestaña **Usuarios**.
3. Si todos los administradores pierden acceso o se requiere recuperar una cuenta desde el servidor, el encargado técnico puede utilizar el comando seguro `npm run admin:create:prod`.
4. Antes de eliminar un registro (por ejemplo, una materia, un docente, una noticia o un usuario), verifica bien los datos porque **la eliminación es permanente**.

---

## 9. Solución de Problemas Frecuentes

| Problema | Causa probable | Cómo resolverlo |
| :--- | :--- | :--- |
| Al hacer clic en **Ingresar** dice credenciales inválidas | Correo o contraseña incorrectos (verifica mayúsculas/espacios) | Revisa que no esté activado `Bloq Mayús` y vuelve a intentar. |
| No me permite crear un usuario nuevo | El correo no termina en `@umsa.bo`, la contraseña tiene menos de 8 caracteres o el correo ya existe | Verifica que el correo pertenezca al dominio `@umsa.bo` y que ambas contraseñas coincidan. |
| El panel vuelve a pedirme iniciar sesión | Pasaron más de 24 horas desde el último ingreso | Inicia sesión nuevamente; es un comportamiento normal de seguridad. |
| No me deja subir una imagen o PDF | El archivo supera el límite (10 MB imagen / 25 MB PDF) o no es un formato permitido | Comprime el archivo o verifica que sea `.jpg`, `.png`, `.webp` o `.pdf`. |
| Edité un texto pero no cambió en la web pública | Faltó presionar **Guardar cambios** o el navegador muestra caché | Verifica que no aparezca la etiqueta **Sin guardar**, guarda y recarga el portal con `Ctrl + F5`. |
| Aparece un error de conexión al guardar | Problema temporal de red o del servidor | Espera unos segundos e intenta guardar de nuevo; si persiste, avisa al encargado técnico. |
