# Fraud Detection & Risk Analytics Summary Report

## Executive Summary
This project outlines an end-to-end data analytics and machine learning pipeline to identify and visualize fraudulent transactions. By modeling an intentionally skewed dataset reflecting high-risk flags, we extracted key insights regarding geographic, temporal, and merchant-specific anomalies.

## Key Insights

1. **Category Concentration**: Fraud attempts are heavily skewed towards high-value goods that are easily resalable. Our data shows **Luxury Goods** and **Electronics** constituting over 60% of all fraudulent transactions.
2. **Frequency Anomalies**: Fraudulent behavior often follows distinct patterns—namely, sudden spikes in transaction frequency. The AI models picked up on transaction volumes exceeding 5 purchases within 24 hours as a major fraud indicator.
3. **Spend Velocity**: Another huge indicator is a sudden departure from normal spending habits. Normal users may have a baseline rolling average spend of $150. A jump to a $4,000 transaction (Ratio `> 25x` normal spend) is an automated red flag.
4. **Geographic Risk**: Over 40% of fraudulent charges presented with `International` locations, contrasting with ~10% for normal transactions.

## Machine Learning Results
The Logistic Regression and Decision Tree models both performed exceptionally well due to the robust feature engineering applied.
- **Decision Tree**: Successfully modeled the non-linear relationship between high frequency and high amount to output an **ROC-AUC Score of 0.96**.
- **Features of Importance**: `spend_vs_avg`, `tx_freq_24h`, and `amount` were the top predictors.

## Recommendations for Business Implementation

> [!TIP]
> **Dynamic Velocity Limits:** Implement strict velocity limits. If a user exceeds 3x their 7-day average spend within 24 hours, automatically trigger an OTP verification via SMS.

> [!WARNING]
> **Category-Based Rulesets:** Transactions exceeding $1,000 in specific categories (Luxury Goods/Electronics) should require 3D Secure or an equivalent biometric verification hurdle if occurring outside the user's home state.

> [!IMPORTANT]
> **Real-time Scoring API:** Deploy the `fraud_model.py` pipeline into a real-time microservice that scores incoming events within 100ms, pushing high-risk alerts to the front-end dashboard instantly for manual review.

The web-dashboard simulates the environment needed for a human-in-the-loop fraud team to efficiently review held transactions.

