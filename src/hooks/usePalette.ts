import type { Color } from "../types";
import {generateRandomColor} from "../utils/generateRandomColor"
import { useCallback, useEffect, useState } from "react";

const createPalette = ():  Color[]=>
  Array.from({length:5}, () =>({
    hex:generateRandomColor (),
    locked:false,
  }));


export const usePalette = () => {

  const [palette, setPalette] = useState<Color[]>(createPalette);

  //regenerate only unlocked colors
  const regenerate = useCallback(()=>{
    setPalette((prev) => prev.map((c)=> c.locked ? c :{...c, hex:generateRandomColor()})
  );
  }, []);


  //toggle lock
  const toggleLock = (index:number) =>{
    setPalette((prev)=>prev.map((c,i)=> i=== index?{...c, locked: !c.locked}:c
  )
);
  };



  // spacebar shortcut
  useEffect(()=>{
    const handler = (e:KeyboardEvent)=>{
      if(e.code === "Space"){
        e.preventDefault();
        regenerate();
      }
    };

    window.addEventListener("keydown", handler);
    return ()  =>window.removeEventListener("keydown",handler);

  }, [regenerate]);

  return{palette,regenerate,toggleLock};




  
}
 