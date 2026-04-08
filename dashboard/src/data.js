// Extended Mocks for Advanced Fraud Analytics

export const kpiBaseData = {
    totalTransactions: 50000,
    totalVolume: 14200000, // numeric for simulator
    baseFraudRate: 3.01,
    baseFraudLoss: 428500,
    lossTrend: "+12.4%",
    txTrend: "+5.2%",
};

// Hourly data showing the 12-4AM spike
export const hourlyBehaviorData = [
  { hour: '12 AM', normal: 1200, fraud: 150 },
  { hour: '1 AM',  normal: 800,  fraud: 220 },
  { hour: '2 AM',  normal: 500,  fraud: 280 },
  { hour: '3 AM',  normal: 400,  fraud: 310 },
  { hour: '4 AM',  normal: 450,  fraud: 190 },
  { hour: '5 AM',  normal: 1000, fraud: 60 },
  { hour: '8 AM',  normal: 3500, fraud: 40 },
  { hour: '12 PM', normal: 4800, fraud: 55 },
  { hour: '4 PM',  normal: 4200, fraud: 45 },
  { hour: '8 PM',  normal: 2900, fraud: 80 },
];

export const merchantData = [
    { name: 'Luxury Goods', value: 35 },
    { name: 'Electronics', value: 28 },
    { name: 'Travel', value: 15 },
    { name: 'Online Subs', value: 10 },
    { name: 'Retail', value: 8 },
    { name: 'Others', value: 4 },
];

// 0-100 Customer Risk Score Integration
export const recentAlerts = [
    { id: 'TXN-A8F92B1C', customerId: 'CUST_4922', riskScore: 92, amount: '$4,520', location: 'International', type: 'Luxury Goods', status: 'Blocked' },
    { id: 'TXN-C3D4E5F6', customerId: 'CUST_1034', riskScore: 15, amount: '$125', location: 'New York, NY', type: 'Groceries', status: 'Passed' },
    { id: 'TXN-B7A8C9D0', customerId: 'CUST_7718', riskScore: 84, amount: '$2,850', location: 'International', type: 'Electronics', status: 'Review' },
    { id: 'TXN-E1F2G3H4', customerId: 'CUST_9021', riskScore: 8,  amount: '$18', location: 'Miami, FL', type: 'Online Subs', status: 'Passed' },
    { id: 'TXN-I5J6K7L8', customerId: 'CUST_3345', riskScore: 68, amount: '$850', location: 'Los Angeles', type: 'Travel', status: 'Review' },
];

// Anomaly logic streaming mock
export const liveAnomalies = [
    { time: '14:22:01', rule: 'Amount > 3x Average Spend', severity: 'Critical', region: 'RU' },
    { time: '14:21:45', rule: '5 Transactions in 1 Min', severity: 'High', region: 'BR' },
    { time: '14:20:12', rule: 'New Device + High Amount', severity: 'Critical', region: 'CN' },
    { time: '14:19:05', rule: 'Mismatched Billing/Shipping', severity: 'Medium', region: 'US' }
];

// Geo Data markers for the World Map
export const geoMarkers = [
  { markerOffset: -15, name: "Moscow (High Risk)", coordinates: [37.6173, 55.7558], size: 8, color: '#f85149' },
  { markerOffset: 25,  name: "Sao Paulo (High Risk)", coordinates: [-46.6333, -23.5505], size: 6, color: '#f85149' },
  { markerOffset: -15, name: "New York (Normal)", coordinates: [-74.006, 40.7128], size: 4, color: '#2f81f7' },
  { markerOffset: 25,  name: "London (Normal)", coordinates: [-0.1276, 51.5072], size: 4, color: '#2f81f7' },
  { markerOffset: -15, name: "Shanghai (High Risk)", coordinates: [121.4737, 31.2304], size: 7, color: '#ab7df8' },
];
