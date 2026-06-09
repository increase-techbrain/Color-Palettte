import { useState } from "react";
import { usePalette } from "./hooks/usePalette";
import Palette from "./Component/Palette";
import Toast from "./Component/Toast";
import Controls from "./Component/Controls";

const App = () => {
  const { palette, regenerate, toggleLock } = usePalette();
  const [toast, setToast] = useState("");

  const copyColor = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setToast(`Copied ${hex}`);
    setTimeout(() => setToast(""), 2000);
  };

  const exportJson = () => {
    const blob = new Blob(
      [JSON.stringify(palette, null, 2)],
      { type: "application/json" }
    );

    download(blob, "palette.json");
  };

  const exportCss = () => {
    const css = `
:root {
${palette
  .map((c, i) => `--color-${i + 1}: ${c.hex};`)
  .join("\n")}
}
`;

    const blob = new Blob([css], { type: "text/css" });
    download(blob, "palette.css");
  };

  const download = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
  };

  return (
    <>
      <Palette
        palette={palette}
        onCopy={copyColor}
        onToggleLock={toggleLock}
      />

      <Controls
        onGenerate={regenerate}
        onExportJson={exportJson}
        onExportCss={exportCss}
      />

      <Toast message={toast} />
    </>
  );
};

export default App;