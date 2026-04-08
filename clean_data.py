import pandas as pd
import numpy as np

def clean_data(input_file="raw_fraud_data.csv", output_file="clean_fraud_data.csv"):
    print(f"Loading {input_file}...")
    df = pd.read_csv(input_file)
    
    print("\n--- Initial State ---")
    print(f"Total Rows: {len(df)}")
    print(df.isnull().sum())
    
    # 1. Handle missing values
    # For amounts, since they are heavily right-skewed, we'll fill NaN with median of normal transactions
    amount_median = df[df['is_fraud'] == 0]['amount'].median()
    df['amount'] = df['amount'].fillna(amount_median)
    
    # For locations, fill with 'Unknown'
    df['location'] = df['location'].fillna('Unknown')
    
    print("\nMissing values after mitigation:")
    print(df.isnull().sum())
    
    # 2. Convert timestamps
    # Using format='mixed' to handle the intentionally messy formats inserted
    print("\nConverting timestamps...")
    df['timestamp'] = pd.to_datetime(df['timestamp'], format='mixed')
    
    # Ensure it's sorted by time
    df = df.sort_values(by=['customer_id', 'timestamp'])
    
    # 3. Create Features
    print("Creating time-based and frequency features...")
    
    # Hour of day, Day of week
    df['hour_of_day'] = df['timestamp'].dt.hour
    df['day_of_week'] = df['timestamp'].dt.dayofweek
    
    # Calculate transaction frequency (transactions in last 24h per customer)
    # Using window rolling on customer_id
    df.set_index('timestamp', inplace=True)
    df['tx_freq_24h'] = df.groupby('customer_id')['transaction_id'].transform(lambda x: x.rolling('24h').count())
    
    # Calculate average spend in last 7 days per customer
    df['avg_spend_7d'] = df.groupby('customer_id')['amount'].transform(lambda x: x.rolling('7d').mean())
    df.reset_index(inplace=True)
    
    # Calculate difference from personal average
    # Add a pseudo overall average spend for the user to compare against
    user_avg = df.groupby('customer_id')['amount'].transform('mean')
    df['spend_vs_avg'] = (df['amount'] - user_avg) / (user_avg + 1e-5) # ratio of difference
    
    print("\n--- Final Clean State ---")
    print(df.head())
    
    df.to_csv(output_file, index=False)
    print(f"\nCleaned dataset saved as {output_file}!")

if __name__ == "__main__":
    clean_data()
