interface User {
    uid: string;
    username: string;
}


function greet(name: string): string {
    return `Hello, ${name}`;
} 

const greet2 =  (name: string): string => `Hello, ${name}`;

const message = greet('Delgado');
const message2 = greet2('Nava');
console.log(message, message2);

const getUser = (): User => ({   uid: 'ABC123', username: 'DelgadoNava' });

console.log(getUser());

const myNumnbers: number[] = [1, 2, 3, 4, 5];

// myNumnbers.forEach((n) => {
//     console.log({n});
// });

myNumnbers.forEach(console.log);