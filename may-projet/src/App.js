import './App.css';
import "@radix-ui/themes/styles.css";
import Header from './componant/header-1/header';
import Home from './componant/hero-2/home';
import About from './componant/About-3/about';
import Serveses from './componant/serves-4/serveses'; 
import Skills from './componant/sikilsjs/skills';


function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <About />
      <Serveses /> 
      <Skills />
    </div>
  );
}

export default App;
