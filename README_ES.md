# Predicción de Demanda en Transporte Masivo Urbano usando Árboles de Decisión

## Descripción del Proyecto

Este proyecto aplica técnicas de inteligencia artificial para predecir la demanda en un sistema de transporte masivo urbano. Utilizamos árboles de decisión como modelo de aprendizaje supervisado, siguiendo los principios descritos en el capítulo 17 del libro "Minería de Datos" de José Palma Méndez (2008). El objetivo es desarrollar un modelo que ayude a optimizar la planificación y gestión del transporte público, identificando patrones en la demanda basados en variables socioeconómicas y operativas.

## Justificación del Uso de Árboles de Decisión y Reglas

Los árboles de decisión son una técnica de aprendizaje supervisado ampliamente utilizada en problemas de clasificación y regresión debido a sus ventajas en interpretabilidad y facilidad de uso. Según Palma Méndez (2008), en el capítulo 17, los árboles de decisión permiten modelar relaciones no lineales entre variables predictoras y la variable objetivo, dividiendo el espacio de características en regiones homogéneas mediante reglas de decisión simples.

### Ventajas Principales:
- **Interpretabilidad**: A diferencia de modelos más complejos como redes neuronales, los árboles de decisión generan reglas claras y comprensibles que pueden ser interpretadas por expertos en el dominio, facilitando la toma de decisiones en contextos urbanos.
- **Manejo de Datos Mixtos**: Pueden trabajar con variables categóricas y numéricas sin necesidad de transformaciones extensas, lo cual es ideal para datos del transporte que incluyen factores como horarios, días de la semana y características demográficas.
- **Robustez ante Valores Faltantes**: Los algoritmos de árboles manejan datos incompletos de manera efectiva, común en datasets reales de transporte.
- **Eficiencia Computacional**: Son rápidos de entrenar y no requieren gran poder computacional, permitiendo su aplicación en entornos con recursos limitados.

En el contexto del transporte masivo urbano, las reglas extraídas del árbol pueden revelar insights como "Si es hora pico y el día es laborable, entonces la demanda es alta", ayudando a operadores a ajustar frecuencias de servicio o recursos.

## Estructura del Proyecto

- `data/`: Contiene el dataset simulado generado para el proyecto.
- `notebooks/`: Notebook Jupyter con la implementación completa del modelo.
- `frontend/`: Interfaz web estática desarrollada con React y Tailwind CSS.
- `src/`: Código fuente adicional si es necesario.
- `requirements.txt`: Dependencias del proyecto.

## Instalación y Uso

### Modelo de Machine Learning
1. Clona el repositorio: `git clone https://github.com/tu-usuario/urban-transport-demand-ml.git`
2. Instala las dependencias: `pip install -r requirements.txt`
3. Ejecuta el notebook en `notebooks/modelo_arbol_decision.ipynb` para ver el entrenamiento y visualización.

### Interfaz Web
1. Navega al directorio frontend: `cd frontend`
2. Instala dependencias: `npm install`
3. Ejecuta el servidor de desarrollo: `npm run dev`
4. Abre http://localhost:5173 en tu navegador para ver la interfaz.

## Referencias

- Palma Méndez, J. (2008). Minería de Datos. Editorial Ra-Ma.