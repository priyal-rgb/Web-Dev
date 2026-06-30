const name=prompt("Enter student's name:");
const subjmarks=[];
for(let i=1; i<=5; i++){
    let marks=Number(prompt("Enter marks for subject "+i+" (0 to 100):"));
    subjmarks.push(marks);
}
let total=0;
for(let i=0; i<5; i++){
    console.log("Subject "+(i+1)+" marks: "+subjmarks[i]);
    total+=subjmarks[i];
}
let avg=total/5;
let grade;
if(avg>=90){
    grade="A";
} else if(avg>=80){
    grade="B";
} else if(avg>=60){
    grade="C";
} else{
    grade="D";
}
console.log("Student name: "+name);
console.log("Total marks: "+total);
console.log("Average: "+avg);
console.log("Percentage: "+avg+"%");
console.log("Grade: "+grade);
const day=prompt("Enter a day of the week:");
switch (day){
    case "Monday":
        console.log("Start the week with energy");
        break;
    case "Tuesday":
        console.log("Keep learning every day");
        break;
    case "Wednesday":
        console.log("Halfway there, keep going");
        break;
    case "Thursday":
        console.log("Success comes with practice");
        break;
    case "Friday":
        console.log("Finish the week strong");
        break;
    default:
        console.log("Have a great day");
}