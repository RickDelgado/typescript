
const myPromise = new Promise<number>( (resolve, reject) => {
    setTimeout( () => {
        // resolve(100);
        reject('No tengo dinero');
    }, 2000 );
})


myPromise.then( 
    (myMoney) => {
        console.log(`Tengo mi dinero ${myMoney}`); 
    }).catch(
        (error) => {
            console.warn(error);
        }
    ).finally( () => {
        console.log('ok');
    } );