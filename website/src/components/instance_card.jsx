import { Link } from "react-router-dom";

function Instance_Card({ keyNames, values, links }) {
  return (
    <>
        <div className="card model-cell h-100 shadow-sm" style ={{ backgroundImage: `url(${values[5]})`}}>
            <div className="card-body model-cell-body  text-start">
                <h5 className="card-title text-primary"><Link to={`${links?.[0] || ""}`} className="text-decoration-none"> {values[0]} </Link></h5>
                <hr />
                <p className="mb-2">
                  <strong>{keyNames[1].charAt(0).toUpperCase() + keyNames[1].slice(1)}:</strong>{' '}
                  <Link to={`/genre/${values[1]}`} className="text-decoration-none">
                    {values[1]}
                  </Link>
                </p>
                <p className="mb-2">
                  <strong>{keyNames[2].charAt(0).toUpperCase() + keyNames[2].slice(1)}:</strong> {values[2]}
                </p>
                <p className="mb-2">
                  <strong>{keyNames[3].charAt(0).toUpperCase() + keyNames[3].slice(1)}:</strong> {values[3]}
                </p>
                <p className="mb-3">
                  <strong>{keyNames[4].charAt(0).toUpperCase() + keyNames[4].slice(1)}:</strong> {values[4]}
                </p>
            </div>
        </div>
    </>
  );
}

export default Instance_Card;