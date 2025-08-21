import SectionTitle from "./components/SectionTitle";
import Features from "./components/Features";

function App() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      <div style={{ padding: "5rem 1.5rem" }}>
        <SectionTitle
          title="What It Does"
          subtitle="Stop manually sifting through countless job listings. Our platform handles the entire front-end of your outreach process."
        />
        <Features />
      </div>
    </div>
  );
}

export default App;
