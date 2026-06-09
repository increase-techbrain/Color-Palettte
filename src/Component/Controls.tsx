
interface ContorlsProps{
  onGenerate:()=>void;
  onExportJson: ()=> void;
  onExportCss: () => void;
}

const Controls = ({
  onGenerate,
  onExportCss,
  onExportJson,
}: ContorlsProps) => {
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex gap-3 z-50 rounded-2xl bg-white/76 p-3 shadow-2xl backdrop-blur-md">
      <button onClick={onGenerate} className="rounded-xl bg-black px-5 py-3 text-white
       transition hover:scale-105 cursor-pointer">
        Generate
      </button>

      <button onClick={onExportJson} className="rounded-xl border px-5 py-3 bg-emerald-700 text-gray-300 hover:bg-emerald-500 cursor-pointer">
          ExportJson
      </button>

      <button onClick={onExportCss} className=" rounded-xl border px-5 py-3 transition hover:bg-sky-400 text-gray-300 bg-sky-600 cursor-pointer"> 
        ExportCss
      </button>

    </div>
  )
}

export default Controls