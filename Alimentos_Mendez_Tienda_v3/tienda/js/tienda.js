/* Interfaz de la tienda. Se carga después de config.js y del HTML. */
"use strict";
const datos = window.TIENDA;
const buscar = selector => document.querySelector(selector);
const pagina = location.pathname.split("/").pop().split(".")[0];
const parametros = new URLSearchParams(location.search);
const animales = {perro:"Perros",gato:"Gatos",ave:"Aves"};
const moneda = new Intl.NumberFormat("es-CR",{maximumFractionDigits:0});
const precio = valor => valor > 0 ? "₡"+moneda.format(valor) : "Consultar por WhatsApp";
const chat = texto => "https://wa.me/"+datos.telefono+"?text="+encodeURIComponent(texto);
// Usar textContent evita interpretar como HTML los textos editables.
function crear(tipo,texto="",clase=""){
  const nodo=document.createElement(tipo);
  nodo.textContent=texto;
  nodo.className=clase;
  return nodo;
}
function enlace(texto,url,clase="texto"){
  const a=crear("a",texto,clase);
  a.href=url;
  return a;
}
function foto(archivo,alt){
  const imagen=crear("img");
  imagen.width=imagen.height=480;
  imagen.loading="lazy";
  imagen.alt=alt;
  imagen.src="assets/img/"+archivo+".webp";
  return imagen;
}
// Navegación compacta y salida por teclado.
const menu=buscar("#menu"), abrir=buscar("#abrir");
function desplegar(visible){
  abrir.setAttribute("aria-expanded",String(visible));
  menu.classList.toggle("visible",visible);
}
abrir.onclick=()=>desplegar(!menu.classList.contains("visible"));
document.addEventListener("keydown",evento=>{
  if(evento.key==="Escape" && menu.classList.contains("visible")){
    desplegar(false);
    abrir.focus();
  }
});
document.addEventListener("click",e=>{if(!e.target.closest("header")) desplegar(false)});
document.addEventListener("focusin",e=>{if(!e.target.closest("header")) desplegar(false)});
// Teléfono, mapa y formulario. No se envía nada automáticamente.
document.querySelectorAll("[data-chat]").forEach(a=>a.href=chat("Hola, quisiera consultar por alimento para mi mascota."));
document.querySelectorAll("[data-tel]").forEach(a=>{
  a.href="tel:+"+datos.telefono;
  a.textContent="+"+datos.telefono.replace(/^(\d{3})(\d{4})(\d{4})$/,"$1 $2 $3");
});
if(buscar("#visita")){
  buscar("#direccion").textContent="Dirección: "+(datos.direccion||"por completar");
  buscar("#correo").append("Correo: ",datos.correo?enlace(datos.correo,"mailto:"+datos.correo):"por completar");
  buscar("#mapa").append(datos.mapa?enlace("Abrir mapa",datos.mapa):"Mapa por completar."," ",enlace("Pedir ubicación",chat("Hola, ¿me compartís la ubicación de la tienda?")));
}
if(buscar("#mensaje")) buscar("#mensaje").onsubmit=evento=>{
  evento.preventDefault();
  const formulario=new FormData(evento.target);
  const nombre=formulario.get("nombre").trim();
  const consulta=formulario.get("consulta").trim();
  if(!consulta){buscar("textarea").focus();return}
  location.href=chat("Hola"+(nombre?", soy "+nombre:"")+". "+consulta);
};
// El mismo arreglo de intervalos alimenta el reloj, el texto y los datos estructurados.
const dias=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const ingles=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const consecutivos=datos.dias.every((d,i)=>d===datos.dias[0]+i);
const jornada=consecutivos&&datos.dias.length>1?dias[datos.dias[0]]+" a "+dias[datos.dias.at(-1)].toLowerCase():datos.dias.map(d=>dias[d]).join(", ");
function hora(texto){
  const [h,m]=texto.split(":");
  return (Number(h)%12||12)+":"+m+(texto==="12:00"?" md.":Number(h)<12?" a. m.":" p. m.");
}
const horario=jornada+" · "+datos.turnos.map(t=>t.map(hora).join(" – ")).join(" y ");
document.querySelectorAll("[data-horas]").forEach(n=>n.textContent=horario);
if(buscar("[data-cierre]")){
  const cerrados=dias.filter((_,i)=>!datos.dias.includes(i)).map(d=>d+" cerrado.");
  if(datos.turnos.length===2) cerrados.unshift("Almuerzo de "+hora(datos.turnos[0][1])+" a "+hora(datos.turnos[1][0]));
  buscar("[data-cierre]").textContent=cerrados.join(" ");
}
// Convertir primero a la hora de Costa Rica, independientemente del huso del visitante.
const reloj=new Intl.DateTimeFormat("en-US",{timeZone:"America/Costa_Rica",weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function estaAbierto(fecha){
  const p=Object.fromEntries(reloj.formatToParts(fecha).map(x=>[x.type,x.value]));
  const ahora=p.hour+":"+p.minute;
  return datos.dias.includes(ingles.indexOf(p.weekday)) && datos.turnos.some(([inicio,fin])=>inicio<=ahora && ahora<fin);
}
function actualizar(){
  const abierto=estaAbierto(new Date());
  document.querySelectorAll("[data-estado]").forEach(n=>{
    n.textContent=abierto?"Abierto ahora":"Cerrado ahora";
    n.classList.toggle("abierto",abierto);
  });
}
actualizar();
setInterval(actualizar,10000);
document.addEventListener("visibilitychange",actualizar);
const ficha=buscar("#negocio")||crear("script");
ficha.type="application/ld+json";
ficha.id="negocio";
ficha.textContent=JSON.stringify({"@context":"https://schema.org","@type":"PetStore",name:datos.nombre,telephone:"+"+datos.telefono,
  address:{"@type":"PostalAddress",addressCountry:"CR",streetAddress:datos.direccion||undefined},email:datos.correo||undefined,
  openingHoursSpecification:datos.turnos.map(([opens,closes])=>({"@type":"OpeningHoursSpecification",dayOfWeek:datos.dias.map(i=>"https://schema.org/"+ingles[i]),opens,closes}))});
document.head.append(ficha);
// Cada combinación de producto y presentación tiene su propia cantidad.
const clave="mendez-lista-v3";
const opciones=new Map();
for(const producto of datos.marcas){
  for(const formato of Object.keys(producto.precios)){
    opciones.set(producto.id+"-"+formato,{nombre:producto.marca+" · "+animales[producto.mascota]+" · "+datos.formatos[formato],valor:producto.precios[formato],unidad:formato==="kg"?"kg":"sacos"});
  }
}
datos.otros.forEach(p=>opciones.set(p.id,{nombre:p.nombre,valor:p.precio,unidad:"unidades"}));
let lista={},temporizador;
function avisar(texto){
  clearTimeout(temporizador);
  buscar("#aviso").textContent=texto;
  temporizador=setTimeout(()=>buscar("#aviso").textContent="",3500);
}
function leer(){
  try{
    const guardado=JSON.parse(localStorage.getItem(clave)||"{}");
    lista=Object.fromEntries(Object.entries(guardado).filter(([id,n])=>opciones.has(id)&&Number.isInteger(n)&&n>0&&n<=999));
  }catch{lista={}}
  contar();
}
function contar(){
  buscar("#contador").textContent=Object.keys(lista).length;
  buscar(".lista").setAttribute("aria-label","Mi lista, "+Object.keys(lista).length+" productos");
}
function guardar(){
  contar();
  try{localStorage.setItem(clave,JSON.stringify(lista))}
  catch{avisar("No se pudo guardar. Consultá directamente por WhatsApp.")}
}
leer();
window.addEventListener("pageshow",()=>{leer();if(buscar("#seleccion")) mostrarLista()});
window.addEventListener("storage",()=>{leer();if(buscar("#seleccion")) mostrarLista()});
// El enlace y el botón siempre apuntan al formato que está visible.
function acciones(tarjeta){
  const monto=crear("div","","precio"),fila=crear("div","","fila");
  const agregar=crear("button","+ Mi lista","texto");
  const consultar=crear("a","WhatsApp","boton verde");
  fila.append(agregar,consultar);
  tarjeta.append(monto,fila);
  return id=>{
    const p=opciones.get(id);
    monto.textContent=precio(p.valor);
    consultar.href=chat("Hola, ¿me confirmás disponibilidad y precio de "+p.nombre+"?");
    consultar.setAttribute("aria-label","Consultar por WhatsApp: "+p.nombre);
    agregar.setAttribute("aria-label","Agregar a mi lista: "+p.nombre);
    agregar.onclick=()=>{
      lista[id]=Math.min((lista[id]||0)+1,999);
      avisar(p.nombre+" · En tu lista: "+lista[id]);
      guardar();
    };
  };
}
function tarjetaMarca(p,preferido){
  const tarjeta=crear("article"),etiqueta=crear("label","Presentación"),selector=crear("select");
  const imagen=crear("img"),nota=crear("p","","nota");
  imagen.width=imagen.height=480;
  imagen.loading="lazy";
  for(const f of Object.keys(p.precios)) selector.add(new Option(datos.formatos[f],f));
  if(preferido in p.precios)selector.value=preferido;
  etiqueta.append(selector);
  tarjeta.append(imagen,crear("span",animales[p.mascota]+" · "+p.gama,"tipo"),crear("h3",p.marca),etiqueta,nota);
  const seleccionar=acciones(tarjeta);
  function cambiar(){
    const f=selector.value,granel=f==="kg";
    const archivo=granel?"granel-"+p.mascota+"-kg":p.id+"-"+(p.fotoCompartida?"grande":f);
    imagen.src="assets/img/alimentos/"+archivo+".webp";
    imagen.alt=granel?(p.mascota==="ave"?"Semillas sueltas":"Croquetas sueltas")+" de referencia para "+animales[p.mascota].toLowerCase():"Empaque ilustrativo de "+p.marca+" para "+animales[p.mascota].toLowerCase();
    nota.textContent=granel?"Foto ilustrativa a granel. La mezcla puede variar.":p.fotoCompartida?"Una misma foto de referencia para ambos tamaños.":"Empaque de referencia. El peso y la fórmula pueden variar.";
    seleccionar(p.id+"-"+f);
  }
  selector.onchange=cambiar;
  cambiar();
  return tarjeta;
}
// Filtros combinables. Mostrar por bloques evita cargar todo el catálogo al inicio.
function normalizar(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}
const familia=parametros.get("familia");
if(buscar("#catalogo")){
  if(datos.familias[familia])location.replace("accesorios.html?familia="+encodeURIComponent(familia));
  const especie=buscar("#mascota"),gama=buscar("#gama"),formato=buscar("#formato"),campo=buscar("#buscar");
  Object.entries(animales).forEach(([id,n])=>especie.add(new Option(n,id)));
  new Set(datos.marcas.map(p=>p.gama)).forEach(g=>gama.add(new Option(g,g)));
  Object.entries(datos.formatos).forEach(([id,n])=>formato.add(new Option(n,id)));
  const inicial=(parametros.get("especie")||pagina).replace(/s$/,"");
  if(animales[inicial])especie.value=inicial;
  if(datos.formatos[parametros.get("formato")])formato.value=parametros.get("formato");
  const grilla=buscar("#productos"),mas=buscar("#mas");
  let filtrados=[];
  function ampliar(){
    const inicio=grilla.childElementCount;
    filtrados.slice(inicio,inicio+8).forEach(p=>grilla.append(tarjetaMarca(p,formato.value)));
    mas.hidden=grilla.childElementCount>=filtrados.length;
    buscar("#resultado").textContent=filtrados.length?grilla.childElementCount+" de "+filtrados.length+" opciones":"Sin coincidencias. Probá otra marca o limpiá los filtros.";
    if(inicio)grilla.children[inicio]?.querySelector("select").focus({preventScroll:true});
  }
  function filtrar(){
    filtrados=datos.marcas.filter(p=>(!especie.value||p.mascota===especie.value)&&(!gama.value||gama.value===p.gama)&&
      (!formato.value||formato.value in p.precios)&&normalizar(p.marca+(p.marca==="1st Choice"?" First Choice":"")+(p.marca==="Pro Plan"?" Purina Pro Plan":"")+(["Pro Plan","Cat Chow","Dog Chow","Friskies"].includes(p.marca)?" Purina":"")+(p.id==="semillas-a-granel-ave"?" alpiste mijo mezclas":"")).includes(normalizar(campo.value)));
    grilla.replaceChildren();
    ampliar();
  }
  mas.onclick=ampliar;
  buscar("#filtros").oninput=filtrar;
  buscar("#filtros").onsubmit=e=>e.preventDefault();
  buscar("#filtros").onreset=()=>setTimeout(filtrar,0);
  filtrar();
}
// Complementos de la versión anterior, agrupados para facilitar la búsqueda.
if(buscar("#familia")){
  const selector=buscar("#familia"),otros=buscar("#otros");
  Object.entries(datos.familias).forEach(([k,v])=>selector.add(new Option(v,k)));
  if(datos.familias[familia])selector.value=familia;
  selector.onchange=()=>{
    otros.replaceChildren();
    datos.otros.filter(p=>!selector.value||selector.value===p.grupo).forEach(p=>{
      const tarjeta=crear("article");
      tarjeta.append(foto(p.imagen,p.alt),crear("span",datos.familias[p.grupo],"tipo"),crear("h3",p.nombre),crear("p",p.detalle,"nota"));
      acciones(tarjeta)(p.id);
      otros.append(tarjeta);
    });
  };
  selector.onchange();
}
// Resumen editable y mensaje en texto plano, sin procesar pagos.
function prepararLista(){
  const enviar=buscar("#enviar");
  enviar.hidden=!Object.keys(lista).length;
  enviar.href=chat("Hola, ¿me confirmás precios y disponibilidad?\n"+Object.entries(lista).map(([id,n])=>"- "+opciones.get(id).nombre+" × "+n).join("\n"));
}
function mostrarLista(){
  const zona=buscar("#seleccion");
  zona.replaceChildren();
  if(!Object.keys(lista).length) zona.append(crear("p","Tu lista está vacía. Agregá productos desde el catálogo."));
  Object.entries(lista).forEach(([id,n])=>{
    const p=opciones.get(id),fila=crear("div","","fila"),cantidad=crear("input"),quitar=crear("button","Quitar","texto");
    const etiqueta=crear("label","Cantidad ("+p.unidad+")");
    cantidad.type="number";cantidad.min=1;cantidad.max=999;cantidad.value=n;
    cantidad.onchange=()=>{
      lista[id]=Math.min(999,Math.max(1,Math.round(Number(cantidad.value))));
      cantidad.value=lista[id];guardar();prepararLista();
    };
    quitar.onclick=()=>{delete lista[id];guardar();mostrarLista()};
    etiqueta.append(cantidad);
    fila.append(crear("strong",p.nombre),crear("span",precio(p.valor)),etiqueta,quitar);
    zona.append(fila);
  });
  prepararLista();
}
if(buscar("#seleccion"))mostrarLista();
