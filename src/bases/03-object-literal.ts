
interface Person {
    firstName : string;
    lastName  : string;
    age       : number;
    adddress  : PersonAddress;
}

interface PersonAddress {
    postalcode : number;
    city       : string;
}


const ironman:Person = { 
    firstName : "Tony",
    lastName  : "Stark",
    age       : 45,
    adddress : { 
        postalcode : 123456,
        city       : "New York"
    }
}

console.log( ironman );

// const spiderman = { ...ironman };
// const spiderman = structuredClone( ironman );
// spiderman.firstName = "Piter";
// spiderman.lastName  = "Parker";
// spiderman.age       = 21;
// spiderman.adddress.city = "New York City";
// spiderman.adddress.postalcode = 654321;

// console.log( ironman, spiderman );