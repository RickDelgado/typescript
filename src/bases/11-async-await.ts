import type { GiphyRandomResponse } from "./data/giphy.respone";

const API_KEY: string = 'yjjyjsLNdGzbzrb3MUwXLDa7e3baxeYE';



const createImage = (url:string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.appendChild(img);
}

const getRandomGifUrl = async() => {

   const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);

    const {data}:GiphyRandomResponse = await response.json();

    return data.images.original.url;

}

getRandomGifUrl()
    .catch((error) => {
        console.error('Error', error);
    });


