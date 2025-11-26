import React, { useState } from 'react';

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('Robert K.');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
        onLogin(email);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-binance-bg flex flex-col items-center justify-center p-4 font-sans text-binance-textMain">
      <div className="mb-8 flex flex-col items-center">
        <svg className="w-12 h-12 text-binance-primary mb-4" viewBox="0 0 32 32" fill="currentColor"><path d="M16 0L9.8 6.2L16 12.4L22.2 6.2L16 0ZM6.2 9.8L0 16L6.2 22.2L12.4 16L6.2 9.8ZM16 19.6L9.8 25.8L16 32L22.2 25.8L16 19.6ZM25.8 9.8L19.6 16L25.8 22.2L32 16L25.8 9.8ZM16 7.4L18.8 10.2L16 13L13.2 10.2L16 7.4Z"/></svg>
        <h2 className="text-3xl font-bold text-white text-center">Log In</h2>
      </div>

      <div className="w-full max-w-md bg-binance-card p-8 rounded-lg shadow-2xl border border-binance-line">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-binance-textSub text-sm mb-2">Email / Phone Number</label>
            <input 
              type="text" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-binance-bg border border-binance-line rounded p-3 text-white focus:outline-none focus:border-binance-primary transition-colors hover:border-binance-textSub"
            />
          </div>
          
          <div>
            <label className="block text-binance-textSub text-sm mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-binance-bg border border-binance-line rounded p-3 text-white focus:outline-none focus:border-binance-primary transition-colors hover:border-binance-textSub"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-binance-primary text-black font-bold py-3 rounded hover:bg-binance-primaryHover transition-all flex justify-center text-base"
          >
            {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : "Log In"}
          </button>
        </form>

        <div className="mt-6 text-center space-y-4">
            <a href="#" className="block text-binance-primary text-sm hover:underline font-medium">Forgot password?</a>
            <div className="block text-binance-textSub text-sm">
                New to Binance? <a href="#" className="text-binance-primary hover:underline font-medium">Register</a>
            </div>
        </div>
      </div>
      
      <div className="mt-8 text-center text-xs text-binance-textSub">
        © 2023 - 2024 Binance Clone AI. All rights reserved.
      </div>
    </div>
  );
};

export default Login;