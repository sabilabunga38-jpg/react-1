import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ProductCard from "./components/ProductCard";
import Counter from "./components/Counter";
import sabilaaa from "./assets/sabilaaa.jpeg";

import cheesecake from "./assets/products/cheesecake.png";
import latte from "./assets/products/latte.png";
import cake from "./assets/products/cake.png";
import soda from "./assets/products/soda.png";
import cupcake from "./assets/products/cupcake.png";
import cookies from "./assets/products/cookies.png";

function App() {
  return (
    <>
      <Header />

      <div className="layout">
        <Sidebar />

        <main>
          <div className="container">
            <img
              src={sabilaaa}
              alt="Foto Sabila"
              className="profile-image"
            />

            <h1>Sabila Bunga Sakinah</h1>

            <h3>Front-End Developer</h3>

            <p>
              Halo! Selamat datang di Blue Ocean Cafe 💙.
              Website ini dibuat menggunakan React untuk
              belajar component dan props.
            </p>
          </div>

          <div className="product-section">
            <h2>Blue Ocean Cafe 💙</h2>

            <div className="product-list">

              <ProductCard
                nama="Blueberry Cheesecake"
                harga="Rp45.000"
                gambar={cheesecake}
              />

              <ProductCard
                nama="Blue Ocean Latte"
                harga="Rp35.000"
                gambar={latte}
              />

              <ProductCard
                nama="Ocean Blue Cake"
                harga="Rp50.000"
                gambar={cake}
              />

              <ProductCard
                nama="Blue Lagoon Soda"
                harga="Rp30.000"
                gambar={soda}
              />

              <ProductCard
                nama="Sky Blue Cupcake"
                harga="Rp25.000"
                gambar={cupcake}
              />

              <ProductCard
                nama="Blueberry Cloud Cookies"
                harga="Rp20.000"
                gambar={cookies}
              />

            </div>
          </div>
            <Counter />
        </main>
      </div>

      <Footer />
    </>
  );
}

export default App;