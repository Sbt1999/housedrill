/**
- 3. Write a function called `everyone` which returns a 
array of names of all the people in `got` variable.
 */


import got from "./data-1_1.js";


function everyone(got) {
  let result = got.houses.reduce((acc, curr) =>{
    const names = curr.people.map(person => person.name);
    acc.push(...names);
    return acc;
  },[])
  return result;
}

console.log(everyone(got))