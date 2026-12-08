import Header from './Header';
import About from './About';
import Projects from './Projects';
import './App.css';

function App() {
  return (
    <div className="main-card">
      <Header />
      <div className="card-body">
        <About />
        <Projects />
      </div>
    </div>
  );
}

export default App;