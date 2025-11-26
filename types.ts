
export interface User {
  username: string;
  isLoggedIn: boolean;
  balance: {
    USDT: number;
    BTC: number;
    ETH: number;
    BNB: number;
    [key: string]: number; // Allow dynamic access
  };
}

export interface Ticker {
  symbol: string;
  price: number;
  change24h: number; // Percentage
  volume: number;
  high: number;
  low: number;
}

export interface Order {
  price: number;
  amount: number;
  total: number;
  type: 'buy' | 'sell';
}

export enum View {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  ASSETS = 'ASSETS',
  ORDERS = 'ORDERS',
  TRADE = 'TRADE',
  EARN = 'EARN',
  BUY_CRYPTO = 'BUY_CRYPTO',
  FUTURES = 'FUTURES',
  SQUARE = 'SQUARE',
  MORE = 'MORE',
  REWARDS = 'REWARDS',
  REFERRAL = 'REFERRAL',
  ACCOUNT = 'ACCOUNT',
  SUB_ACCOUNTS = 'SUB_ACCOUNTS',
  SETTINGS = 'SETTINGS'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
