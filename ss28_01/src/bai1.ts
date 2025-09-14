type printfCalculate=(a:number)=>void
function calculate (a:number,b:number,tinhTong:printfCalculate){
    let sum:number=a+b
    tinhTong(sum)
    
}
function tinhTong (c:number):void{
    console.log(c);
    
}
let a:number=2
let b:number=3
calculate(a,b,tinhTong)
