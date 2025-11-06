import type { GiphyRandomResponse } from "./data/giphy.respone";

const API_KEY: string = 'yjjyjsLNdGzbzrb3MUwXLDa7e3baxeYE';

const myRequest = fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);

const createImage = (url:string) => {
    const img = document.createElement('img');
    img.src = url;
    document.body.appendChild(img);
}

myRequest
    .then((response) => response.json())
    .then(({data}:GiphyRandomResponse) => {
        const imageUrl = data.images.original.url;
        createImage(imageUrl);

    })
    .catch((error) => {    
        console.error('Error', error);
    })