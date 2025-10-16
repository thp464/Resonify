import { Link } from "react-router-dom";

function Instance_Card({data}) {
  return (
    <>
        <div className="card model-cell h-100 shadow-sm">
            <div className="card-body model-cell-body  text-start">
                <h5 className="card-title text-primary"><Link to={`${""}`} className="text-decoration-none"> {data['Name']} </Link></h5>
                <hr />
                <p className="mb-2">
                  <strong>Genre: </strong> {' '}
                  <Link to={`/genre/${""}`} className="text-decoration-none">
                    {data['Genre']}
                  </Link>
                </p>
                <p className="mb-2">
                  <strong>Popularity:</strong> {data['Popularity']}
                </p>
                <p className="mb-2">
                  <strong>Language:</strong> {data['Language']}
                </p>
                <p className="mb-3">
                  <strong>Upcoming Event:</strong> {' '}
                  <Link to={`/genre/${""}`} className="text-decoration-none">
                    {data['Upcoming Event'] === 0 ? "No" : "Yes"}
                  </Link>
                </p>
            </div>
        </div>
    </>
  );
}

export default Instance_Card;