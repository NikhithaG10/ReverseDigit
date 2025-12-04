function reverseNumber(num){
    let n=Math.abs(num);
    let rev=0;
    while(n>0){
        let digit=n%10;
        rev=rev*10+digit;
        n=Math.floor(n/10);
    }
    return Math.sign(num)*rev;
}
function handleReverse(){
    let num = parseInt(document.getElementById("digit").value);
    
    if (isNaN(num)) {
        document.getElementById("result").innerHTML = "Please enter a valid number.";
        return;
    }

    let reversed = reverseNumber(num);
    
    document.getElementById("result").innerHTML =
        "Reversed Number: " + reversed;
}