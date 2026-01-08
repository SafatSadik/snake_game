const play_board = document.querySelector(".play_board");
let scoreElement = document.querySelector(".score");
let highScoreElement = document.querySelector(".high_score");

const left_key = document.querySelector(".left_key")
const right_key = document.querySelector(".right_key")
const up_key = document.querySelector(".up_key")
const down_key = document.querySelector(".down_key")

let foodX,foodY;
let snakeX = 5, snakeY = 10;
let velocityX = 0;
let velocityY = 0;
let snakeBody = [];
let setIntervalId;
let score = 0;
let highScore = localStorage.getItem("high-score") || 0;
highScoreElement.innerText = `High Score : ${highScore}`;

function gameover(){
    clearInterval(setIntervalId);
    alert("Game Over! Press Ok to replay... ");
    location.reload();
}

function changeFoodPosition(){
    foodX = Math.floor(Math.random() * 30) +1;
    foodY = Math.floor(Math.random() * 30 ) +1 ;
}
function changeBigFoodPosition(){
    BigFoodX = Math.floor(Math.random() * 30)+1;
    BigFoodY = Math.floor(Math.random() * 30)+1;
}

function changeDirection(e){
    if(e.key === "ArrowUp" && velocityY != 1){
        velocityX = 0;
        velocityY = -1;
    }else if(e.key === "ArrowDown" && velocityY != -1){
        velocityX = 0;
        velocityY = 1;
    }else if(e.key === "ArrowLeft" && velocityX != 1){
        velocityX = -1;
        velocityY = 0;
    }else if(e.key === "ArrowRight" && velocityX != -1){
        velocityX = 1;
        velocityY = 0;
    }
}
function changeDirectionMobile(key){
    console.log(key)
    if(key === "up_key" && velocityY != 1){
        velocityX = 0;
        velocityY = -1;
    }else if(key === "down_key" && velocityY != -1){
        velocityX = 0;
        velocityY = 1;
    }else if(key === "left_key" && velocityX != 1){
        velocityX = -1;
        velocityY = 0;
    }else if(key === "right_key" && velocityX != -1){
        velocityX = 1;
        velocityY = 0;
    }
}
    let v = 0;
function game(){
    let htmlmarkup = `<div class="food" style="grid-area:${foodY}/${foodX};"></div>`;

    if(v == 5){
        htmlmarkup += `<div class="big_food" style="grid-area:${BigFoodY}/${BigFoodX};"></div>`
        setTimeout(() => {
            v = 0;
        }, 4000);
    }
    if(snakeX==BigFoodX && snakeY==BigFoodY){
        v = 0;
        changeBigFoodPosition()
        score += 5;
        snakeBody.push([1,1]);
        snakeBody.push([1,1]);
        snakeBody.push([1,1]);
        scoreElement.innerText = `Score : ${score}`;
        highScore = highScore <= score ? score : highScore;
        localStorage.setItem("high-score", highScore);
        highScoreElement.innerText = `High Score : ${highScore}`;
    }

    if(snakeX==foodX && snakeY==foodY){
        v+=1;
        console.log(v)
        snakeBody.push([1,1]);
        changeFoodPosition();
        score += 1;
        scoreElement.innerText = `Score : ${score}`;
        highScore = highScore <= score ? score : highScore;
        localStorage.setItem("high-score", highScore);
        highScoreElement.innerText = `High Score : ${highScore}`; 
    }

    for (let i = snakeBody.length -1 ; i > 0 ; i--) {
        snakeBody[i] = snakeBody[i - 1];                                //bujhini
    }

    snakeX += velocityX;
    snakeY += velocityY;
    snakeBody[0] = [snakeX, snakeY]; 
    
    if(snakeX < 0 || snakeX > 30 || snakeY < 0 || snakeY > 30){
        gameover();
    }

    for (let i = 0; i < snakeBody.length; i++) {
        htmlmarkup += `<div class="head" style="grid-area:${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`; 
        if(i !== 0 && snakeBody[0][0] == snakeBody[i][0] && snakeBody[0][1] == snakeBody[i][1]){
            gameover();
        }
    }

    play_board.innerHTML = htmlmarkup;
}

changeFoodPosition()
changeBigFoodPosition()
document.addEventListener("keydown", changeDirection);

left_key.addEventListener("click", () => changeDirectionMobile("left_key"));
right_key.addEventListener("click", () => changeDirectionMobile("right_key"));
up_key.addEventListener("click", () => changeDirectionMobile("up_key"));
down_key.addEventListener("click", () => changeDirectionMobile("down_key"));

// when i un comment this section the whole game bugs , before adding this part the game started the moment when i press any of my keyboard arrow keys , but after adding this buttons for mobile support the game starts automatically and both the keyboard keys nor the phon buttons work 

setIntervalId = setInterval(game, 125);