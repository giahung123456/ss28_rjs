type delay=(a:number)=>void
function delayedCallback(delayTime:delay,a:number){
    setTimeout(()=>{
        delayTime(a)
    },a)
}
function delayTime(a:number){
    console.log(a);
    
}
delayedCallback(delayTime,1000)