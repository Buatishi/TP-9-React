import './App.css';
import Publicacion from './publicacion';

function App() {
  return (
    <div className="App">
      <div className="min-h-screen bg-gray-100 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Reactbook
        </h1>
        <Publicacion />
      </div>
    </div>
  );
}

export default App;