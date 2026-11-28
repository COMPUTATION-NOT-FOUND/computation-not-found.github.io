---
title: Karachi air-quality forecaster
oneLiner: Forecasts Karachi's air quality 24, 48 and 72 hours ahead, retrains itself every day, and only replaces its model when a new one is measurably better.
status: live
stack: [Python, XGBoost, LightGBM, CatBoost, MongoDB Atlas, GitHub Actions, Streamlit]
links:
  demo: https://aqi-predictor-nevyp4kgy3hcsvztctp4m2.streamlit.app/
  code: https://github.com/COMPUTATION-NOT-FOUND/aqi-predictor
cover: /images/aqi.png
coverAlt: The forecast dashboard, showing the next three days of predicted AQI for Karachi.
metrics:
  - "24 / 48 / 72 h horizons"
  - "hourly features, daily training"
  - "8 model families compared"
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
  features in MongoDB Atlas. A second job trains models every day. Models are versioned in
  GridFS.
- **Models.** Ridge, XGBoost, LightGBM and CatBoost, tuned with Optuna, plus voting and
  stacking ensembles. Chronos-Bolt (zero-shot) and the CAMS forecast are kept as outside
  references.
- **Champion gates.** A new model must beat persistence ("tomorrow equals today"), must not
  overfit, and must reach an index of agreement of at least 0.15. Candidates that pass are
  ranked with TOPSIS, and the champion only changes when the winner is at least 1% better.
  This stops the live model from flipping on noise.
- **Dashboard.** Streamlit shows the forecast, the current champion and why it won.

## Result

The whole loop runs unattended: data arrives every hour, a model is trained every day, and
the dashboard always shows the model that passed the gates.

<!-- TODO(you): add the champion's current skill vs persistence for each horizon. -->

## What I'd do next

Add more monitoring stations around the city, and alert when a forecast crosses the
"unhealthy" threshold.
