import { useState } from "react"

export default function Bowlers (){
    const [balls, setBalls] = useState(0)

    const handleRightBalls = ()=> {
        const totalBalls = balls + 1;
        setBalls(totalBalls)
    }

    const handleWideBall = () => {
        const totalBalls = balls + 0;
        setBalls(totalBalls)
    }


    const box = {
        border: "4px solid crimson"
    }

    return(
        <div style={box}>
            <h2>Player: bangladeshi bowlers</h2>
            {
                balls > 6 && <p>Your over is End</p>
            }
            {
                balls === 0 && <p>this ball is wide</p>
            }
            <p>Ball count: {balls}</p>
            <button onClick={handleRightBalls}>Add Right Ball Count</button>
            <button onClick={handleWideBall}>Wide Ball</button>
        </div>

    )

}