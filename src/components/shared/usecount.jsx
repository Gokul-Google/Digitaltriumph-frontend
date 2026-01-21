import React,{useState, useEffect} from 'react'

export default function usecount(start, end, duration=800, stepTime=40, trigger=true){
    const [value, setValue] = useState(start);
  useEffect(()=>{
    if(!trigger) return;

    let current = start;
    let increment = (end-start) / (duration/stepTime);

    const timer = setInterval(()=>{
        current += increment;
        if((increment > 0 && current >=end) || (increment < 0 && current<=end))
        {
            current = end;
            clearInterval(timer);
        }
        setValue(Math.floor(current));
    },stepTime);
    return ()=>clearInterval(timer);
  },[trigger]);
  return value;
}

