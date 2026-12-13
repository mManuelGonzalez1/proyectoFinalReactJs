import { useState } from "react";
import { Header } from "./components/header.jsx";

import "./App.css";

function App() {
  return (
    <>
      <Header />
      <section id="center">
        <div>
          <h1>Bienvenidos a mi Ecomerce con React y Vite de Montacargas</h1>
        </div>
      </section>
    </>
  );
}

export default App;
