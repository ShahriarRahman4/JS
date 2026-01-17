const data = require("./friends_data.json");
// //console.log(data);
// // data.friends[0].name="abir";
// //delete
// console.log(data.friends[0].name);

// const data =require('./students_data.json')
// console.log(data.students[1].language[0])


for(x in data )
{
    console.log(x);
    console.log(data[x]);
}