let heading3 = document.createElement("h1");
let text = document.createTextNode("This is heading 3");
heading3.appendChild(text);

let myDiv =document.getElementById("my-div");
myDiv.appendChild(heading3);



let heading2=document.getElementsByTagName("h1")[1];
myDiv.removeChild(heading2); 


let heading0=document.createElement("h1");
let text0=document.createTextNode("This is heading 0");
heading0.appendChild(text0);

let heading1=document.getElementsByTagName("h1")[0];
myDiv.insertBefore(heading0,heading1);