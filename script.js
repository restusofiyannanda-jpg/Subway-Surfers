const player = document.getElementById("player");
const game = document.getElementById("game");
const scoreText = document.getElementById("score");

let lanes = [];
let currentLane = 1;
let score = 0;
let isJumping = false;
let isSliding = false;

function setupLanes(){
  let w = window.innerWidth;
  lanes = [w*0.2, w*0.5-30, w*0.8-60];
  player.style.left = lanes[currentLane]+"px";
}
setupLanes();
window.onresize = setupLanes;

// TOUCH CONTROL
let startX = 0;
let startY = 0;

document.addEventListener("touchstart", e=>{
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

document.addEventListener("touchend", e=>{
  let dx = e.changedTouches[0].clientX - startX;
  let dy = e.changedTouches[0].clientY - startY;

  if(Math.abs(dx) > Math.abs(dy)){
    if(dx > 30 && currentLane < 2){
      currentLane++;
      player.style.left = lanes[currentLane]+"px";
    }
    if(dx < -30 && currentLane > 0){
      currentLane--;
      player.style.left = lanes[currentLane]+"px";
    }
  }else{
    if(dy < -30 && !isJumping){
      jump();
    }
    if(dy > 30 && !isSliding){
      slide();
    }
  }
});

function jump(){
  isJumping = true;
  let height = 0;

  let up = setInterval(()=>{
    if(height >= 120){
      clearInterval(up);
      let down = setInterval(()=>{
        if(height <= 0){
          clearInterval(down);
          isJumping = false;
        }
        height -= 6;
        player.style.bottom = 80 + height + "px";
      },20);
    }
    height += 6;
    player.style.bottom = 80 + height + "px";
  },20);
}

function slide(){
  isSliding = true;
  player.style.height = "30px";
  player.style.background = "cyan";

  setTimeout(()=>{
    player.style.height = "60px";
    player.style.background = "lime";
    isSliding = false;
  },600);
}

function createObstacle(){
  const obs = document.createElement("div");
  obs.classList.add("obstacle");

  let lane = Math.floor(Math.random()*3);
  obs.style.left = lanes[lane]+"px";

  // Random tipe obstacle
  let type = Math.random() < 0.5 ? "low" : "high";

  if(type === "high"){
    obs.style.height = "100px";
    obs.style.bottom = "80px";
  } else {
    obs.style.height = "60px";
    obs.style.bottom = "80px";
  }

  game.appendChild(obs);

  let top = -120;

  let move = setInterval(()=>{
    top += 6;
    obs.style.top = top+"px";

    if(top > window.innerHeight){
      obs.remove();
      clearInterval(move);
    }

    // COLLISION
    if(lane === currentLane){

      let playerTop = window.innerHeight - 140;

      if(type === "low"){
        if(top > playerTop && top < playerTop+60 && !isJumping){
          gameOver();
        }
      }

      if(type === "high"){
        if(top > playerTop && top < playerTop+100 && !isSliding){
          gameOver();
        }
      }
    }

  },20);
}

function gameOver(){
  alert("Game Over! Score: "+score);
  location.reload();
}

setInterval(createObstacle,1200);

setInterval(()=>{
  score++;
  scoreText.innerText="Score: "+score;
},100);
