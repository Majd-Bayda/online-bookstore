import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 p-4 text-center">
      <div className="container">
        <p>&copy; 2025 Online Bookstore. All rights reserved.</p>
        <p>
          Follow us on{" "}
          <a href="https://facebook.com" className="text-white">Facebook</a>{" "}
          |{" "}
          <a href="https://twitter.com" className="text-white">Twitter</a>{" "}
          |{" "}
          <a href="https://instagram.com" className="text-white">Instagram</a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;

