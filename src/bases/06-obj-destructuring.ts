const person = {
    name: 'Tony',
    age: 45,
    clave: 'Ironman'
};

const { name, age, clave } = person;

console.log(name, age, clave);

interface Hero {
    name: string;
    age: number;
    clave: string;
    power?: string;
}   


const useContext = ({ name, age, clave, power }: Hero) => {
    return {
        claveName: clave,
        user: {
            name,
            age
        },
        power
    }
}

const { 
    claveName, 
    user: { name: userName, age: userAge },
    power 
} = useContext(person);

console.log(claveName, userName, userAge, power);