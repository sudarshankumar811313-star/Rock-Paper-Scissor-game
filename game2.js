let compCount=0;
let userCount=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const newScore=document.querySelector("#user-score");
const compnewScore=document.querySelector("#comp-score");

const genCompChoice=()=>{
const options=["Rock","Paper","Scissor"];
const randIdx=Math.floor(Math.random()*3);
return options[randIdx];
};

const showWinner=(userWin)=>{
if(userWin===true){
  console.log("you win");
  msg.innerText="You win!"
  userCount++;
  newScore.innerText=`${userCount}`;
}else{
  console.log("comp win");
  msg.innerText="Comp win!"
  compCount++;
  compnewScore.innerText=`${compCount}`;
}

};

const drawGame=()=>{
console.log("Match is draw");
msg.innerText="Match draw, Play again"
};

const playGame = (userChoice) => {
    console.log("user choice is",userChoice);
  const compChoice=genCompChoice();
  console.log("comp choice is",compChoice);
 if(compChoice===userChoice){
    drawGame();
 }else{
  let userWin=true;
  if(userChoice==="Rock"){
    // compChoice will be Scissor or paper
    userWin=compChoice==="Scissor"?true:false;
  }
  else if(userChoice==="Paper"){
    // compChoice will be Scissor or Rock
    userWin=compChoice==="Scissor"?false:true;
  }
  else if(userChoice==="Scissor"){
    userWin=compChoice==="Paper"?true:false;
  }
  showWinner(userWin);
}
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
 const userChoice=choice.getAttribute("id");
 playGame(userChoice);
    });
});
