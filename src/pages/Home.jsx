import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [reviews, setReviews] = useState([]);
  const [search, setSearch] = useState("");
  const [filterRating, setFilterRating] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const stored = localStorage.getItem("reviews");
    if (stored) {
      setReviews(JSON.parse(stored));
    }
  }, []);
  const filteredReviews = reviews.filter((rev) => {
    const matchesSearch = rev.movie
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRating =
      filterRating === "" || rev.rating === Number(filterRating);

    return matchesSearch && matchesRating;
  });

  const handleDelete = (id) => {
    const filtered = reviews.filter((item) => item.id !== id);
    setReviews(filtered);
    localStorage.setItem("reviews", JSON.stringify(filtered));
  };

  const handleEdit = (id) => {
    const edit = reviews.find((item) => item.id === id);
    localStorage.setItem("editreview", id);
    navigate("/addreview");
  };
  return (
    <div className="container mt-4">
      <div className="row g-2 align-items-center mb-4">
        <div className="col-md-6">
          <input
            type="text"
            placeholder="Search by movie name..."
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="1">⭐ 1</option>
            <option value="2">⭐⭐ 2</option>
            <option value="3">⭐⭐⭐ 3</option>
            <option value="4">⭐⭐⭐⭐ 4</option>
            <option value="5">⭐⭐⭐⭐⭐ 5</option>
          </select>
        </div>
      </div>
      {reviews.length === 0 ? (
        <p>No Reviews yet.</p>
      ) : (
        filteredReviews.map((item) => (
          <div className="card shadow-sm border-0 mb-3" key={item.id}>
            <div className="card-body">
              <h5 className="card-title text-primary fw-bold">{item.movie}</h5>
              <h6 className="card-subtitle mb-2 text-muted">
                By {item.name} | {item.date}
              </h6>
              <p className="card-text"> {item.review}</p>
              <p>Rating : {"⭐".repeat(item.rating)}</p>
              <button
                className="btn btn-success btn-sm m-1"
                onClick={() => handleEdit(item.id)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm m-1"
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;
