const BASE_URL = "https://jsonplaceholder" + ".typicode.com";
export async function fetchData(endpoint){
    const response = await fetch(BASE_URL + endpoint);
    if(!response.ok){
        throw new Error("HTTP Error:" + response.status);
            
    }
    return await response.json();
}
