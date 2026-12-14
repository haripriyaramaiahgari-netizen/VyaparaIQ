# VyaparaIQ
### AI-Powered Business Growth and Intelligence Platform

**Know your business. Understand your numbers. Make smarter decisions.**

VyaparaIQ is a business analytics and intelligence platform designed to help businesses understand their financial performance through data-driven insights.

It analyses business revenue and expenses, calculates profitability, identifies business performance trends, and provides intelligent insights to support better decision-making.

## Live Demo

🚀 **Deployed Website:** https://vyaparaiq-frontend.onrender.com/

**Backend API:** https://vyaparaiq.onrender.com/

**API Health Check:** https://vyaparaiq.onrender.com/health

## Key Features

- **Business Analytics:** Analyse revenue, expenses, net profit, and profit margin.
- **Monthly Performance Analysis:** Understand monthly revenue, expenses, and profit trends.
- **Business Health Score:** Evaluate overall business financial performance.
- **Smart Business Problem Detector:** Identify potential business performance issues.
- **Smart Business Action Plan:** Generate actionable suggestions based on business performance.
- **Revenue vs Expenses Chart:** Visualise financial performance.
- **ML-Based Anomaly Detection:** Detect unusual patterns in business financial records when sufficient data is available.
- **CSV Upload:** Upload business data for analysis.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Data Processing | Pandas, NumPy |
| Machine Learning | Scikit-learn |
| API Documentation | Swagger UI |
| Version Control | Git and GitHub |

## Project Structure

```text
VyaparaIQ/
│
├── backend/
│   ├── main.py
│   ├── models/
│   ├── routes/
│   └── services/
│       ├── business_analytics.py
│       ├── anomaly_detection.py
│       └── convert_superstore.py
│
├── datasets/
│   ├── healthy_business.csv
│   ├── loss_making_business.csv
│   ├── online_retail.csv
│   ├── sample_business_30.csv
│   ├── struggling_business.csv
│   ├── superstore_business.csv
│   └── superstore.csv
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd VyaparaIQ
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate it on Windows:

```powershell
.venv\Scripts\Activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the Backend

Run this command from the main project directory:

```bash
uvicorn backend.main:app --reload --port 8000
```

The backend will be available at:

`http://127.0.0.1:8000`

### 5. Open the Frontend

Open `frontend/index.html` using VS Code Live Server.

The local frontend address is typically:

`http://127.0.0.1:5500`

## API Documentation and Testing

VyaparaIQ uses FastAPI to provide backend REST API services.

FastAPI automatically generates interactive API documentation through **Swagger UI**.

Swagger UI helps developers:
- Explore available API endpoints.
- Submit sample business records.
- Test the business analysis API.
- Inspect API responses and HTTP status codes.
- Verify backend functionality.

### Available API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Backend health check |
| POST | `/api/analyse` | Business analytics and anomaly detection |

### Swagger UI

Open the following address when running locally:

`http://127.0.0.1:8000/docs`

**Note:** Swagger UI is a developer testing and API documentation interface. It is not the main user interface of VyaparaIQ. Users interact with the frontend dashboard.

## Input Data Format

The analysis API accepts business records containing:

| Field | Type | Description |
|---|---|---|
| date | String | Business record date |
| revenue | Float | Revenue generated |
| expenses | Float | Expenses incurred |

Example CSV structure:

```csv
date,revenue,expenses
2026-01-01,10000,6000
2026-02-01,15000,8000
2026-03-01,12000,9000
```

## Machine Learning Anomaly Detection

VyaparaIQ includes an experimental ML-based anomaly detection component.

It attempts to identify unusual patterns in business financial records. The anomaly detection component requires at least 10 records to run.

When insufficient data is available, the API returns an appropriate availability message instead of running the experiment.

## Deployment

VyaparaIQ is deployed using separate frontend and backend hosting.

- **Live Frontend:** https://vyaparaiq-frontend.onrender.com/
- **Backend API:** https://vyaparaiq.onrender.com/
- **API Health Check:** https://vyaparaiq.onrender.com/health
- **Source Code:** GitHub repository.

The frontend communicates with the deployed FastAPI backend to process uploaded business data and display analytics.

## Future Enhancements

- Advanced business forecasting.
- Improved anomaly detection.
- More detailed business performance reports.
- Enhanced financial insights.
- Additional business decision-support features.

## Author

**R. Haripriya**

B.Tech – Computer Science and Engineering (Artificial Intelligence and Machine Learning)

Creator and Developer of VyaparaIQ – AI-Powered Business Growth and Intelligence Platform.

Built with Python, FastAPI, JavaScript, and Machine Learning.