import { useState } from "react"

export default function BatsMan(){
    const [runs, setRuns] = useState(0);

    const handleSingle = () => {
        const totalRuns = runs + 1;
        setRuns(totalRuns)
    }

    const handleSix = ()=>{
        const totalRuns = runs + 6;
        setRuns(totalRuns)
    }

    const handleFour = ()=>{
        const totalRuns = runs + 4;
        setRuns(totalRuns)
    }

     const cricketStyle = {
        border: "2px solid yellow"
    }


    return(
        <div style={cricketStyle}>
            <h3>Player: Bangla Batsman</h3>
            {
                runs > 50 && <p>congratulations your runs is 50</p>
            }
            <p>Runs: {runs}</p>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>

    )
}