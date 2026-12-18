# Centro de Alimentos Mendez · versión 3

Descomprimí el ZIP y abrí **tienda/index.html**. No requiere instalar nada para navegar, filtrar ni armar la lista. WhatsApp y los enlaces externos sí requieren conexión.

## Antes de anunciar la tienda

1. En **tienda/data/config.js**, revisá todas las marcas, gamas y presentaciones. Los 32 pares de marca y mascota admiten consultas en tres modalidades. Semillas a granel admite solo kg. Son 97 opciones para preguntar, sin inventario confirmado. La v2 no incluía existencias ni pesos por marca. Eliminá las opciones que no ofrecés, especialmente si no fraccionás una línea o si solo recibís bolsas pequeñas.
2. Completá dirección, correo y mapa. Confirmá las condiciones del aviso de privacidad según el tratamiento de datos que efectivamente hagás.
3. Abrí **CREDITOS_IMAGENES.md**. Obtené autorización de los titulares o usá fotos propias antes de publicar los empaques. Algunos productos son de otros mercados. El tamaño de la bolsa, el sabor o el diseño impreso en la foto no se ofrecen como especificación de venta.
4. Configurá la URL pública siguiendo el apartado de publicación. En la copia local, example.com es un marcador reservado en robots.txt y sitemap.xml.
5. Abrí el sitio desde el teléfono, revisá un mensaje de consulta y comprobá que llegue al WhatsApp comercial. La lista no genera órdenes, reservas, cobros ni envíos automáticos.

## Cómo editar

Usá un editor como VS Code. Guardá como UTF-8 y conservá las comas, comillas y llaves. Hacé una copia de respaldo antes de editar.

| Campo en tienda/data/config.js | Cómo usarlo |
|---|---|
| telefono | País y número juntos, solo dígitos. El valor actual es 50660469991. |
| direccion, correo y mapa | Escribí los valores entre comillas. Para mapa pegá un enlace público HTTPS de Google Maps. Si los dejás vacíos aparecen los marcadores. |
| dias y turnos | El domingo es 0 y el sábado 6. Usá intervalos del mismo día en HH:MM, ordenados. El inicio cuenta y el final queda excluido. El indicador se actualiza cada diez segundos con el reloj del dispositivo convertido a America/Costa_Rica. |
| marcas | Copiá una fila, asigná un id único en minúsculas sin espacios ni tildes y cargá las fotos. Usá perro, gato o ave. Podés cambiar la gama de la v2. |
| precios | Cada clave activa un formato. Para quitar el saco mediano, por ejemplo, dejá solo {"grande":null,"kg":null}. Nunca dejes el objeto vacío. Para mostrar un monto sustituí null por el importe real entero en colones sin puntos ni comillas. En kg es el precio de un kilo. |
| fotoCompartida | Con true se muestra la foto grande también en mediano. Con false se usa el archivo de cada tamaño. |
| otros | Complementos, premios, higiene y húmedos. Editá nombre, detalle, precio, imagen sin extensión y alt. El grupo debe coincidir con una clave de familias. |

Se conservan las líneas de la v2. Purina se ejemplifica con Beneful para perros y ONE para gatos. Pro Plan, Dog Chow, Cat Chow y Friskies se consultan por separado. Prestige y Nutribird identifican a Versele-Laga. La clasificación por gama es orientativa. La venta por kilo depende de la tienda. En aves, «saco» identifica el tamaño relativo del empaque, incluso cuando el fabricante utiliza una bolsa.

### Imágenes y archivos

- **tienda/assets/img/alimentos/** guarda las fotos WebP. Usá el id seguido de -grande.webp o -mediano.webp. Ejemplo real del proyecto, super-perro-perro-grande.webp. Para kg se comparte granel-perro-kg.webp, granel-gato-kg.webp o granel-ave-kg.webp. Para cambiar solo el mediano de una ficha compartida, agregá su imagen y cambiá fotoCompartida a false.
- Usá un encuadre cuadrado con fondo claro para bolsas, máximo 1200 px de ancho. Para portada.webp mantené proporción 16:9 y el animal a la derecha. Si cambiás el tema, actualizá el alt del HTML o de config.js y la tabla de créditos. Los navegadores modernos compatibles con WebP no necesitan copia JPG.
- **tienda/assets/fuentes/** contiene las dos familias tipográficas locales y sus licencias. **tienda/css/estilos.css** define colores y diseño. **tienda/js/tienda.js** gestiona horario, filtros, mensajes y lista. Los HTML conservan las 13 rutas de la v2.
- La lista usa almacenamiento local y distingue cada formato. Cambiar un id descarta esa selección anterior. La versión 3 inicia una lista nueva porque las anteriores no identificaban el tamaño. Si el navegador limita el almacenamiento de archivos locales, probá con un servidor HTTP.
- El formulario de contacto abre WhatsApp con el texto preparado. El cliente decide si lo envía. No requiere Formspree, claves ni servicios de correo. La tienda no registra formularios en un servidor.

## Preparar el dominio

Desde la carpeta que contiene publicar.js, con Node.js instalado, ejecutá el siguiente comando sustituyendo la URL de ejemplo por la raíz pública real, incluida la subcarpeta si aplica.

    node publicar.js https://example.com/

Repetilo cuando cambies de dominio o actualices datos del negocio. El script toma la configuración central y renueva JSON-LD estático, enlaces de respaldo, dirección canónica, Open Graph, Twitter, sitemap.xml, robots.txt y la base de la página 404. El navegador también actualiza los datos estructurados al cargar. Sin argumento vuelve al modo de prueba. No incluyás index.html en la URL.

## Publicar solo tienda/

- **Netlify**. Arrastrá la carpeta tienda al despliegue manual. Si usás la URL que te asignen, regenerá los metadatos y repetí el despliegue.
- **Vercel**. Importá el repositorio como sitio estático, elegí tienda como raíz y dejá sin comando de compilación.
- **GitHub Pages**. Publicá el contenido de tienda en la raíz de la rama elegida para Pages. Pasá al script la URL con el nombre del repositorio si corresponde. En una subcarpeta, robots.txt solo controla el rastreo si está en la raíz del dominio. Podés enviar el sitemap directamente al buscador.
- **cPanel o FTP**. Respaldá el sitio actual, subí el contenido de tienda al directorio público y configurá 404.html como documento de error con estado HTTP 404.

Mantené la estructura de carpetas y las mayúsculas. Activá HTTPS. Probá también una ruta inexistente, los filtros y el formulario después de publicar. No subás este instructivo ni el registro de créditos a la raíz pública.
