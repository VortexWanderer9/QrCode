import { QRCodeCanvas } from 'qrcode.react'
import React, { createElement, useRef, useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState("");
  const qrRef = useRef(null)
  const downloadQr = () =>{
    const canvas = qrRef.current.querySelector("canvas")
    const pngUrl = canvas.toDataURL("image/png")

    const link = document.createElement('a')
    link.href = pngUrl
    link.download = "qrcode.png"
    link.click()
  }
  return (
    <>
    <div className="container">
      <h2 className="heading-text">
        QrCode Generator Using qrcode.react
      </h2>
      <p>Repository : https//github.com/zpao/qrcode.react</p>
    </div>

    <div className="qrcode">
    <div className="code" ref={qrRef}>
      <QRCodeCanvas
      size={120}
       bgColor="#fff"
          fgColor="#000"
          value={input}
      />
    </div>
        <p style={{
          textAlign: "center",
          color: ""
        }}>Past Url :</p>
    <div className="input">
        <input type="text" placeholder='Enter url here to Generate Qr code....' value={input} onChange={(e) => setInput(e.target.value)}/>
      </div>
     <div style={{
      display: 'flex',
      alignItems: "center",
      justifyContent: "center"
     }}>
       <button onClick={downloadQr} className='button'>Download QrCode</button>
     </div>
    </div>
    </>
  )
}

export default App