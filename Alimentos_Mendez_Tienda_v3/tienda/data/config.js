/* Panel de edición. Guardá en UTF-8. El navegador lee estos datos sin servidor. */
"use strict";
// Teléfono internacional solo con dígitos. Los intervalos usan hora local de 24 horas.
window.TIENDA = {
 nombre: "Centro de Alimentos Mendez",
 telefono: "50660469991",
 direccion: "",
 correo: "",
 mapa: "",
 dias: [1,2,3,4,5,6], // Domingo es 0.
 turnos: [["08:00","12:00"],["13:00","17:00"]],
 formatos: {grande:"Saco grande", mediano:"Saco mediano", kg:"A granel por kg"},
 // Cada clave es una opción de consulta. Eliminá la clave si no la ofrecés.
 // null solicita cotización. Para publicar el precio, poné un número en colones.
 // fotoCompartida reutiliza la foto grande para el mediano.
 marcas: [
  { id: "super-perro-perro", marca: "Super Perro", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "propet-perro", marca: "ProPet", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "maxi-cat-gato", marca: "Maxi Cat", mascota: "gato", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: true },
  { id: "dogui-perro", marca: "Dogui", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "ascan-perro", marca: "Ascan", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "mimados-perro", marca: "Mimados", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "dog-chow-perro", marca: "Dog Chow", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "cat-chow-gato", marca: "Cat Chow", mascota: "gato", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "pedigree-perro", marca: "Pedigree", mascota: "perro", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "whiskas-gato", marca: "Whiskas", mascota: "gato", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "purina-perro", marca: "Purina Beneful", mascota: "perro", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "purina-gato", marca: "Purina ONE", mascota: "gato", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "1st-choice-perro", marca: "1st Choice", mascota: "perro", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "1st-choice-gato", marca: "1st Choice", mascota: "gato", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "friskies-gato", marca: "Friskies", mascota: "gato", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "pro-plan-perro", marca: "Pro Plan", mascota: "perro", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "pro-plan-gato", marca: "Pro Plan", mascota: "gato", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "nutrisource-perro", marca: "NutriSource", mascota: "perro", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "nutrisource-gato", marca: "NutriSource", mascota: "gato", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: true },
  { id: "taste-of-the-wild-perro", marca: "Taste of the Wild", mascota: "perro", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "taste-of-the-wild-gato", marca: "Taste of the Wild", mascota: "gato", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "royal-canin-perro", marca: "Royal Canin", mascota: "perro", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "royal-canin-gato", marca: "Royal Canin", mascota: "gato", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "hills-science-diet-perro", marca: "Hill's Science Diet", mascota: "perro", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "hills-science-diet-gato", marca: "Hill's Science Diet", mascota: "gato", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: true },
  { id: "red-kite-ave", marca: "Red Kite", mascota: "ave", gama: "Económica", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "semillas-a-granel-ave", marca: "Semillas a granel", mascota: "ave", gama: "Económica", precios: {"kg": null}, fotoCompartida: true },
  { id: "kaytee-ave", marca: "Kaytee", mascota: "ave", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "vitakraft-ave", marca: "Vitakraft", mascota: "ave", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "prestige-ave", marca: "Prestige · Versele-Laga", mascota: "ave", gama: "Intermedia", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "zupreem-ave", marca: "ZuPreem", mascota: "ave", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false },
  { id: "mazuri-ave", marca: "Mazuri", mascota: "ave", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: true },
  { id: "nutribird-ave", marca: "Nutribird · Versele-Laga", mascota: "ave", gama: "Premium", precios: {"grande": null, "mediano": null, "kg": null}, fotoCompartida: false }
 ],
 // Otras familias. Conservá los identificadores para respetar las listas guardadas.
 familias: {paseos:"Paseo",treats:"Bocadillos y premios",humedos:"Latas y saquitos",bano:"Baño y cuidado",diario:"Otros esenciales"},
 otros: [
  {"id": "correas", "nombre": "Correas", "imagen": "equipo", "detalle": "Indicá el largo, material o color que preferís.", "grupo": "paseos", "precio": null, "alt": "Correa, cadena y pechera de paseo"},
  {"id": "pecheras", "nombre": "Pecheras", "imagen": "pecheras", "detalle": "Compartí las medidas de cuello y pecho para consultar tallas.", "grupo": "paseos", "precio": null, "alt": "Perro con pechera en la nieve"},
  {"id": "collares", "nombre": "Collares", "imagen": "collares", "detalle": "Consultá tallas, materiales y colores.", "grupo": "paseos", "precio": null, "alt": "Perro con collar y correa"},
  {"id": "juguetes", "nombre": "Juguetes", "imagen": "esenciales", "detalle": "Pedí opciones para jugar según el tamaño de tu mascota.", "grupo": "diario", "precio": null, "alt": "Juguete de cuerda, cepillo, pelota y bolsas de paseo"},
  {"id": "higiene", "nombre": "Higiene y consumibles", "imagen": "aseo", "detalle": "Consultá por bolsas de paseo, limpieza y artículos de uso diario.", "grupo": "bano", "precio": null, "alt": "Champú y jabones para mascotas"},
  {"id": "comederos", "nombre": "Comederos y bebederos", "imagen": "esenciales", "detalle": "Contanos el tamaño y material que necesitás.", "grupo": "diario", "precio": null, "alt": "Juguete de cuerda, cepillo, pelota y bolsas de paseo"},
  {"id": "lata-perros", "nombre": "Alimento en lata para perros", "detalle": "Indicá el sabor y la presentación que preferís.", "grupo": "humedos", "imagen": "formatos", "precio": null, "alt": "Lata, saquito y bolsa de alimento para mascotas"},
  {"id": "saquito-perros", "nombre": "Alimento en saquito para perros", "detalle": "Indicá el sabor y la presentación que preferís.", "grupo": "humedos", "imagen": "formatos", "precio": null, "alt": "Lata, saquito y bolsa de alimento para mascotas"},
  {"id": "lata-gatos", "nombre": "Alimento en lata para gatos", "detalle": "Indicá el sabor y la presentación que preferís.", "grupo": "humedos", "imagen": "formatos", "precio": null, "alt": "Lata, saquito y bolsa de alimento para mascotas"},
  {"id": "saquito-gatos", "nombre": "Alimento en saquito para gatos", "detalle": "Indicá el sabor y la presentación que preferís.", "grupo": "humedos", "imagen": "formatos", "precio": null, "alt": "Lata, saquito y bolsa de alimento para mascotas"},
  {"id": "cadenas", "nombre": "Cadenitas de paseo", "detalle": "Preguntá por largos, grosores y tipos de cierre.", "grupo": "paseos", "imagen": "equipo", "precio": null, "alt": "Correa, cadena y pechera de paseo"},
  {"id": "champu", "nombre": "Champú antipulgas", "detalle": "Consultá las presentaciones disponibles.", "grupo": "bano", "imagen": "aseo", "precio": null, "alt": "Champú y jabones para mascotas"},
  {"id": "jabon", "nombre": "Jabones para mascotas", "detalle": "Consultá por tipo de jabón y tamaño de la barra.", "grupo": "bano", "imagen": "aseo", "precio": null, "alt": "Champú y jabones para mascotas"},
  {"id": "desparasitantes", "nombre": "Desparasitantes", "detalle": "Preguntá qué productos y presentaciones tenemos disponibles.", "grupo": "bano", "imagen": "aseo", "precio": null, "alt": "Champú y jabones para mascotas"},
  {"id": "treats-perros", "nombre": "Bocadillos y premios para perros", "detalle": "Galletas, huesitos y snacks para entrenar y consentir. Contanos el tamaño de tu perro.", "grupo": "treats", "imagen": "treats-perros", "precio": null, "alt": "Galletas para perro en el horno"},
  {"id": "treats-gatos", "nombre": "Bocadillos y premios para gatos", "detalle": "Snacks y galletitas para consentir a tu gato. Indicá el sabor que prefiere.", "grupo": "treats", "imagen": "treats-gatos", "precio": null, "alt": "Gato recibiendo un bocadillo"},
  {"id": "aves-premios", "nombre": "Premios y espigas para aves", "detalle": "Espigas de mijo y snacks para complementar la dieta de tu ave.", "grupo": "treats", "imagen": "aves-semillas", "precio": null, "alt": "Periquito comiendo semillas"}
 ]
};
