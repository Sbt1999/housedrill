/**
- 8. Write a function called `peopleNameOfAllHouses` 
which returns an object with the key of the name of 
house and value will be all the people in the house 
in an array.

 */


import got from "./data-1_1.js";


function peopleNameOfAllHouses(got) {
    let result = got.houses.reduce((acc, curr) =>{
        // console.log(curr.name)
        const namesOnly = curr.people.map(person => person.name);

        acc[curr.name] = namesOnly;

        return acc;
    },{})
    return result;
}

console.log(peopleNameOfAllHouses(got))