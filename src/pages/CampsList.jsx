import React, { useEffect, useState } from "react";
import axios from "axios";

const WinterCamps = () => {
  const [camps, setCamps] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/camps/")
      .then(res => setCamps(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Winter Camps</h2>

      <div className="row">
        {camps.map(camp => (
          <div className="col-md-4" key={camp.id}>
            <div className="card mb-3">
              <img src={camp.image} className="card-img-top" />
              <div className="card-body">
                <h5>{camp.title}</h5>
                <p>{camp.description}</p>
                <a
                  href={`/join/${camp.id}`}
                  className="btn btn-primary"
                >
                  Join
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WinterCamps;
