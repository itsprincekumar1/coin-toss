const coin = document.getElementById("myButton");
let randomNumber;
coin.onclick = function(){
    // Add animation class
    coin.classList.add("animate-toss");
    
    // Remove animation class after it completes so it can be triggered again
    coin.addEventListener("animationend", function() {
        coin.classList.remove("animate-toss");
    }, { once: true });
    
    randomNumber = Math.trunc((Math.random()*2));
    console.log(randomNumber);
    if(randomNumber==1){
        coin.textContent = "T";
    }else{
        coin.textContent = "H";
    }
}