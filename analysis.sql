-- SQL Analysis Script for Fraud Detection

-- Note: This is written in standard SQL (PostgreSQL/MySQL dialect).
-- In a real environment, you'd load the 'clean_fraud_data.csv' into a table named 'transactions'.

-- 1. Overall Fraud Rate Percentage
SELECT 
    COUNT(*) as total_transactions,
    SUM(is_fraud) as fraud_transactions,
    ROUND((SUM(is_fraud) * 100.0) / COUNT(*), 2) as fraud_rate_percentage
FROM transactions;


-- 2. Fraud by Transaction Type (Merchant)
SELECT 
    merchant_type,
    COUNT(*) as total_txn,
    SUM(is_fraud) as fraud_txn,
    ROUND((SUM(is_fraud) * 100.0) / COUNT(*), 2) as fraud_rate_pct
FROM transactions
GROUP BY merchant_type
ORDER BY fraud_rate_pct DESC;


-- 3. Fraud by Location
SELECT 
    location,
    COUNT(*) as total_txn,
    SUM(is_fraud) as fraud_txn,
    ROUND((SUM(is_fraud) * 100.0) / COUNT(*), 2) as fraud_rate_pct
FROM transactions
GROUP BY location
ORDER BY fraud_txn DESC
LIMIT 10;


-- 4. Fraud by Time (Day of Week)
SELECT 
    day_of_week,
    COUNT(*) as total_txn,
    SUM(is_fraud) as fraud_txn,
    ROUND((SUM(is_fraud) * 100.0) / COUNT(*), 2) as fraud_rate_pct
FROM transactions
GROUP BY day_of_week
ORDER BY fraud_rate_pct DESC;


-- 5. Top High-Risk Customers (Customers with multiple distinct fraudulent transactions)
SELECT 
    customer_id,
    COUNT(*) as total_txn,
    SUM(is_fraud) as fraud_txn_count,
    SUM(CASE WHEN is_fraud = 1 THEN amount ELSE 0 END) as total_fraud_amount
FROM transactions
GROUP BY customer_id
HAVING SUM(is_fraud) > 0
ORDER BY fraud_txn_count DESC, total_fraud_amount DESC
LIMIT 20;


-- 6. Average Transaction Value (Fraud vs Non-Fraud)
SELECT 
    is_fraud,
    COUNT(*) as num_transactions,
    ROUND(AVG(amount), 2) as avg_amount,
    ROUND(MAX(amount), 2) as max_amount,
    ROUND(MIN(amount), 2) as min_amount
FROM transactions
GROUP BY is_fraud;


-- 7. Identify Suspicious Behavior Patterns (High Frequency + High Amount vs Average)
-- Flags users testing small amounts and then attempting large amounts (spend_vs_avg > 5)
SELECT 
    transaction_id,
    customer_id,
    amount,
    avg_spend_7d,
    spend_vs_avg,
    tx_freq_24h,
    is_fraud
FROM transactions
WHERE tx_freq_24h > 5 AND spend_vs_avg > 3
ORDER BY spend_vs_avg DESC
LIMIT 50;
