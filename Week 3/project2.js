let n=Number(prompt("Enter number of products:"));
let total=0;
for(let i=1; i<=n; i++){
    let prod=prompt("Enter product name "+i+":");
    let qnty=Number(prompt("Enter quantity:"));
    let price=Number(prompt("Enter price:"));
    let bill=qnty*price;
    console.log("Product "+i+": "+prod);
    console.log("Quantity: " +qnty);
    console.log("Price: " +price);
    console.log("Product bill: " +bill);
    total+=bill;
}
console.log("Total bill: "+total);
let disc=0;
if(total>=10000){
    disc=total*0.2;
} else if(total>=5000){
    disc=total*0.1;
} else if(total>=2000){
    disc=total*0.05;
} else{
    disc=0;
}
let final=total-disc;
console.log("Discount: "+disc);
console.log("Final bill: "+final);
let payment=prompt("Enter payment method (Cash, UPI, or Card):");
switch(payment){
    case "Cash":
        console.log("Pay at the counter");
        break;
    case "UPI":
        console.log("Pay using any UPI app");
        break;
    case "Card":
        console.log("Swipe or tap your card");
        break;
    default:
        console.log("Invalid payment method");
}