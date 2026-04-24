import got from "./data-1_1.js";

// console.log(got.houses[0].name);
function countAllPeople(got) {


//   console.log(got.houses[1].people);
  let result = got.houses.reduce((acc, curr) => {
    // console.log(curr.people);
    return acc + curr.people.length;
    
  },0)
  return result;
  // your code goes here
}

console.log(countAllPeople(got));