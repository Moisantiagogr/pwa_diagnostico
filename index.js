 async function api() {
     const response = await fetch('https://pokeapi.co/api/v2/pokemon/17/')
     const data =await response.json()
     console.log(data.sprites.default);
     return data
}
api()

async function pokemon(id_p) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon${id_p}/`)
     const data = await response.json

     return data;

}