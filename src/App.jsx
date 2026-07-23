import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import Card from "./components/Card";

import sabilaaa from "./assets/sabilaaa.jpeg";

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
              Halo! Selamat datang di website React pertama saya.
              Saya sedang belajar React, component, dan membuat
              website modern.
            </p>
          </div>

          <Card />
        </main>

      </div>

      <Footer />
    </>
  );
}

export default App;