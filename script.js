let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset_btn");
let container = document.querySelector(".container");
let message = document.querySelector("#msg");
let turnX = true;
let count = 0;
let winner = "" ;
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [3,4,5],
    [6,7,8],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("Box was clicked");
        if(turnX){
            box.innerText = "X";
            turnX = false;
            box.style.backgroundColor = "#ccd5ae";
            box.style.border = "none";
        }
        else{
            box.innerText = "O";
            turnX = true;
            box.style.backgroundColor = "#ccd5ae";
            box.style.border = "none";
        }
        box.disabled = true;
        checkwinner();
        console.log(count);
    });
});

const showWinner = (winner)=>{
    message.innerText = `GAME OVER...  Player ${winner} wins !!!`;
    message.classList.remove("hide");
    disablegame();
}
const noWinner = ()=>{
    message.innerText = "OOPs No Winners. Try Again...";
    message.classList.remove("hide");
    disablegame();
}
const disablegame = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};
const enablegame = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
        message.classList.add("hide");
        box.style.backgroundColor = "#e9edc9";
        box.style.border = "1px solid black";
    }
}

const checkwinner = ()=>{
    for( let pattern of winPatterns){
        
        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3 = boxes[pattern[2]].innerText;
        
        if(posVal1 != "" && posVal2 != "" && posVal3 != ""){
            if(posVal1 === posVal2 && posVal2 === posVal3){
                console.log("winner",posVal1);
                boxes[pattern[0]].style.border = "4px solid red";
                boxes[pattern[1]].style.border = "4px solid red";
                boxes[pattern[2]].style.border = "4px solid red";
                winner = posVal1;
                showWinner(winner);
            }
        }
    }
    count++;
    if(count == 9 && winner ==""){
            noWinner();
    }

 } 


const resetGame = ()=>{
    turnX = true;
    enablegame();
}

resetBtn.addEventListener("click",()=>{
    resetGame();
});