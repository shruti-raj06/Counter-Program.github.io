const programtitle = document.querySelector('#title');
let curvalve=0;

const btnDecrease = document.querySelector('#decrease');
const btnReset = document.querySelector('#reset');
const btnIncrease = document.querySelector('#increase');

btnIncrease.addEventListener('click',()=>{
    curvalve++;
    programtitle.textContent=curvalve;
})

btnDecrease.addEventListener('click',()=>{
    curvalve--;
    programtitle.textContent=curvalve;
})

btnReset.addEventListener('click',()=>{
    curvalve=0;
    programtitle.textContent=curvalve;
})      