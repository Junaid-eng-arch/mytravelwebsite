import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Room = () => {
  const [rooms, setRooms] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchRooms();
  }, [category]);
  console.log(rooms);

  const fetchRooms = async () => {
    try {
      const url = category
        ? `http://127.0.0.1:8000/api/rooms/?category=${category}`
        : "http://127.0.0.1:8000/api/rooms/";
      const res = await axios.get(url);
      setRooms(res.data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Available Rooms</h2>

      {/* Category Filter */}
      <div className="mb-3">
        <select
          className="form-select w-25"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="AC">AC</option>
          <option value="Non-AC">Non-AC</option>
        </select>
      </div>

      {/* Rooms List */}
      <div className="row">
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <div className="col-md-4 mb-4" key={room.id}>
              <div className="card shadow-sm h-100">
                {room.image && (
                  <img
                    src={room.image}
                    className="card-img-top"
                    alt={room.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{room.name}</h5>
                  <p className="card-text">Category: {room.category}</p>
                  <p className="card-text">Price: ${room.price} / night</p>
                  <Link
                    to={`/rooms/${room.id}`}
                    className="btn btn-primary mt-auto"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No rooms available.</p>
        )}
      </div>
    </div>
  );
};

export default Room;
