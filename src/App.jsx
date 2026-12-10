import { useState } from "react";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div>
          <h1>Bienvenidos a mi Ecomerce con React y Vite de Montacargas</h1>
        </div>
      </section>
    </>
  );
}

export default App;
