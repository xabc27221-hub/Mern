async function fetchData(){
    try{
        const pokemon = document.getElementById("pokemon").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        if(!response.ok){
            throw new Error("Could not able to locate resources");
        }
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const imgele = document.getElementById("pokemonSprite");

        imgele.src=pokemonSprite;
        imgele.style.display = "block";
    } 
    catch(error){
        console.error(error);
    }
}
fetchData();