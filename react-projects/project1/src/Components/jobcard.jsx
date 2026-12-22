
function job_card(props)
{
    return(
        <div className="card">
        <div className="cards">
        <div className="card-header">
          <img src={props.img} alt={props.compname} />
          <button>Save</button>
        </div>
       <h3>{props.compname}</h3>
       <h2>{props.role}</h2>
       <p>FullTime</p>
       </div>
       <div className="foot"> 
          <h1 style={{fontStyle:'bold'}}>{props.price}</h1>
          <button className="btn">Apply now</button>
       </div>
       </div>


    )
}
export default job_card;