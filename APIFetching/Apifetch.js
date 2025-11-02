async function fetchData(){
    try{
        const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
        if(!response.ok){
            throw new Error("Could not able to locate resources");
        }
        const data = await response.json();
    } 
    catch(error){
        console.error(error);
    }
}
fetchData();