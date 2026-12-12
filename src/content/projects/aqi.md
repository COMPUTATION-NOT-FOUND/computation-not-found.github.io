---
title: Karachi Air-Quality Forecaster
oneLiner: Automated 24/48/72-hour AQI forecasting pipeline for Karachi that retrains daily and promotes models only through strict champion gates.
track: ai
status: live
stack: [Python, XGBoost, LightGBM, CatBoost, MongoDB Atlas, GitHub Actions, Streamlit]
links:
  demo: https://aqi-predictor-nevyp4kgy3hcsvztctp4m2.streamlit.app/
  code: https://github.com/COMPUTATION-NOT-FOUND/aqi-predictor
cover: /images/aqi.png
coverAlt: The forecast dashboard showing the next three days of predicted AQI for Karachi.
headlineMetric: "Hourly ingestion · Daily auto-retrain · 8 model families"
metrics:
  - "24 / 48 / 72 h horizons"
  - "hourly features, daily training"
  - "8 model families compared"
  - "$0/month free-tier MLOps"
sleeps: true
featured: true
order: 2
---

## Problem

Karachi has some of the worst air in the world, and the useful question for most people is
simple: will tomorrow be worse than today? A forecast is only useful if it keeps working,
so the system has to keep collecting data and retraining on its own.

## Approach

- **Pipeline.** A GitHub Actions job fetches weather and pollutant data every hour and stores
  features in MongoDB Atlas. A second job trains models every day, versioning artifacts in GridFS.
- **Models.** Ridge, XGBoost, LightGBM, and CatBoost tuned with Optuna, plus voting and
  stacking ensembles. Chronos-Bolt (zero-shot) and the CAMS forecast serve as outside references.
- **Champion gates.** A new model must beat persistence ("tomorrow equals today"), stay below
  overfitting ceilings, and reach an index of agreement ≥ 0.15. Passing candidates are ranked
  with TOPSIS, and the champion only switches when the winner is at least 1% better.
- **Dashboard.** Streamlit displays the 3-day horizon forecast, active champion metrics, and why it won.

## Result

The whole loop runs unattended on free infrastructure: hourly features land in MongoDB Atlas,
daily training evaluates all candidate families, and the dashboard serves only gated champions.

## What I'd do next

Add more monitoring stations around the city, and push alerts when a forecast crosses the
unhealthy threshold.
