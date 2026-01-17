
function getUserInput(promptMessage,isnumber=false)
{
    const userInput = prompt(promptMessage);
    return isnumber ? parseFloat(userInput) : userInput;
}


function runBudgetTracker()
{
    const userName= getUserInput("Enter your name : ");
const income = getUserInput('Enter your total income : ',true);

let numberOfExpenses = getUserInput('How many expenses do you have ?',true);

if(isNaN(income)|| isNaN(numberOfExpenses) || income<=0 ||numberOfExpenses<0)
{
    console.log("Invalid output.Please enter valid numbers.");
}
else
{
    let totalExpenses = 0;

    for(let i = 1 ; i<=numberOfExpenses ; i++)
    {
        const expenses = [];
        let expense = parseFloat(prompt(`Enter expenses ${i} :`));
         
        if(isNaN(expense)|| expense<0)
        {
            console.log(`Invalid input for expense ${i},setting it 0$`);
            expense = 0 ;
        }
        expenses.push(expense);

        for(let i =0 ;i<expenses.length;i++)
        {
            totalExpenses+=expenses[i];
        }
        
    }


let tax = income * 0.1;
let netIncome =income-tax;

let balance =netIncome-totalExpenses;

let savings = balance*0.2;

let finalStatus =" ";

if(savings>=1000)
{
    finalStatus ="Excellent! You are saving well";
}

else if(savings>=500)
{
   finalStatus ="Good! You have a deccent savings ammount";
}

else if(savings>=100)
{
    finalStatus ="Needs improvement . Consider reducing expenses";
}

else
{
    finalStatus ="Critical!Your savings are too low";
}

let overSpendingMessage = ' ';
if(totalExpenses>income)
{
    overSpendingMessage ="Warning !!! you are spending more than your income ";
}



console.log("Personal Budget Tracker APP :");
console.log(`UserName : ${userName}`);
console.log(`Total income : ${income}`);
console.log(`Total Expenses : ${totalExpenses}`);
console.log(`Tax deducted 10% : ${tax}`);
console.log(`Net income after Tax : ${netIncome}`);
console.log(`Remaining Balance : ${balance}`);
console.log(`Savings 20%:  ${savings}`);
console.log(finalStatus);

if(overSpendingMessage)
{
    console.log(overSpendingMessage);
}

}

}

