import React, { useState } from "react";
import "./App.css";

function App() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);

    const handleAdd = async () => {
        const response = await fetch("http://localhost:8000/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                num1: Number(num1),
                num2: Number(num2),
            }),
        });

        const data = await response.json();
        setResult(data.result);
    };

    return (
        <div className="app-container">
            <div className="calculator-card">
                <h2>✨ Addition Calculator</h2>

                <div className="input-group">
                    <input
                        type="number"
                        placeholder="Enter first number"
                        value={num1}
                        onChange={(e) => setNum1(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <input
                        type="number"
                        placeholder="Enter second number"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                    />
                </div>

                <button className="add-button" onClick={handleAdd}>
                    Add Numbers
                </button>

                {result !== null && (
                    <div className="result-container">
                        <h3>Result: {result}</h3>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;