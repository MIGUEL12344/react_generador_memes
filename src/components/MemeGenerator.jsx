import React, { useState } from "react";
import MemeCanvas from "./MemeCanvas";

function MemeGenerator() {
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="meme-generator">
  <h2>🖼️ Generador de Memes</h2>
  <div className="inputs-row">
    <input type="file" accept="image/*" onChange={handleImageUpload} />
    <input
      type="text"
      placeholder="Texto superior"
      value={topText}
      onChange={(e) => setTopText(e.target.value)}
    />
    <input
      type="text"
      placeholder="Texto inferior"
      value={bottomText}
      onChange={(e) => setBottomText(e.target.value)}
    />
  </div>
  {image && (
  <div className="meme-output">
    <MemeCanvas image={image} topText={topText} bottomText={bottomText} />
  </div>
)}

</div>

  );
}

export default MemeGenerator;
