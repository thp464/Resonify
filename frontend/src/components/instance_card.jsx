import '../styles/instance_card.css'

function Instance_Card({ keyNames, values }) {
  return (
    <>
        <div className="card model-cell" style ={{ backgroundImage: `url(${values[5]})`}}>
            <div className="card-body model-cell-body text-white text-start">
                <h1><span style={{ fontWeight: "bold" }}>{values[0]}</span></h1> 
                <p><span style={{ fontWeight: "bold" }}>{keyNames[1]} :</span> {values[1]}</p> 
                <p><span style={{ fontWeight: "bold" }}>{keyNames[2]} :</span> {values[2]}</p> 
                <p><span style={{ fontWeight: "bold" }}>{keyNames[3]} :</span> {values[3]}</p> 
                <p><span style={{ fontWeight: "bold" }}>{keyNames[4]} :</span> {typeof values[4] === "boolean" ? (values[4] ? "Yes" : "No") : values[4]}</p>
                <div className="btn btn-primary w-100">
                  View Details
                </div>
            </div>
        </div>
        <div className="card-description text-start p-2">
            <h3>{values[0]}</h3>
        </div>
    </>
  );
}

export default Instance_Card;