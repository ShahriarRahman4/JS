let numOfwin = 0;
let numOflose= 0;

for(let i = 1 ;i<=5;i++)
{
    let guessNumber = parseInt(prompt("Enter a number from 1 to 5 : "));
    let randomNumber=Math.floor(Math.random()*5)+1;    
    if(guessNumber==randomNumber)
    {
        console.log("You have Won");
        numOfwin++;
    }
    else
    {
        console.log(`You have lost.Random number was ${randomNumber}`);
        numOflose++;
    }
}


document.write(`Total umber of won = ${numOfwin} <br>`);
document.write(`Total number of lost = ${numOflose} <br>`);

