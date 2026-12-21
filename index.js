const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const paypalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){

    if(myCheckBox.checked){
        subResult.textContent = "You are subscribe!";
    }
    else{
        subResult.textContent = "You are not subscribe!";
    }

    if(visaBtn.checked){
        paymentResult.textContent = "You are payint with Visa";
    }
    else if(masterCardBtn.checked){
        paymentResult.textContent = "You are payint with masterCard";
    }
    else if(paypalBtn.checked){
        paymentResult.textContent = "You are payint with PayPal";
    }
}