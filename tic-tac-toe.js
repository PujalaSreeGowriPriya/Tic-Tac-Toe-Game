let boxs=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let win_pattern=[[0,1,2], [3,4,5] ,[6,7,8] ,[0,3,6] ,[1,4,7] ,[2,5,8] ,[0,4,8] ,[2,4,6]];
turn_X= true
for(let box of boxs){
  box.addEventListener("click",()=>{
  if(turn_X){
   box.innerText="X";
   turn_X=false;
  }
  else{
   box.innerText="O";
   turn_X=true;
  }
  box.disabled=true;
  checkWinner();
  });
}
function disable_buttons(){
  for(let box of boxs){
    box.disabled=true;
  }
}
function enable_buttons(){
  for(let box of boxs){
    box.disabled=false;
    box.innerText='';
    turn_X=true;
  }
}
function checkWinner(){
  for(let pattern of win_pattern){
    val_1=boxs[pattern[0]].innerText;
    val_2=boxs[pattern[1]].innerText;
    val_3=boxs[pattern[2]].innerText;
    if(val_1!=='' && val_2!=='' && val_3!==''){
      if(val_1==val_2 && val_2===val_3){
        displayWinner(val_1);
      }
    }
  }
}
const displayWinner=(val_1)=>{
  let win=document.querySelector("#win");
  disable_buttons();
 win.innerText="Congratulations! Winner is "+val_1;
}
reset.addEventListener("click",()=>{
  let win=document.querySelector("#win");
  win.innerText='';
  enable_buttons();
})