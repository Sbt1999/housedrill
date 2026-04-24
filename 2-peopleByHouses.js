/**
 2. Write a function called `peopleByHouses` which counts the total number of people in different houses in the `got` variable defined in `data.js` file.
 */

import got from "./data-1_1.js";


function peopleByHouses(got) {
    let result = got.houses.reduce((acc, curr) =>{
        // console.log(curr.name)
        // const namesOnly = curr.people.map(person => person.name);

        acc[curr.name] = curr.people.length;

        return acc;
    },{})
    return result;
}

console.log(peopleByHouses(got))
