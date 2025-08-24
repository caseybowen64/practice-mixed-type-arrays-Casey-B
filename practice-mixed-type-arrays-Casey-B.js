//creating a complex, mixed array for a user profile
let userArray = ["clbowen", 30, true, {city: "St. Louis"}, ["soccer", "piano"]];
console.log(userArray);

//accessing indices in array
console.log(userArray[0]);
console.log(userArray[4][1]);

//changing parts of the array
userArray[1] = 31;
console.log(userArray[1]);
userArray[4][2] = "cooking";
console.log(userArray[4][2]);

//printing our changes
console.log(userArray);