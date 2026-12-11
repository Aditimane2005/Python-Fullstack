age =18;

if(age >= 18){
    console.log("You are eligible")
}

num = 50
if( num % 2 == 0){
    console.log("********** EVEN ************")
}else{
    console.log("=======ODD==========")
}
  marks = -10
  //GRADE A = 75 - 100
  //GRADE B = 61 - 74
  //GRADE C = 51 - 60
  //GRADE D = 35 - 50
  //FAIL = 0 - 34

  if(marks >=0 && marks <=100){
    if(marks < 35){
    console.log("FAIL")
}else if (marks >= 35 && marks <=50){
    console.log("GRADE D")
}else if (marks > 50 && marks <=60){
        console.log("GRADE C")

}else if (marks >60 && marks <75){
    console.log("GRADE B")
}else{
    console.log("GRADE A")
}
}else{ 
    console.log("Enter valid marks")

    }


today = new  Date()
console.log(today)
day = today.getDay()
//day = 100
console.log(today)
day = today.getDay()
console.log(day)

switch ( day ){
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Thursday")
        break
     case 5:
        console.log("Friday")
        break
     case 6:
        console.log("Saturday")
        break

     case 0:
        console.log("Holiday")
        break

    default:
        console,log("Invalid Value")
}

//for loop
num=17
 for( let i=1; i<= 10 ; i++){
    console.log(num , "*", i , " = ", num * i)
 }
 //console.log(i)

 //while loop
 i = 1
 while(i <= 10){
    console.log(num , "*", i , " = ", num * i)
    i++
    
 }

