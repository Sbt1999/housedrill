/**

6. Write a function called `surnameWithS` which returns
a array of names of all the people in `got` variable 
whoes surname is starting with `S`(capital s).
 */


import got from "./data-1_1.js";


function surnameWithS(got) {

    let result = got.houses.reduce((acc, curr) =>{

        let names = curr.people.map(person => person.name);

    
            let filtered = names.filter(fullName => {
            let parts = fullName.split(" "); 
            let surname = parts[parts.length - 1]; 
            
           
            return surname.startsWith("S"); 
        });
   

        acc.push(...filtered);

        return acc;
    },[])

  return result;
}

console.log(surnameWithS(got))