console.log('Start');

const promise = new Promise((resolve) => {
    console.log('Inside executor');
    resolve('Fulfilled');
});

console.log(promise);

promise.then((value) => {
    console.log(value);
});

console.log('End');