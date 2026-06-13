//Q NO:1&2
 let n=prompt("Enter num")
 if(n>0)
{
    console.log("positive")
}
else if(n==0)
{
    console.log("Zero")
}
else
{
    console.log("Nagative")
}
//Q NO:3
// let n=prompt("Enter vote")
// if(n>=18)
// {
//     console.log("Eligible  vote")
// }
// else
// {
//     console.log("Not Eligible vote")
// }
//Q NO:4
// let age = Number(prompt("Enter your age:"));
// let weight = Number(prompt("Enter your weight:"));
// if(age<=60 && Weight<=50)
// {
//     console.log("Eligible to donate ")
// }
// else
// {
//     console.log("Not Eligible to donate")
// }
// Q NO:5
// let n=prompt("Enter num")
// if(n%2==0)
// {
//     console.log("Even")
// }
// else{
//     console.log("odd")
//}
// Q NO:6
// let n=prompt("Enter Leap")
// if(((n%4==0)|| (n%400==0) || (n%100==1)))
// {
//     console.log("Leap Year")
// }
// {
//     console.log("Not Leap year ")
// }
// Q NO:7
// let a=Number(prompt("Enter Mark 1"))
// let b=Number(prompt("Enter Mark 2"))
// let c=Number(prompt("Enter Mark 3"))
// let d=Number(prompt("Enter Mark 4"))
// let e=Number(prompt("Enter Mark 5"))
// let Total=a+b+c+d+e
// let average=Total/5
// console.log("Total:",Total)
// console.log("Average:",average)
// Q NO:8
// let f=Number(prompt("Enter Number"))
// let c=(5/9)*(f-32)
// console.log(c)
// Q NO:9
// let a=50
// let b=85
// //with out using

// a=a+b;//50+85=135
// b=a-b;//135-85=50
// a=a-b;//135-50=85
// console.log("a:",a,"b:",b)
// Q NO:10
// let a=Number(prompt("Enter Number "))
// if(a<9)
// {
//     console.log("Single")
// }
// else
// {
//     console.log("Not")
// }
// Q NO:11
// let a=Number(prompt("Enter a Number"))
// let b=Number(prompt("Enter a Number"))
// let c=Number(prompt("Enter a Number"))
// if(a>=b && a>=c )
// {
//     console.log(" a is largest number")
// }
// else if (b>=a && b>=c)
// {
// console.log("b is largest number")
// }
// else if (c>=a && c>=b)
// {
//     console.log("c is largest number")
// }
// Q NO:12
// let n=Number(prompt("Enter a Number"))

// let n1=55
// let n2=45
// switch(n)
// {
// case 1:
// console.log(n1+n2)
// break
// case 2:
// console.log(n1-n2)
// break
// case 3:
// console.log(n1/n2)
// break
// case 4:
// console.log(n1%n2)
// break
// case 5:
// console.log(n1*n2)
// break
// default:
// console.log("invalid")
// break
// }
// Q NO:13
// let a=Number(prompt("Enter Number "))
// if((a>=-9) && (a<=9))
    
// {
//     console.log( "a single digit")

// switch(a)
// {
// case 1:
// console.log("one")
// break
// case 2:
// console.log("Two")
// break
// case 3:
// console.log("Three")
// break
// case 4:
// console.log("Four") 
// break
// case 5:
//  console.log("Five")
//  break
// case 6:
//  console.log("Six")
//  break
//  case 7:
// console.log("Seven") 
// break
// case 8:
// console.log("Eight")
// break   
// }
// }
// else
// {
//  console.log("is not double digit")   
// }
//Q no:14
// let a=Number(prompt("Enter Mark 1"))
// let b=Number(prompt("Enter Mark 2"))
// let c=Number(prompt("Enter Mark 3"))
// let d=Number(prompt("Enter Mark 4"))
// let e=Number(prompt("Enter Mark 5"))
// let Total=a+b+c+d+e
// let average=Total/5
// let percentage=((Total/500.0)*100)
// console.log("Total:",Total)
// console.log("Average:",average)
// console.log("percentage;",percentage)
// if(percentage>=80)
// {
//     console.log("Grade 1")
// }
// else if(percentage<80 && percentage>60)
// {
//     console.log("Grade 2")
// }
// else if(percentage<=60)
// {
//     console.log("Grade 3")
// }
//Q NO:16
// let n=Number(prompt("Enter a Number"))

// let first =Math.floor(n/10)
// let last  =n%10
// console.log("first"+first)
// console.log("last"+last)
// Q NO:17

// let th=Number(prompt("Enter a Number"))
// let pr=Number(prompt("Enter a Number"))
// if((th+pr)==100)
// {
//     console.log("Valid")
// }
// else{
//     console.log("invalid")
// }
//Q NO:18
// let Tamil=Number(prompt("Enter Mark 1"))
// let Englih=Number(prompt("Enter Mark 2"))
// let Maths=Number(prompt("Enter Mark 3"))
// let science_th=Number(prompt("Enter Mark 4"))
// let science_pr=Number(prompt("Enter Mark 4"))
// let science=science_th+science_pr
// let Socialscience=Number(prompt("Enter Mark 5"))
// let Total=Tamil+Englih+Maths+science_th+science_pr+Socialscience
// let average=Total/5
// let percentage=((Total/500.0)*100)
// console.log("Total:",Total)
// console.log("Average:",average)
// console.log("percentage;",percentage)
// if(percentage>=80)
// {
//     console.log("Grade A")
// }
// else if(percentage<80 && percentage>60)
// {
//     console.log("Grade B")
// }
// else if(percentage<=60)
// {
//     console.log("Grade C")
// }
//Q NO:15
let units=Number(prompt("Enter units consumed"))
 
if (units>=300 || units<=200){
    let amt=units*3.5
    console.log(amt);
    

}

else if(units>200 || units<=100){
     amt+=units*2.5
    console.log(amt);
    
}
else if(units<100){
     amt+=units*1.5
    console.log(amt);
}     