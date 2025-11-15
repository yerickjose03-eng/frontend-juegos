import { useState } from "react";

function App() {
  const juegos = [
    { nombre: "Subway Surfers", imagen: "https://upload.wikimedia.org/wikipedia/en/3/3e/Subway_Surfers_app_icon.png", url: "https://poki.com/es/g/subway-surfers" },
    { nombre: "Moto X3M", imagen: "https://images.crazygames.com/moto-x3m_16x9/20231102093120/moto-x3m_16x9-cover?auto=format%2Ccompress&q=75&cs=strip", url: "https://poki.com/es/g/moto-x3m" },
    { nombre: "Red Ball 4", imagen: "https://images.crazygames.com/red-ball-4_16x9/20230523135227/red-ball-4_16x9-cover?auto=format%2Ccompress&q=75&cs=strip", url: "https://poki.com/es/g/red-ball-4" },
    { nombre: "Rocket Soccer Derby", imagen: "https://images.crazygames.com/rocket-soccer-derby/20230818131756/rocket-soccer-derby-cover?auto=format%2Ccompress&q=75&cs=strip", url: "https://poki.com/es/g/rocket-soccer-derby" },
    { nombre: "Star Blogger: Left or Right", imagen: "https://poki.com/icons/star-blogger-left-or-right.png", url: "https://poki.com/es/g/star-blogger-left-or-right" },
    { nombre: "Temple Run 2", imagen: "https://upload.wikimedia.org/wikipedia/en/7/7d/Temple_Run_2_App_Logo.png", url: "https://poki.com/es/g/temple-run-2" },
    { nombre: "Stickman Hook", imagen: "https://poki.com/icons/stickman-hook.png", url: "https://poki.com/es/g/stickman-hook" },
    { nombre: "Fireboy and Watergirl", imagen: "https://poki.com/icons/fireboy-watergirl-forest-temple.png", url: "https://poki.com/es/g/fireboy-watergirl-forest-temple" },
    { nombre: "Venge.io", imagen: "https://poki.com/icons/venge-io.png", url: "https://poki.com/es/g/venge-io" },
    { nombre: "Tunnel Rush", imagen: "https://poki.com/icons/tunnel-rush.png", url: "https://poki.com/es/g/tunnel-rush" },
  ];

  const [hovered, setHovered] = useState(null);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 p-4 shadow-lg flex justify-between items-center border-b border-gray-800">
        <h1 className="text-3xl font-bold text-yellow-400">🎮 100 MIL</h1>
        <p className="text-sm text-gray-400">Centro de juegos — Jose Delgado</p>
      </header>

      {/* Galería de juegos */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {juegos.map((juego, i) => (
          <a
            key={i}
            href={juego.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="relative group overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 hover:scale-105 transform transition-all duration-300 shadow-md hover:shadow-yellow-500/20"
          >
            <img
              src={juego.imagen}
              alt={juego.nombre}
              className={`w-full h-48 object-cover transition-all duration-300 ${
                hovered === i ? "opacity-75" : "opacity-100"
              }`}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <h2 className="text-lg font-semibold text-yellow-400">
                {juego.nombre}
              </h2>
            </div>
          </a>
        ))}
      </main>
    </div>
  );
}

export default App;
