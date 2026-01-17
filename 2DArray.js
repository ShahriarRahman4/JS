function highestRunScorer(playersInfo)
{
    let highestScorer = playersInfo[0][0];
    let highestScore  = playersInfo[0][1];

    for(let i = 1 ; i<playersInfo.length ;i++ )
    {
        highestScore=playersInfo[i][1];
        highestScorer=playersInfo[i][0];
    }
     return highestScorer;

}

let playersInfo = [

    ["Ashraful",95],
    ["Mizan",25],
    ["Ralib",45],
    ["lu",105],



];

let name = highestRunScorer(playersInfo);
console.log(name);
