const emojis=['👻','🎃','🤖','👽','🤡','👺'];
let cards=[...emojis,...emojis];
cards=cards.sort(()=>Math.random()-0.5);

const gameBoard=document.getElementById('game-board');

// 1.Creating 12  cards dynamically 
cards.forEach((emoji,index)=>{
    const card=document.createElement("div");
    card.classList.add("card");
    card.innerHTML=`
    <div class="card-inner" data-index="${index}">
        <div class="card-front"></div>
        <div class="card-back">${emoji}</div>
    </div>
    `;
    gameBoard.appendChild(card);
})

// 2.Game Logic
let startTime;
let timerInterval;
let gameStarted=false;
let matchedCount=0;
let totalPairs=6;
const timerDisplay=document.getElementById("timer");

function formatTime(ms){
    let totalSeconds=Math.floor(ms/1000);
    let minutes=String(Math.floor(totalSeconds/60)).padStart(2,'0');
    let seconds=String(totalSeconds%60).padStart(2,'0');
    let milliSeconds=String(Math.floor((ms%1000)/10)).padStart(2,'0');
    return `${minutes}:${seconds}:${milliSeconds}`;
}

function startTimer() {
  startTime = Date.now(); 
  timerInterval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    timerDisplay.textContent = formatTime(elapsed);
  }, 10); 
}

function stopTimer() {
  clearInterval(timerInterval);
}


let flippedCards=[];
let lockBoard=false;
gameBoard.addEventListener("click",(e)=>{
    const clicked=e.target.closest('.card');
    if(!clicked || lockBoard || clicked.classList.contains('flip')) return;

    clicked.classList.add('flip');
    flippedCards.push(clicked);
    if(!gameStarted){
        gameStarted=true;
        startTimer();
    }
    

    if(flippedCards.length===2){
        const [first,second]=flippedCards;
        const emoji1=first.querySelector('.card-back').textContent;
        const emoji2=second.querySelector('.card-back').textContent;
        
        if(emoji1===emoji2){
            first.classList.add('matched');
            second.classList.add('matched');
            matchedCount++;
            flippedCards=[];
            if(matchedCount===totalPairs){
                stopTimer();
                checkWin();
            }
        }
        else {
            lockBoard=true;
            setTimeout(()=>{
                first.classList.remove('flip');
                second.classList.remove('flip');
                flippedCards=[];
                lockBoard=false;
            },1000);
        }
    }
});

function checkWin() {
    const elapsed = Date.now() - startTime;
    const formattedTime = formatTime(elapsed);

    // Get old best time
    const best = localStorage.getItem("bestTime");
    const bestTime = best ? Number(best) : Infinity;

    // Save new best if better
    if (elapsed < bestTime) {
      localStorage.setItem("bestTime", elapsed);
    }

    // Show popup
    document.getElementById("popup").classList.remove("hidden");
    document.getElementById("final-time").textContent = "Your Time: " + formattedTime;
    document.getElementById("best-time").textContent ="Best Time: " + formatTime(Math.min(elapsed, bestTime));
}
function restartGame() {
  document.getElementById("popup").classList.add("hidden");
  location.reload(); 
}


