type displayType=(a:number)=>void
let j=1000
function displayNumbers(i:number,dislay:displayType):void{
        let k=1
          console.log("Start displayNumbers");
        setInterval(()=>{
            dislay(k)
            k++
        },i)
        
    }

function dislay(a:number){
    console.log(a);
    
}
displayNumbers(1000,dislay)