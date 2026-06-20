const rock = document.getElementById(`rock`);
const paper = document.getElementById(`paper`);
const scissors = document.getElementById(`scissors`);
const ties = document.getElementById(`tcounter`);
const wins = document.getElementById(`wcounter`);
const loses = document.getElementById(`lcounter`);
const outcome = document.getElementById(`outcome`);
const player = document.getElementById(`player`);
const computer = document.getElementById(`computer`);
let tcount = 0;
let wcount = 0;
let lcount = 0;
const choices = ["rock", "paper", "scissors"];

function game(playerchoice) {
const computerChoice = choices[Math.floor(Math.random()*3)];

    let result;
    outcome.classList.remove(`tie`,`win`,`lose`);
      
     if(playerchoice===computerChoice){
       outcome.textContent = "IT'S A TIE";
        outcome.classList.add(`tie`);
        tcount++;
        ties.textContent=`ties: ${tcount}`;
     }
     else{
           switch (playerchoice) {
            case "rock":
                result = computerChoice==="scissors" ? "YOU WIN" : "YOU LOSE";
                break;
        
            case "paper":
                result = computerChoice==="rock" ? "YOU WIN" : "YOU LOSE";
                break;

            case "scissors":
                result = computerChoice==="paper" ? "YOU WIN" : "YOU LOSE";
                break;
            }
          outcome.textContent=result;
       
         if(result==="YOU WIN"){
         outcome.classList.add(`win`);
         wcount++;
         wins.textContent = `wins: ${wcount}`;
         }

         else{
         outcome.classList.add(`lose`);
         lcount++;
         loses.textContent = `loses: ${lcount}`;
         } 

        }      
        
      player.textContent = `PLAYER: ${playerchoice}`;
      computer.textContent = `COMPUTER: ${computerChoice}`;
    }

 rock.onclick = ()=> game('rock');
 paper.onclick = ()=> game('paper');
 scissors.onclick = ()=> game('scissors');