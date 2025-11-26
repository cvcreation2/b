import React from 'react';
import { User, Ticker } from '../types';

interface AssetsProps {
  user: User;
  tickers: Ticker[];
}

const Assets: React.FC<AssetsProps> = ({ user, tickers }) => {
  const getUsdtValue = (amount: number, symbol: string) => {
    if (symbol === 'USDT') return amount;
    const ticker = tickers.find(t => t.symbol === symbol);
    return ticker ? amount * ticker.price : 0;
  };
  
  const btcPrice = tickers.find(t => t.symbol === 'BTC')?.price || 1;

  return (
    <div className="max-w-6xl mx-auto space-y-6 p-8 animate-fade-in">
        <div className="bg-binance-card p-6 rounded-lg border border-binance-line">
            <h2 className="text-2xl font-bold text-white mb-6">Fiat and Spot Balance</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                  <thead className="bg-binance-bg text-binance-textSub text-xs uppercase">
                      <tr>
                          <th className="px-6 py-3">Asset</th>
                          <th className="px-6 py-3">Total Balance</th>
                          <th className="px-6 py-3">Available</th>
                          <th className="px-6 py-3">BTC Value</th>
                          <th className="px-6 py-3 text-right">Action</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-binance-line text-white">
                      {Object.entries(user.balance).map(([symbol, val]) => {
                          const amount = val as number;
                          if (amount <= 0) return null;
                          const usdtVal = getUsdtValue(amount, symbol);
                          const btcVal = usdtVal / btcPrice;

                          return (
                              <tr key={symbol} className="hover:bg-binance-line/30 transition">
                                  <td className="px-6 py-4 flex items-center gap-3">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${symbol === 'BTC' ? 'bg-orange-500' : symbol === 'ETH' ? 'bg-blue-600' : 'bg-green-500'}`}>
                                          {symbol[0]}
                                      </div>
                                      <div>
                                          <div className="font-bold">{symbol}</div>
                                          <div className="text-xs text-binance-textSub">Crypto</div>
                                      </div>
                                  </td>
                                  <td className="px-6 py-4 font-mono">{amount.toFixed(4)}</td>
                                  <td className="px-6 py-4 font-mono">{amount.toFixed(4)}</td>
                                  <td className="px-6 py-4 text-binance-textSub font-mono">{btcVal.toFixed(8)}</td>
                                  <td className="px-6 py-4 text-right space-x-3">
                                      <span className="text-binance-primary hover:text-binance-primaryHover cursor-pointer text-sm">Deposit</span>
                                      <span className="text-binance-primary hover:text-binance-primaryHover cursor-pointer text-sm">Withdraw</span>
                                      <span className="text-binance-primary hover:text-binance-primaryHover cursor-pointer text-sm">Trade</span>
                                  </td>
                              </tr>
                          );
                      })}
                  </tbody>
              </table>
            </div>
        </div>
    </div>
  );
};

export default Assets;