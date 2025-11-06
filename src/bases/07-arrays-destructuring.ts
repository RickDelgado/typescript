const charactersNames = ['Goku', 'Vegeta', 'Trunks'];

const [, , p3] = charactersNames;

console.log({  p3 });


const returnsArray = () => {
    return ['ABC', 123] as const;
}

const [letters, numbers] = returnsArray();

console.log({ letters, numbers });

const useState = (name: string) => { 
    return [name,(value:string) => { console.log(value)}] as const;
}

const [value, setValue] = useState('Goku');

console.log({ value });
setValue("Vegueta");