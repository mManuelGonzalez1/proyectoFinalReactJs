import Header from "./components/header.jsx";
import "./App.css";
import { Greating } from "./components/Greating.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="center">
          <Greating nombre="Manuel Felipe" />
        </section>
      </main>
    </>
  );
}

export default App;
