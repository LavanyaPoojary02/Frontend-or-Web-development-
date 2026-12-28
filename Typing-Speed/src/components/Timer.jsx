import React, { useEffect } from "react";
import { useState } from "react";
function Timer(){
    const [seconds,setSeconds]=useState(60);
    const [isrunning,setIsRunning]=useState(false);
    useEffect(()=>{
        if(!isrunning) return;
        const timer=setInterval(()=>{
            setSeconds(prev=>{
                if(prev>1){
                    return prev-1;
             }else{
                clearInterval(timer);
                return 0;
            }
        });
    },1000);
    return()=>clearInterval(timer);
    },[isrunning]);
    return(
        <div>
        <p>{seconds} Seconds</p>
        <button onClick={() => setIsRunning(true)}disabled={isrunning||seconds==0}>Start</button>
        <button onClick={() => setIsRunning(false)}>Pause</button>
        <button onClick={() => {setIsRunning(false);setSeconds(60);}}>Reset</button>
        </div>
    );
}
export default Timer;