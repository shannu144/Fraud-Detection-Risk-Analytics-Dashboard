import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta
import uuid

np.random.seed(42)
random.seed(42)

NUM_RECORDS = 50000

# Base parameters
customers = [str(uuid.uuid4())[:8] for _ in range(2000)]
merchants = ['Retail', 'Travel', 'Food', 'Electronics', 'Online Subscriptions', 'Gas Station', 'Luxury Goods', 'Groceries']
locations = ['New York, NY', 'Los Angeles, CA', 'Miami, FL', 'Chicago, IL', 'Austin, TX', 'Seattle, WA', 'International', np.nan]

data = []
start_date = datetime(2023, 1, 1)

for _ in range(NUM_RECORDS):
    is_fraud = np.random.choice([0, 1], p=[0.97, 0.03])
    customer = random.choice(customers)
    merchant = random.choice(merchants)
    
    # Intentionally messy locations with formatting issues and missing values
    loc = random.choice(locations)
    
    if is_fraud:
        # Fraud characteristics: Higher amount, often International, specific merchants
        amount = np.random.lognormal(mean=6, sigma=1.5)  # Larger amounts
        if random.random() < 0.4: loc = 'International'
        if random.random() < 0.6: merchant = random.choice(['Electronics', 'Luxury Goods', 'Travel'])
    else:
        # Normal characteristics
        amount = np.random.lognormal(mean=3, sigma=1) 
    
    # Introduce NaN for some amounts to require data cleaning
    if random.random() < 0.02:
        amount = np.nan
        
    # Generate timestamp, sometimes as string, sometimes as irregular format
    days_offset = random.randint(0, 365)
    seconds_offset = random.randint(0, 86400)
    tx_datetime = start_date + timedelta(days=days_offset, seconds=seconds_offset)
    
    # Intentionally messy timestamps
    rand_ts = random.random()
    if rand_ts < 0.1:
        ts = tx_datetime.strftime('%m/%d/%Y %H:%M') # US format
    elif rand_ts < 0.2:
        ts = tx_datetime.strftime('%d-%m-%Y %H:%M:%S') # EU format
    else:
        ts = tx_datetime.isoformat() # ISO format

    
    data.append({
        'transaction_id': f"TXN-{str(uuid.uuid4())[:12].upper()}",
        'customer_id': customer,
        'merchant_type': merchant,
        'amount': round(amount, 2) if not pd.isna(amount) else amount,
        'location': loc,
        'timestamp': ts,
        'is_fraud': is_fraud
    })

df = pd.DataFrame(data)
df.to_csv('raw_fraud_data.csv', index=False)
print("Generated raw_fraud_data.csv successfully!")
