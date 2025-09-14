let arr:number[]=[1,2,3,4,5]
type arrType=(a:number)=>void

function processArray(arr:number[],arrCb:arrType):void{
    for(let i=0;i<arr.length;i++){
        console.log(`c`);
        
        setTimeout(()=>{
           
            arrCb(arr[i]!)         
        },i*1000)
    }
}
function printArr(a:number):void{
    console.log(a);
    
}
console.log('a');

processArray(arr,printArr)
console.log('b');