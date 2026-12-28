import React, { useState } from "react";
import "./App.css";
import TypingArea from "./components/TypingArea";
import Timer from "./components/Timer";
function App(){
    const [typedText, setTypedText] = useState("");
    return(
        <div>
        <h1>Typing Speed Test</h1>
        <TypingArea
        typedText={typedText}
        setTypedText={setTypedText}
 />
        <Timer />
        </div>
    );
}
export default App;