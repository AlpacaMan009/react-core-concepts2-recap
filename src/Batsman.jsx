import { useState } from "react";

export default function Batsman(){
    const addStyle = {
        border : '3px solid yellow'
    }
    const[runs, setRuns] = useState(0)

    const handleSix = () => {
        const sixes = runs + 6
        setRuns(sixes)
    }
    const handleFour = () => {
        const fours = runs + 4
        setRuns(fours)
    }
    const handleSingle = () => {
        const singles = runs + 1
        setRuns(singles)
    }
    return(
        <div style={addStyle}>
        <h1>Count Six: {runs}</h1>
        <button onClick={handleSix}>Six</button>
        <button onClick={handleFour}>Four</button>
        <button onClick={handleSingle}>Single</button>
    </div>
    )
    
}