import "./App.css";
import Navbar from "./components/Navbar";
import ProductPage from "./components/ProductPage";
import NestedCheckbox from "./components/NestedCheckbox";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="container">
        {/* Task 1 — Figma layout */}
        <ProductPage />

        {/* Task 2 — Nested checkbox */}
        <section className="card">
          <h2 className="section-title">Task 2: Nested Checkbox</h2>
          <NestedCheckbox />
        </section>
      </main>
    </div>
  );
}

export default App;
