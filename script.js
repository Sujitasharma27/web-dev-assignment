function calculateResult(){
    let marks = document.getElementById("marks").value;
    if(marks==="" || marks<0 || marks>100){
        document.getElementById("result").innerHTML = "Please enter valid marks between 0 and 100.";
}
    else if(marks>=40){
        document.getElementById("result").innerHTML = "You have passed the exam.";
    }
    else{
        document.getElementById("result").innerHTML = "You have failed the exam.";
    }
}