let num1=parseFloat(prompt("Enter number 1 : "));
let num2 = parseFloat(prompt("Enter number 2 : "));

let choice = prompt("Enter +/-/*//")

let result = 0;
if(choice=="+")
{
sum(num1,num2);
}
if(choice=="-")
{
sub(num1,num2);

}
if(choice=="*")
{
mul(num1,num2);
}
if(choice=="/")
{
div(num1,num2);
}





  function sum(num1,num2)
{
    result=num1+num2;
    document.write(`Sum = ${result} </br>`);
}  
function div(num1,num2)
{
    result=num1/num2;
    document.write(`Div = ${result} </br>`);
}  
 function mul(num1,num2)
{
    result=num1*num2;
    document.write(`Mul = ${result} </br>`);
}   
    function sub(num1,num2)
{
    result=num1-num2;
    document.write(`Sub = ${result} </br>`);
}






