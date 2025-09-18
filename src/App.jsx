import { Header } from "./components/Header";
import { FooterSection } from "./components/FooterSection";

function App() {
  return (
    <div>
      <div className="container p-[20px] rounded-lg shadow shadow-slate-400 max-w-full mt-2 b">
        <Header />
        <FooterSection />
      </div>
    </div>
  );
}

export default App;
