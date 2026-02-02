# Migration Pattern Analyzer

A web-based application for analyzing migration GPS data from CSV files. The system clusters migration points into **resting areas** and **stopover areas** using **K-Means clustering** and visualizes the results on an interactive map.

---

## 🚀 Features

- CSV file upload containing migration GPS data  
- Clustering of migration points into resting and stopover areas using K-Means  
- Data processing and analysis with Pandas and NumPy  
- RESTful backend API for clustering workflows  
- Interactive geospatial visualization using Leaflet maps  

---

## 🧠 Methodology

- GPS data is parsed from CSV files  
- Preprocessing and feature extraction using Pandas and NumPy  
- Unsupervised clustering using K-Means (Scikit-learn)  
- Clustered coordinates rendered on an interactive Leaflet map  

---

## 🛠 Tech Stack

**Backend**
- FastAPI  
- Scikit-learn  
- Pandas  
- NumPy  

**Frontend**
- React  
- Leaflet.js  

**Machine Learning**
- K-Means Clustering  

---

## 📂 Project Structure

