const favouriteCities = ["CDMX","Seoul","Tokyo","London"];
console.log(favouriteCities);
favouriteCities.forEach((city,index) => {
    console.log(`City #${index}: ${city}`);
});

for(const city of favouriteCities){
    console.log(city.toUpperCase());
}

const profile ={
    name : "Jocelin",
    age : 32,
    isMentor : true,
}
for (const key in profile){
    console.log("key",key)
    console.log(`profile[${key}] : val =`,profile[key]);
}
const students = [
       { name: "Ana", level: 1 },
     { name: "Leo", level: 2 },
     { name: "Mia", level: 1 }
];

students.forEach((student) => {
    if (student.level === 1) {
        console.log(student);
    }
});