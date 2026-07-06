
async function obtenerClima() {
  const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/bulbasaur");
  // console.log(respuesta);
   const datos = await respuesta.json();
   console.log(datos.name, datos.id , datos.height, datos.weight, datos.types [0].type.name, datos.stats[4], datos.abilities);
}
obtenerClima();