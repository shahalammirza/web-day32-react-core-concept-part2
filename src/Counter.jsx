import { useState } from "react"

export default function Counter (){
    const [count, setCount]= useState(0)

    const handleAdd = ()=> {
        const newNumber = count + 1;
        setCount(newNumber)
    }

    const cricketStyle = {
        border: "2px solid red"
    }

    return(

        <div style={cricketStyle}>
            <h3>Count: {count}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}