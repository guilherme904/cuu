const display=document.querySelector(".display span");

const buttons=document.querySelectorAll(".buttons button,#igual");

let currentInput="";

buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        const buttonText=button.textContent;


        if(buttonText ==="c"){
        currentInput="";
        }
        else if(buttonText ==='='){
        try{
        currentInput= eval (currentInput);
        }catch{
            currentInput='erro'
        }
    }
    else{
        currentInput += buttonText;
    }
    display.textContent= currentInput ||'0';
    });
});