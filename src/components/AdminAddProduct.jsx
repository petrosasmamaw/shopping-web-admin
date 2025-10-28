import React, { useState } from "react";
import axios from "axios";

const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const TABLE_NAME = import.meta.env.VITE_AIRTABLE_TABLE_NAME;
const API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY;
const AIRTABLE_URL = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_NAME}`;

export default function AdminAddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const resetForm = () => {
    setTitle("");
    setPrice("");
    setCategory("");
    setDescription("");
    setImageUrl("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !price) {
      return setMessage({ type: "error", text: "Title and Price are required" });
    }

    setLoading(true);
    setMessage(null);

    try {
      const payload = {
        fields: {
          title,
          price: Number(price),
          category,
          description,
          image: imageUrl ? [{ url: imageUrl }] : [],
        },
      };

      const res = await axios.post(AIRTABLE_URL, payload, {
        headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      });

      if (res?.data?.id) {
        setMessage({ type: "success", text: "Product added successfully!" });
        resetForm();
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: err?.response?.data?.error?.message || "Failed to add product" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-card">
      <h2>Add Product</h2>

      {message && (
        <div className={`msg ${message.type === "error" ? "error" : "success"}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title *</label>
          <input
            id="title"
            placeholder="Enter product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price *</label>
          <input
            id="price"
            type="number"
            placeholder="Enter price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            placeholder="Enter product description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            id="imageUrl"
            placeholder="Enter image URL"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
          {imageUrl && <img src={imageUrl} alt="preview" className="product-preview" />}
        </div>

        <button type="submit" disabled={loading} className="primary">
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}
