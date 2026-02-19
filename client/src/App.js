import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [countInStock, setCountInStock] = useState("");

  // Fetch Products
  const fetchProducts = () => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Add Product
  const addProduct = () => {
    fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price,
        description,
        countInStock
      })
    })
      .then((res) => res.json())
      .then(() => {
        fetchProducts();
        setName("");
        setPrice("");
        setDescription("");
        setCountInStock("");
      })
      .catch((err) => console.log(err));
  };

  // Delete Product
  const deleteProduct = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then(() => fetchProducts())
      .catch((err) => console.log(err));
  };

  // Update Product
  const updateProduct = (id) => {
    fetch(`http://localhost:5000/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price,
        description,
        countInStock
      })
    })
      .then((res) => res.json())
      .then(() => {
        fetchProducts();
        setName("");
        setPrice("");
        setDescription("");
        setCountInStock("");
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>

      {/* Form */}
      <div>
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Stock"
          value={countInStock}
          onChange={(e) => setCountInStock(e.target.value)}
        />
        <br /><br />

        <button onClick={addProduct}>Add Product</button>
      </div>

      <hr />

      {/* Product List */}
      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px 0"
          }}
        >
          <h3>{product.name}</h3>
          <p>₹ {product.price}</p>
          <p>{product.description}</p>
          <p>Stock: {product.countInStock}</p>

          <button
            onClick={() => deleteProduct(product._id)}
            style={{ background: "red", color: "white" }}
          >
            Delete
          </button>

          <button
            onClick={() => updateProduct(product._id)}
            style={{
              background: "green",
              color: "white",
              marginLeft: "10px"
            }}
          >
            Update
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
