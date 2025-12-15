function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center">
            Predicción de Demanda en Transporte Masivo Urbano
          </h1>
          <p className="text-center mt-2">
            Usando Árboles de Decisión y Aprendizaje Supervisado
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Descripción */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Descripción del Proyecto</h2>
          <p className="text-gray-700 leading-relaxed">
            Este proyecto aplica inteligencia artificial para predecir la demanda en sistemas de transporte masivo urbano.
            Utilizamos árboles de decisión como modelo de aprendizaje supervisado, siguiendo principios del capítulo 17
            del libro "Minería de Datos" de José Palma Méndez (2008).
          </p>
        </section>

        {/* Justificación */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Justificación del Uso de Árboles de Decisión</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li><strong>Interpretabilidad:</strong> Generan reglas claras y comprensibles para expertos en el dominio.</li>
              <li><strong>Manejo de Datos Mixtos:</strong> Trabajan con variables categóricas y numéricas sin transformaciones complejas.</li>
              <li><strong>Robustez:</strong> Manejan valores faltantes y datos ruidosos de manera efectiva.</li>
              <li><strong>Eficiencia:</strong> Rápidos de entrenar y no requieren gran poder computacional.</li>
            </ul>
          </div>
        </section>

        {/* Variables */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Variables Utilizadas</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-semibold mb-2">Variables Predictoras</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Hora del día</li>
                <li>• Día de la semana</li>
                <li>• Estación del año</li>
                <li>• Temperatura</li>
                <li>• Eventos especiales</li>
                <li>• Población en la zona</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-semibold mb-2">Variable Objetivo</h3>
              <p className="text-sm text-gray-600">
                Nivel de demanda: Baja, Media, Alta
              </p>
            </div>
          </div>
        </section>

        {/* Resultados */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Resultados y Interpretación</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <p className="text-gray-700 mb-4">
              El modelo alcanza una precisión aproximada del 85% en el conjunto de prueba.
              Las reglas extraídas permiten identificar patrones como:
            </p>
            <div className="bg-gray-100 p-4 rounded">
              <p className="text-sm font-mono">
                "Si es hora pico en día laborable, entonces demanda = alta"
              </p>
            </div>
          </div>
        </section>

        {/* Enlaces */}
        <section className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Explora Más</h2>
          <div className="space-x-4">
            <a
              href="https://github.com/tu-usuario/urban-transport-demand-ml"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en GitHub
            </a>
            <a
              href="./notebooks/modelo_arbol_decision.ipynb"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Ver Notebook
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 mt-8">
        <div className="container mx-auto px-4 text-center">
          <p>Proyecto desarrollado con Python, scikit-learn y React. Basado en Palma Méndez (2008).</p>
        </div>
      </footer>
    </div>
  )
}

export default App
