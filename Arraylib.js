let names = ["Rifat","Shifat","Atik","Lam","Antor"];
console.log(names);


names.shift();//Remove from front
console.log(names);


names.unshift("Abir");//Add from front
console.log(names);


names.splice(2,0,"Rahim","Karim");
console.log(names);//2=index,0=remove,str1,str2=add;

names.splice(2,2);
console.log(names);


let newArray =names.slice(1);
console.log(newArray);


let sortedNames = names.sort();
console.log(sortedNames); 


let RevSort = names.reverse();
console.log(RevSort);




let numbers = [20,5,30,12,40,1];

numbers.sort(function(a,b)
{
    return a-b;//b-a for reverse
});

console.log(numbers);