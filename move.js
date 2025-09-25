
let boardsize=5;
let timer=0;
let kokopos={row:0,col:0};
let fruitpos={};
let interval;
function createboard(){
    let board=document.getElementById('game-board');
    board.innerText="";
    board.style.gridTemplateColumns=`repeat(${boardsize},60px)`;
    for(let r=0;r<boardsize;r++){
        for(let c=0;c<boardsize;c++){
            const cell=document.createElement('div');
            cell.classList.add("cell");
            cell.id=`cell-${r}-${c}`;
            board.appendChild(cell);
        }
    }
    placekoko(kokopos.row,kokopos.col);
    placefruit();
}
    function placekoko(row,col){
        document.querySelectorAll('.cell').forEach(cell =>cell.classList.remove("koko"));
        document.getElementById(`cell-${row}-${col}`).classList.add("koko");      
    }
    function placefruit(){
        document.querySelectorAll('.fruit').forEach(cell=>cell.classList.remove("fruit"));
        fruitpos.row=Math.floor(Math.random()*boardsize);
        fruitpos.col=Math.floor(Math.random()*boardsize);
        document.getElementById(`cell-${fruitpos.row}-${fruitpos.col}`).classList.add("fruit");
    }
    function startgame(){
        let inputval=parseInt(document.getElementById('grid-size').value);
        if(isNaN(inputval) || inputval<2 || inputval>20){
            alert("Enter a valid number between 2 and 20");
            return;
        }
    boardsize=inputval;
    kokopos={row:0,col:0};
    timer=0;
    clearInterval(interval);
    document.getElementById('timer').innerText='Time:0s'
    createboard();
    interval=setInterval( ()=>{
        timer++;
        document.getElementById('timer').innerText=`Time:${timer}s`;
    },1000)
}
document.addEventListener("keydown",(e)=>{
    let {row,col}=kokopos;
    if(e.key==="ArrowUp" && row>0)row--;
    if (e.key==="ArrowDown" && row<boardsize-1)row++;
    if(e.key==="ArrowLeft" && col>0)col--;
    if(e.key==="ArrowRight" && col<boardsize-1)col++;
    kokopos={row,col};
    placekoko(row,col);
    if(row===fruitpos.row && col===fruitpos.col){
        alert(`koko found his banana in ${timer}s`);
        clearInterval(interval);
    }
});