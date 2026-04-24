/**

- 4. Write a function called `nameWithS` which returns 
a array of names of all the people in `got` variable 
whose name includes `s` or `S`.
 */

import got from "./data-1_1.js";


function nameWithS(got) {
  let result = got.houses.reduce((acc, curr) =>{
    const names = curr.people.map(person => person.name);

    const filtered = names.filter(name => name.
        toLowerCase().includes('s'));
    
        acc.push(...filtered);

    return acc;
  },[])
  return result;
}

console.log(nameWithS(got))