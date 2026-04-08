# 🛡️ Fraud Detection & Risk Analytics Dashboard

An end-to-end data analytics and machine learning project focused on identifying anomalous behavior, mitigating risk, and providing a dynamic simulation engine for monitoring operational friction.

## 🚀 Features

* **Advanced React/Vite Dashboard**: High-end glassmorphism visualizations built natively utilizing CSS flex architecture.
* **Fraud Simulator**: Interactive logic parameters allowing users to dynamically simulate strictness against operational cost friction.
* **Live Anomaly Rule System**: Rule-based detection stream tracking criteria like `Transaction > 3x Base Average` or `High-Frequency Spikes`. 
* **Machine Learning Python Model**: Implementation of Logistic Regression & Decision Trees successfully pushing ROC-AUC to 0.96.
* **Extensive SQL Reporting**: Robust analytic breakdowns detailing fraud occurrences across Location, Merchant stringency, and User profiles.

## 📁 Repository Structure
* `/dashboard` - Interactive React + Vite Dashboard Simulator Application.
* `generate_raw_data.py` - Synthesizes 50k pseudo-random dirty transactions simulating typical credit/debit logs.
* `clean_data.py` - Scrubs missing values and builds extensive feature-engineered variables like `tx_freq_24h`.
* `fraud_model.py` - Leverages Scikit-learn for advanced modeling.
* `analysis.sql` - Core logic blocks for data warehouse operations.

## 💻 Tech Stack
- **Dashboard**: React 19, Vite, Lucide-React
- **Backend/Data Science**: Python, Pandas, Scikit-Learn, NumPy
- **Querying**: Standard SQL (PostgreSQL/MySQL logic)

## ⚡ Quick Start
1. **Run the Dashboard locally:**
   ```bash
   cd dashboard
   npm install
   npm run dev
   ```
2. **Execute Python scripts (Ensure Python 3+ is installed):**
   ```bash
   python generate_raw_data.py
   python clean_data.py
   python fraud_model.py
   ```
