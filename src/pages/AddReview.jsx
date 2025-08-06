import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function AddReview() {
  const [name, setName] = useState("");
  const [movie, setMovie] = useState("");
  const [rating, setRating] = useState(1);
  const [review, setReview] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location);
  useEffect(() => {
    const editreview = localStorage.getItem("editreview");
    if (editreview) {
      const allreview = JSON.parse(localStorage.getItem("reviews")) || [];
      const existing = allreview.find((item) => item.id === Number(editreview));
      if (existing) {
        setName(existing.name);
        setMovie(existing.movie);
        setRating(existing.rating);
        setReview(existing.review);
      }
    } else {
      setName("");
      setMovie("");
      setRating(1);
      setReview("");
    }
  }, [location]);
  const handleSubmit = (e) => {
    e.preventDefault();

    const oldReviews = JSON.parse(localStorage.getItem("reviews")) || [];

    const editId = localStorage.getItem("editreview");
    if (editId) {
      // jyare hu edit review par click karu tyare aa chale
      const updated = oldReviews.map((rev) =>
        rev.id === Number(editId)
          ? {
              ...rev,
              name,
              movie,
              rating,
              review,
              date: new Date().toLocaleDateString(),
            }
          : rev
      );
      localStorage.setItem("reviews", JSON.stringify(updated));
      localStorage.removeItem("editreview");
    } else {
      // jyare hu add review par click karu tyare aa chale
      const newReview = {
        id: Date.now(),
        name,
        movie,
        rating,
        review,
        date: new Date().toLocaleDateString(),
      };
      const updatedReviews = [...oldReviews, newReview];
      localStorage.setItem("reviews", JSON.stringify(updatedReviews));
    }

    navigate("/");
  };
  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h3 className="mb-4">Write a Review ✍️</h3>
      <Form action="" onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Enter Movie Name : </Form.Label>
          <Form.Control
            type="text"
            value={movie}
            onChange={(e) => setMovie(e.target.value)}
            placeholder="Enter Movie name....."
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Enter Your Name: </Form.Label>
          <Form.Control
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name....."
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            <option value="1">⭐ 1</option>
            <option value="2">⭐⭐ 2</option>
            <option value="3">⭐⭐⭐ 3</option>
            <option value="4">⭐⭐⭐⭐ 4</option>
            <option value="5">⭐⭐⭐⭐⭐ 5</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Enter Your Review: </Form.Label>
          <Form.Control
            as="textarea"
            type="text"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Enter your review...."
          />
        </Form.Group>
        <button type="submit" className="btn btn-success m-2 w-100">
          Submit
        </button>
      </Form>
    </div>
  );
}

export default AddReview;
