# Urban Mass Transport Demand Prediction using Decision Trees

## Project Description

This project applies artificial intelligence techniques to predict demand in an urban mass transportation system. We use decision trees as a supervised learning model, following the principles described in chapter 17 of the book "Data Mining" by José Palma Méndez (2008). The goal is to develop a model that helps optimize public transportation planning and management, identifying demand patterns based on socioeconomic and operational variables.

## Justification for the Use of Decision Trees and Rules

Decision trees are a widely used supervised learning technique in classification and regression problems due to their advantages in interpretability and ease of use. According to Palma Méndez (2008), in chapter 17, decision trees allow modeling non-linear relationships between predictor variables and the target variable, dividing the feature space into homogeneous regions through simple decision rules.

### Main Advantages:
- **Interpretability**: Unlike more complex models like neural networks, decision trees generate clear and understandable rules that can be interpreted by domain experts, facilitating decision-making in urban contexts.
- **Handling Mixed Data**: They can work with categorical and numerical variables without extensive transformations, which is ideal for transportation data including factors such as schedules, days of the week, and demographic characteristics.
- **Robustness to Missing Values**: Tree algorithms handle incomplete data effectively, common in real transportation datasets.
- **Computational Efficiency**: They are fast to train and do not require significant computational power, allowing their application in resource-constrained environments.

In the context of urban mass transportation, the rules extracted from the tree can reveal insights such as "If it is peak hour and the day is a weekday, then demand is high", helping operators adjust service frequencies or resources.

## Project Structure

- `data/`: Contains the simulated dataset generated for the project.
- `notebooks/`: Jupyter notebook with the complete model implementation.
- `frontend/`: Static web interface developed with React and Tailwind CSS.
- `src/`: Additional source code if necessary.
- `requirements.txt`: Project dependencies.

## Installation and Usage

### Machine Learning Model
1. Clone the repository: `git clone https://github.com/your-username/urban-transport-demand-ml.git`
2. Install dependencies: `pip install -r requirements.txt`
3. Run the notebook in `notebooks/modelo_arbol_decision.ipynb` to see training and visualization.

### Web Interface
1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open http://localhost:5173 in your browser to view the interface.

## Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/urban-transport-demand-ml.git
   cd urban-transport-demand-ml
   ```

2. **Set up the Python environment**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up the frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Run the Jupyter notebook**
   - Open `notebooks/modelo_arbol_decision.ipynb` in Jupyter Lab or Notebook
   - Execute all cells to train the model and visualize results

## Features

- Simulated dataset with realistic urban transport variables
- Decision tree model training and evaluation
- Tree visualization
- Rule extraction and interpretation
- Responsive web interface for project presentation

## Technologies Used

- **Backend/Model**: Python, pandas, scikit-learn, matplotlib, seaborn
- **Frontend**: React, Tailwind CSS, Vite
- **Documentation**: Jupyter Notebook

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## References

- Palma Méndez, J. (2008). Data Mining. Ra-Ma Editorial.