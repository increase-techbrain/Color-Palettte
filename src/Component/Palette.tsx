import type { Color } from "../types"
import ColorCard from "./ColorCard"

interface PaletteProps{
  palette: Color [];
  onCopy:(hex:string) => void;
  onToggleLock:(index:number)=>void;
}


const Palette = ({
  palette,
  onCopy,
  onToggleLock,
}:PaletteProps) => {
  return (
    <div className="flex h-screen w-full">
      {palette.map((color, index)=>(
        <ColorCard
        color={color}
        index={index}
        onCopy={onCopy}
        onToggleLock={onToggleLock}/>
      ))}
      

    </div>
  )
}

export default Palette