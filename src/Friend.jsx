export default function Friend ({friend}){
    const {name, email} = friend
    return(
        <div className="card">
            <h3>{name}</h3>
            <p>{email}</p>
        </div>

    )
}