/* Preparación de metadatos sin paquetes externos. Usar Node.js desde la raíz del proyecto.
   Sin dominio se produce una versión de prueba que usa rutas relativas. */
"use strict";
const fs=require("node:fs"),path=require("node:path");
const carpeta=path.join(__dirname,"tienda");
const archivo=n=>path.join(carpeta,n);
global.window={};
require(archivo("data/config.js"));
const datos=window.TIENDA;
const url=process.argv[2]?new URL(process.argv[2]):null;
if(url && (url.protocol!=="https:" || url.search || url.hash || url.username || url.password))throw Error("Usá la raíz HTTPS pública sin parámetros.");
const raiz=url?url.href.replace(/\/?$/,"/"):"";
const dias=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const ficha={"@context":"https://schema.org","@type":"PetStore",name:datos.nombre,telephone:"+"+datos.telefono,
 address:{"@type":"PostalAddress",addressCountry:"CR",streetAddress:datos.direccion||undefined},email:datos.correo||undefined,
 openingHoursSpecification:datos.turnos.map(([opens,closes])=>({"@type":"OpeningHoursSpecification",dayOfWeek:datos.dias.map(d=>"https://schema.org/"+dias[d]),opens,closes}))};
// Renovar el bloque completo para poder ejecutar el script varias veces.
const urls=[];
for(const nombre of fs.readdirSync(carpeta).filter(n=>n.endsWith(".html"))){
 const destino=raiz+(nombre==="index.html"?"":nombre);
 const meta=raiz?'<link rel="canonical" href="'+destino+'"><meta property="og:url" content="'+destino+'">':"";
 const bloque='<!-- Inicio de metadatos de publicación. Los actualiza publicar.js. -->\n'+meta+
  '\n<script id="negocio" type="application/ld+json">'+JSON.stringify(ficha).replaceAll("<","\\u003c")+'</script>\n<!-- Fin de metadatos de publicación -->';
 const html=fs.readFileSync(archivo(nombre),"utf8")
  .replace(/<!-- Inicio de metadatos de publicación[\s\S]*?<!-- Fin de metadatos de publicación -->/,()=>bloque)
  .replace(/(image" content=")[^"]*portada.webp/g,"$1"+raiz+"assets/img/portada.webp")
  .replace(/<base href="[^"]*">/g,'<base href="'+(url?.pathname||"/")+'">')
  .replace(/tel:\+\d+/g,"tel:+"+datos.telefono).replace(/wa\.me\/\d+/g,"wa.me/"+datos.telefono)
  .replace(/\+506 \d{4} \d{4}/g,"+"+datos.telefono.replace(/^(\d{3})(\d{4})(\d{4})$/,"$1 $2 $3"));
 fs.writeFileSync(archivo(nombre),html);
 if(!["404.html","lista.html"].includes(nombre))urls.push(destino);
}
// Antes de tener dominio dejar una plantilla con el dominio reservado example.com.
const base=raiz||"https://example.com/";
fs.writeFileSync(archivo("robots.txt"),"User-agent: *\nAllow: /\nSitemap: "+base+"sitemap.xml\n");
fs.writeFileSync(archivo("sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>"  <url><loc>"+(raiz?u:base+u)+"</loc></url>").join("\n")+"\n</urlset>\n");
console.log(raiz||"Prueba local. Configurá el dominio antes de publicar.");
