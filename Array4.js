let size = parseInt(prompt("Enter size of the Array : "));
let num = new Array(size);
let sum = 0 ;
for(let i = 0 ;i<size ;i++)
{
    num[i]=parseInt(prompt(`Enter number ${i+1} :`));
    sum=sum+num[i];
}

for(let i = 0 ;i<size ;i++)
{
    console.log(num[i]);
}


console.log(`Sum = ${sum}`);

