import React, { useState } from "react";
import "./Calculator.css";


function Calculator() {
    const [math, setMath] = useState("");

    const handleButtonClick = (value) => {
        setMath((currv) => currv + value);
    };


    const handleClear = () => {
        setMath("");
    };

    
    const handleCalculate = () => {
        try {
            const result = eval(math);
            setMath(result.toString());
        } catch {
            setMath("Error");
        }
    };

    return (
        <div className="calculator">
            <h2> Calculator</h2>

            <div className="display">
                <input type="text" value={math} />
            </div>

            <div className="buttons">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                    <button key={num} onClick={() => handleButtonClick(num)}>
                        {num}
                    </button>
                ))}
                <button onClick={() => handleButtonClick("+")}>+</button>
                <button onClick={() => handleButtonClick("-")}>-</button>
                <button onClick={() => handleButtonClick("*")}>*</button>
                <button onClick={() => handleButtonClick("/")}>/</button>
                <button onClick={handleClear}>C</button>
                <button onClick={handleCalculate}>=</button>
            </div>
        </div>
    );
}

export default Calculator;
