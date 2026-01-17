console.clear();

function highestScore(scores)
{
    let max = scores[0];
    for(let i=1 ;i<scores.length;i++)
    {
        if(max<scores[i])
        {
            max=scores[i];
        }
    }

    return max;
    
}


let scores = [20,1,45,22,122,30];


let maxValue=highestScore(scores);


console.log(maxValue);
