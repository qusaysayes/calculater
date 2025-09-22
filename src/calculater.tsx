import React, { useState, useEffect } from 'react';
import "./calculater.css"

const Calculater = () => {
    const[input, setInput] = useState<string>("");
    const[history, setHistory] = useState<string[]>([]);
    const[showHistory, setShowHistory] = useState<boolean>(false);

    const handel =(value:string) => {
        setInput((prevInput) => prevInput + value); 
    }

    const handelClear = () => {
        setInput("")
    }

    const handelCalculate = () => {
        try{
            const result = eval(input).toString();
            const newHistory = [...history, `${input} = ${result}`];
            setHistory(newHistory); 
            localStorage.setItem("calcHistory", JSON.stringify(newHistory)); 
            setInput(result);
        } catch (error){
            setInput("Error")
        }
    };


    useEffect(() => {
        const savedHistory = localStorage.getItem("calcHistory");
        if (savedHistory) {
            setHistory(JSON.parse(savedHistory));
        }
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const { key } = event;

            if (!isNaN(Number(key))) {
                handel(key);
            } else if (["+", "-", "*", "/", "%", "."].includes(key)) {
                handel(key);
            } else if (key === "Enter") {
                handelCalculate();
            } else if (key === "Escape") {
                handelClear();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [input, history]);

    return (
        <div className="container">
            <div className="calculater">

                <div className="display">{input}</div>
                
                <button onClick={() => setShowHistory(!showHistory)}>
                    {showHistory ? "Hide H" : "H"}
                </button>

                {showHistory && (
                    <div className="history">
                        {history.length === 0 && <p>No history yet</p>}
                        <ul>
                            {history.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="buttons">
                    <button></button>
                    <button onClick={handelClear}>AC</button>
                    <button onClick={() => handel("%")}>%</button>
                    <button onClick={() => handel("/")} className="operator">/</button>

                    <button onClick={() => handel("9")}>9</button>
                    <button onClick={() => handel("8")}>8</button>
                    <button onClick={() => handel("7")}>7</button>
                    <button onClick={() => handel("*")} className="operator">*</button>

                    <button onClick={() => handel("6")}>6</button>
                    <button onClick={() => handel("5")}>5</button>
                    <button onClick={() => handel("4")}>4</button>
                    <button onClick={() => handel("-")} className="operator">-</button>

                    <button onClick={() => handel("3")}>3</button>
                    <button onClick={() => handel("2")}>2</button>
                    <button onClick={() => handel("1")}>1</button>
                    <button onClick={() => handel("+")} className="operator">+</button>
                </div>

                <div className="bottom">
                    <button className="zero" onClick={() =>handel("0")}>0</button>
                    <button onClick={handelCalculate} className="operator">=</button>
                    <button className="operator" onClick={() => handel(".")}>.</button>
                </div>

            </div>
        </div>
    );
};

export default Calculater;
