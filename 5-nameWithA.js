/*

- 5. Write a function called `nameWithA` which returns a
 array of names of all the people in `got` variable 
 whose name includes `a` or `A`.
*/


import got from "./data-1_1.js";


function nameWithA(got) {
  let result = got.houses.reduce((acc, curr) =>{
    const names = curr.people.map(person => person.name);

    const filtered = names.filter(name => name.
        toLowerCase().includes('a'));
    
        acc.push(...filtered);

    return acc;
  },[])
  return result;
}

console.log(nameWithA(got))