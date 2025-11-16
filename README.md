<!-- import './App.css'
import { QRCodeCanvas } from 'qrcode.react'
import { useState, useRef } from 'react'

function App() {
  const [input, setInput] = useState("");
  const qrRef = useRef(null);

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "qrcode.png";  // file name
    link.click();
  };

  return (
    <>
      {/* Wrap QRCodeCanvas in a ref so we can access canvas element */}
      <div ref={qrRef}>
        <QRCodeCanvas 
          value={input || "empty"}
          size={256}
          bgColor="#fff"
          fgColor="#000"
        />
      </div>

      <br />

      <input 
        type="text" 
        value={input} 
        placeholder="Enter text or link"
        onChange={(e) => setInput(e.target.value)} 
      />

      <br /><br />

      <button onClick={downloadQR}>
        Download QR
      </button>
    </>
  );
}

export default App; -->
