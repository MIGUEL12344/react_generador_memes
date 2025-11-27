import React, { useEffect, useRef } from "react";

function MemeCanvas({ image, topText, bottomText }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = image;

    img.onload = () => {
      // Tamaño estándar del meme
      const standardWidth = 400;
      const standardHeight = 400; // puedes usar 1500 si prefieres vertical

      canvas.width = standardWidth;
      canvas.height = standardHeight;

      // Redimensiona la imagen al tamaño estándar
      ctx.drawImage(img, 0, 0, standardWidth, standardHeight);

      // Estilo del texto tipo meme
      ctx.font = "40px Impact";
      ctx.fillStyle = "white";
      ctx.strokeStyle = "black";
      ctx.textAlign = "center";

      // Texto superior
      ctx.fillText(topText, canvas.width / 2, 50);
      ctx.strokeText(topText, canvas.width / 2, 50);

      // Texto inferior
      ctx.fillText(bottomText, canvas.width / 2, canvas.height - 20);
      ctx.strokeText(bottomText, canvas.width / 2, canvas.height - 20);
    };
  }, [image, topText, bottomText]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = "meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
  <div className="meme-canvas">
    <canvas ref={canvasRef} />
    <button onClick={handleDownload} className="button">Descargar Meme</button>
  </div>
);

}

export default MemeCanvas;
