import Hero from "./Hero";
import Features from "./features";
import Footer from "./Footer";

function Home() {
  return (
    <div className="app-shell">
      <main className="app-main">
        <Hero />
      </main>
      <Features />
      <Footer />
    </div>
  );
}

export default Home;
