import React from "react"; // Import React to use JSX
import { Link } from "react-router-dom"; // Import Link to navigate to other pages

function Home() {
  return (
    <div>
      {/* Hero section */}
      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container">
          {/* Main title */}
          <h1 className="display-5 fw-bold">Welcome to Our BookStore</h1>
          {/* Short description */}
          <p className="col-md-8 fs-4">
            Find your favorite books, explore new categories, and enjoy reading!
          </p>
          {/* Button linking to Catalog page */}
          <Link to="/catalog" className="btn btn-primary btn-lg">
            Browse Books
          </Link>
        </div>
      </div>

      {/* Feature section */}
      <div className="row text-center">
        <div className="col-md-4">
          <h3>Wide Collection</h3>
          <p>Books from all genres: fiction, science, mystery, and more.</p>
        </div>
        <div className="col-md-4">
          <h3>Affordable Prices</h3>
          <p>Great deals and discounts on popular books.</p>
        </div>
        <div className="col-md-4">
          <h3>Fast Delivery</h3>
          <p>Quick and safe delivery to your doorstep.</p>
        </div>
      </div>
    </div>
  );
}

export default Home; // Export so App.js can use it
