import { heroes, Owner, type Hero } from "./data/heroes.data"

const getHeroById = (id:number): Hero | undefined=> {
    const hero = heroes.find((hero) => {
        return hero.id === id
    }); 

    return hero;
} 

const getHeroesByOwner = (owner:Owner): Hero[] => {
    const heroesByOwner = heroes.filter( (hero) => hero.owner === owner );
    return heroesByOwner;
}


console.log(getHeroById(1));

console.log(getHeroesByOwner(Owner.Marvel));