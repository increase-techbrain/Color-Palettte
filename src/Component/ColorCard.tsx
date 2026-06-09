import type { Color } from "../types";

interface ColorCardProps{
  color: Color;
  index: number;
  onCopy:(hex:string) => void;
  onToggleLock:(index:number) => void;

}

const ColorCard = ({
  color,
  index,
  onCopy,
  onToggleLock,
}:ColorCardProps) => {
  return (
    <div className="group flex flex-1 flex-col items-center justify-center cursor-pointer relative transition-all duration-300 hover:flex-[1.2]"
    style={{backgroundColor: color.hex}}
    onClick={()=>onCopy(color.hex)}>
      
      <div className="text-xl font-bold bg-white/50 px-5 py-4  text-center rounded backdrop-blur-md">
      <p className="text-lg font-bold text-gray-900">{color.hex}</p>
       <button
      onClick={(e)=>{e.stopPropagation();
        onToggleLock(index)
      }}
       className="mt-3 text-3xl">
        {color.locked ? "🔒" : "🔓"}
      </button>
      
      </div>

      <span className="absolute bottom-27 opacity-0 transition group-hover:opacity-100 text-white font-medium">Click to copy</span>

     

    </div>
  )
}

export default ColorCard