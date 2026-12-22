
function Card(props)//we recive the object so we sue the objectname.vlaue
{
    return (
        
            <div className="card">
                <img src={props.img}></img>
               <h1 style={{ fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }}>
       {props.username}
      </h1>
                <p><sapn>{props.age} </sapn>{props.desc}</p>
               <button>check Profile</button>
            </div>
        
    )
}
export default Card;