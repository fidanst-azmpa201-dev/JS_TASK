
const persons =[
    {
        id:1,
        firstname:"Dan",
        lastname:"Tiger",
        image:"url",
        birthday:"03/18/1990",
        gender:"male",
        hobbie:["Football","Reading"],
        nationality:"Switzerland",
        friends:[325330,325334],
        residemce:10041
    },
    {
         id: 2,
        firstname: "Fan",
        lastname: "Tiger",
        image: "url",
        birthday: "03.18.2005",
        gender: "male",
        hobbie: ["Football", "Reading"],
        nationality: "switzerland",
        friends: [325330, 325334],
        residence: 10041
    },
    {
        id: 3,
        firstname: "Frank",
        lastname: "Lion",
        image: "url",
        birthday: "10.05.1991",
        gender: "male",
        hobbie: ["walking", "basketball"],
        nationality: "syria",
        friends: ["", "", ""],
        residence: 10041
    },
    {
        id: 4,
        firstname: "Bilal",
        lastname: "Zakki",
        image: "url",
        birthday: "08.19.1999",
        gender: "female",
        hobbie: ["swimming", "walking"],
        nationality: "canda",
        friends: [325330, 325326],
        residence: 10012
    },
    {
        id: 10,
        firstname: "Omar",
        lastname: "Khaled",
        image: "url",
        birthday: "01.11.2001",
        gender: "male",
        hobbie: ["basketball", "swimming"],
        nationality: "jordan",
        friends: [],
        residence: 10041
  },
  {
    id: 11,
    firstname: "Maria",
    lastname: "Costa",
    image: "url",
    birthday: "02.24.1992",
    gender: "female",
    hobbie: ["traveling", "reading"],
    nationality: "portugal",
    friends: [325333],
    residence: 10025
  },
  {
    id: 12,
    firstname: "Eren",
    lastname: "Demir",
    image: "url",
    birthday: "05.10.1997",
    gender: "male",
    hobbie: ["gym", "movies"],
    nationality: "turkey",
    friends: [],
    residence: 10041
  },
  {
    id: 13,
    firstname: "Nora",
    lastname: "Schmidt",
    image: "url",
    birthday: "11.03.1989",
    gender: "female",
    hobbie: ["painting", "hiking"],
    nationality: "austria",
    friends: [325326, 325334],
    residence: 10010
  },
  {
    id: 14,
    firstname: "Hakim",
    lastname: "Rahman",
    image: "url",
    birthday: "03.03.1994",
    gender: "male",
    hobbie: ["football", "programming"],
    nationality: "morocco",
    friends: [],
    residence: 10014
  }
]

function findById(id)
{
    return persons.find(person => person.id ===id);
}
const personn=findById(1);
console.log(personn)

function findBygender(gender)
{
    return persons.filter(person => person.gender.toLowerCase()===gender.toLowerCase());
}
 

const person ={
    id: 15,
  firstname: "Melahet",
   lastname: "Eliyeva",
   image: "url",
   birthday: "03.03.1994",
    gender: "female",
    hobbie: ["english", "programming"],
   nationality: "morocco",
    friends: [],
   residence: 10029
 };
 const personEnd ={
    id: 16,
    firstname: "Ali",
    lastname: "Aliyev",
  image: "url",
  birthday: "03.11.1987",
  gender: "male",
   hobbie: ["swimming", "programming"],
   nationality: "usa",
    friends: [],
    residence: 10046
};

 persons.unshift(person);
 persons.push(personEnd);



 persons.splice(5, 3, 
     {id: 22, firstname: "Narmin", lastname: "Aliyev", gender: "male"},
     {id: 23, firstname: "Nazrin ", lastname: "Nagizade", gender: "female"},
     {id: 24, firstname: "Nihad", lastname: "Nihadli", gender: "male"}
 );

console.log(persons);

 






function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}


console.log(findMax([3, 7, 2, 9, 5]));


function findIndex(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) return i;
    }
    return -1; 
}


console.log(findIndex([3, 7, 2, 9, 5], 9)); 
console.log(findIndex([3, 7, 2, 9, 5], 10)); 


function findMin(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}
let a =findMin([3, 7, 2, 9, 5])

console.log( a); 


function sumArray(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}


console.log( sumArray([3, 7, 2, 9, 5])); 


function getFibonacci(n) {
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    let fi = [0, 1];
    for (let i = 2; i < n; i++) {
        fi[i] = fi[i - 1] + fi[i - 2];
    }
    return fi;
}


console.log( getFibonacci(7)); 


function isPalindrome(str) {
    for (let i = 0; i < str.length / 2; i++) {
        if (str[i] !== str[str.length - 1 - i]) return false;
    }
    return true;
}


console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 
