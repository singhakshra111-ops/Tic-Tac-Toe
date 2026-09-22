let button = document.querySelectorAll(".btns");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let resetButton = document.querySelector(".reset");
let newGame = document.querySelector(".new-btn");

let turn0 =true;
let count =0;

const winner =[[1,2,3], [1,4,7], [1,5,9], [2,5,8], [3,6,9], [4,5,6], [7,8,9], [3,5,7]];

const resetGame = () => {
  turn0 = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
}

button.forEach((btns) =>{
    btns.addEventListener("click" , () => {
        if (turn0) {
            btns.innerText= "O";
            turn0=false;
        }
        else {
            btns.innerText= "X"
            turn0 =true;
        }
        btns.disabled = true;
        checkWinner();
    })
})
const disabledButtons = () => {
    for(btns of button) {
        btns.disabled = true;
    }
}
const enableBoxes = () => {
    for(btns of button) {
        btns.disabled = false;
        btns.innerText="";
    }
}
const showWinner = (winner) => {
    msg.innerText=`congratulations ${winner} is the winner`;
    msgContainer.classList.remove("hide");
    disabledButtons();
}
const checkWinner = () => {
    for (let pattern of winner) {
        let pos1Val=button[pattern[0]-1].innerText;
        let pos2Val=button[pattern[1]-1].innerText;
        let pos3Val=button[pattern[2]-1].innerText;
        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Winner",pos1Val);
                showWinner(pos1Val);
            }
        }
    }
}
newGame.addEventListener("click", () => {
    resetGame();
});
resetButton.addEventListener("click", () => {
    resetGame();
});