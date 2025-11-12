import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, MessageCircle } from 'lucide-react';
import { mockStocks, mockCrypto } from '../data/mockData';
import { StockData, CryptoData } from '../types';

interface LiveFinancialOverviewProps {
  onChatClick?: () => void;
}

const LiveFinancialOverview: React.FC<LiveFinancialOverviewProps> = ({ onChatClick }) => {
  const [stocks] = useState<StockData[]>(mockStocks);
  const [crypto] = useState<CryptoData[]>(mockCrypto);

  const TickerItem: React.FC<{ item: StockData | CryptoData; type: 'stock' | 'crypto'; index: number }> = ({ item, type, index }) => (
    <motion.div
      className="glass neomorphism rounded-2xl p-6 min-w-72 mx-3 border border-white/10 hover:border-mint-400/30 transition-all duration-300 hover-lift"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-white font-bold text-xl">{item.symbol}</h3>
          <p className="text-navy-300 text-sm truncate font-medium">{item.name}</p>
        </div>
        <motion.div
          className={`flex items-center gap-2 px-3 py-1 rounded-full ${
            item.change >= 0 
              ? 'bg-mint-500/20 text-mint-400' 
              : 'bg-red-500/20 text-red-400'
          }`}
          whileHover={{ scale: 1.1 }}
        >
          {item.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-bold">{item.changePercent.toFixed(2)}%</span>
        </motion.div>
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className="text-white text-2xl font-bold mb-1">
            ${type === 'crypto' ? item.price.toLocaleString() : item.price.toFixed(2)}
          </p>
          <p className={`text-sm font-semibold ${item.change >= 0 ? 'text-mint-400' : 'text-red-400'}`}>
            {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}
          </p>
        </div>
        
        {/* Enhanced Sparkline */}
        <div className="flex items-end gap-1 h-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className={`w-1 rounded-full ${
                item.change >= 0 
                  ? 'bg-gradient-to-t from-mint-600 to-mint-400' 
                  : 'bg-gradient-to-t from-red-600 to-red-400'
              }`}
              style={{ height: `${Math.random() * 80 + 20}%` }}
              animate={{ scaleY: [0.5, 1, 0.8, 1] }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.1,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section className="py-20 bg-gradient-to-b from-navy-800 to-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-5xl font-bold text-white">Live Market Overview</h2>
            {onChatClick && (
              <motion.button
                onClick={onChatClick}
                className="glass-mint text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 hover-lift"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <MessageCircle className="w-5 h-5" />
                Chat with AI
              </motion.button>
            )}
          </div>
          <p className="text-navy-300 text-xl font-medium">Real-time data from global financial markets</p>
        </motion.div>

        {/* Stocks Ticker */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6 px-4">
            <div className="w-12 h-12 glass-mint rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-mint-400" />
            </div>
            <h3 className="text-3xl font-bold text-white">Stocks</h3>
          </div>
          <div className="flex overflow-x-auto pb-6 scrollbar-hide">
            <div className="flex animate-scroll">
              {stocks.concat(stocks).map((stock, index) => (
                <TickerItem key={`${stock.symbol}-${index}`} item={stock} type="stock" index={index} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Crypto Ticker */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6 px-4">
            <div className="w-12 h-12 glass-mint rounded-xl flex items-center justify-center">
              <span className="text-2xl">₿</span>
            </div>
            <h3 className="text-3xl font-bold text-white">Cryptocurrency</h3>
          </div>
          <div className="flex overflow-x-auto pb-6 scrollbar-hide">
            <div className="flex animate-scroll-reverse">
              {crypto.concat(crypto).map((coin, index) => (
                <TickerItem key={`${coin.symbol}-${index}`} item={coin} type="crypto" index={index} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LiveFinancialOverview;