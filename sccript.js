'use strict'

let arr = ['a', 'b', 'c', 'd', 'e'];

//simple array methods 
//SLICE 
console.log(arr.slice(2));
console.log(arr.slice(2, 4)); //onde começa e termina 
console.log(arr.slice(-2)); //os dois ultimos 
console.log(arr.slice(1, -2));
console.log(arr.slice()); //shallow copy 
console.log([...arr]); //shallow copy 

//SPLICE (mutates the original array instead of creating a new one)
console.log(arr.splice(2));
arr.splice(-1);
console.log(arr);

//REVERSE (mutates the original array)
arr = ['a', 'b', 'c', 'd', 'e'];
const arr2 = ['j', 'i', 'h', 'g', 'f'];
console.log(arr2.reverse());

//CONCAT 
const letters = arr.concat(arr2);
console.log(letters);
console.log([...arr,...arr2]); //same result (does not mutate the involved arrays)

//JOIN 
console.log(letters.join('-'));

//AT METHOD
let arr3 = [23, 11, 64];
console.log(arr3[0]);
console.log(arr3.at(0));
console.log(arr3.at(-1)); //the last element of the array 


//forEach
const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

for(const movement of movements){
    if(movement > 0) {
        console.log(`You deposited ${movement}`);
    } else {
        console.log(`You withdrw ${Math.abs(movement)}`);
    }
}

movements.forEach(function(movement){ //anonymous fucntion(without a name)
    if(movement > 0) {
        console.log(`You deposited ${movement}`);
    } else {
        console.log(`You withdrw ${Math.abs(movement)}`);
    }
})

for(const [i, movement] of movements.entries()){ //contains the index and the values itself (first value is the index)
    if(movement > 0) {
        console.log(`Movement ${i + 1}: You deposited ${movement}`);
    } else {
        console.log(`Movement ${i + 1}: You withdrw ${Math.abs(movement)}`);
    }
}

movements.forEach(function(movement, i, arr){ //anonymous fucntion(without a name) the array use is optional, and the value comes first 
    if(movement > 0) {
        console.log(`Movement: ${i+1} You deposited ${movement}`);
    } else {
        console.log(`Movement: ${i+1} You withdrw ${Math.abs(movement)}`);
    }
})
//the continue and break loops dont work in forEach loop at all 


