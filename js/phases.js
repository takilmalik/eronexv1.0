const Phases = {

  phase1() {
    Game.goTo("PHASE2");
  },

  phase2() {

    const app = document.getElementById("app");

    const size = 15;
    const sequence = ["▲","■","●","✚"]; // sadece 4 sembol
    const symbolCount = sequence.length;

    let currentSymbolIndex = 0;
    let player = { x: 1, y: 1 };

    let timeLeft = 45;
    let timerInterval;

    /* ===== DFS MAZE ===== */

    const maze = Array.from({length:size},()=>Array(size).fill(1));

    function carve(x,y){
      const dirs=[[0,-2],[0,2],[-2,0],[2,0]]
        .sort(()=>Math.random()-0.5);

      for(const [dx,dy] of dirs){
        const nx=x+dx, ny=y+dy;
        if(ny>0 && ny<size-1 && nx>0 && nx<size-1 && maze[ny][nx]===1){
          maze[ny][nx]=0;
          maze[y+dy/2][x+dx/2]=0;
          carve(nx,ny);
        }
      }
    }

    maze[1][1]=0;
    carve(1,1);

    // extra yollar
    for(let i=0;i<20;i++){
      const x=Math.floor(Math.random()*(size-2))+1;
      const y=Math.floor(Math.random()*(size-2))+1;
      maze[y][x]=0;
    }

    /* ===== SEMBOL YERLEŞTİR (UZAKLIKLI) ===== */

    let placedPositions = [];

    function isFarEnough(x,y){
      return placedPositions.every(pos =>
        Math.abs(pos.x-x)+Math.abs(pos.y-y) > 5
      );
    }

    let placed=0;

    while(placed<symbolCount){
      const x=Math.floor(Math.random()*(size-2))+1;
      const y=Math.floor(Math.random()*(size-2))+1;

      if(maze[y][x]===0 && !(x===1&&y===1) && isFarEnough(x,y)){
        maze[y][x]=sequence[placed];
        placedPositions.push({x,y});
        placed++;
      }
    }

    app.innerHTML=`
      <h1>ERONEX</h1>
      <div class="symbol-bar">
        ${sequence.map(s=>`<span class="symbol">${s}</span>`).join("")}
      </div>
      <div class="timer">Süre: <span id="time">${timeLeft}</span>s</div>
      <div class="maze-grid"
        style="grid-template-columns: repeat(${size},1fr);">
      </div>
    `;

    const grid=document.querySelector(".maze-grid");
    const symbolEls=document.querySelectorAll(".symbol");
    const timeEl=document.getElementById("time");

    /* ===== TIMER ===== */

    timerInterval = setInterval(()=>{
      timeLeft--;
      timeEl.innerText=timeLeft;
      if(timeLeft<=0){
        clearInterval(timerInterval);
        Game.goTo("GAMEOVER");
      }
    },1000);

    function hideSymbols(){
      symbolEls.forEach(el=>el.style.opacity="0.2");
    }

    function showAllSymbols(){
      symbolEls.forEach(el=>{
        el.style.opacity="1";
        el.style.color="#fff";
        el.style.textShadow="none";
      });
    }

    function revealSymbol(i){
      symbolEls[i].style.opacity="1";
      symbolEls[i].style.color="#00e5ff";
      symbolEls[i].style.textShadow="0 0 10px #00e5ff";
    }

    setTimeout(hideSymbols,5000);

    function render(){
      grid.innerHTML="";
      for(let y=0;y<size;y++){
        for(let x=0;x<size;x++){
          const cell=document.createElement("div");
          cell.classList.add("maze-cell");

          if(maze[y][x]===1) cell.classList.add("wall");

          if(typeof maze[y][x]==="string"){
            cell.innerText=maze[y][x];
          }

          if(player.x===x && player.y===y){
            cell.classList.add("player");
          }

          grid.appendChild(cell);
        }
      }
    }

    function tryMove(nx,ny){

      if(nx<0||ny<0||nx>=size||ny>=size) return;
      if(maze[ny][nx]===1) return;

      player={x:nx,y:ny};

      if(typeof maze[ny][nx]==="string"){

        if(maze[ny][nx]===sequence[currentSymbolIndex]){

          revealSymbol(currentSymbolIndex);
          currentSymbolIndex++;
          maze[ny][nx]=0;

          if(currentSymbolIndex===sequence.length){
            clearInterval(timerInterval);
            Game.addScore(600);
            setTimeout(()=>Game.goTo("RESULT"),1000);
          }

        } else {
          // 🔥 YANLIŞTA SEMBOLLER GERİ GELSİN
          currentSymbolIndex=0;
          showAllSymbols();
          setTimeout(hideSymbols,3000);
        }
      }

      render();
    }

    /* ===== CONTINUOUS DRAG SYSTEM ===== */

    let dragging=false;

    grid.addEventListener("pointerdown",(e)=>{
      dragging=true;
      moveByPointer(e);
    });

    window.addEventListener("pointerup",()=>{
      dragging=false;
    });

    window.addEventListener("pointermove",(e)=>{
      if(!dragging) return;
      moveByPointer(e);
    });

    function moveByPointer(e){
      const rect=grid.getBoundingClientRect();
      const cellSize=rect.width/size;

      const x=Math.floor((e.clientX-rect.left)/cellSize);
      const y=Math.floor((e.clientY-rect.top)/cellSize);

      const dx=Math.abs(x-player.x);
      const dy=Math.abs(y-player.y);

      if(dx+dy===1){
        tryMove(x,y);
      }
    }

    render();
  }

};