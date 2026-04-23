import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Home, Factory, Sun, Battery, TrendingUp, ArrowRight, Activity } from 'lucide-react'

function App() {
  const [houses, setHouses] = useState([
    { id: 1, name: 'House A', production: 5.2, consumption: 3.8, battery: 75, type: 'producer' },
    { id: 2, name: 'House B', production: 2.1, consumption: 4.5, battery: 45, type: 'consumer' },
    { id: 3, name: 'House C', production: 6.8, consumption: 2.9, battery: 90, type: 'producer' },
    { id: 4, name: 'House D', production: 1.5, consumption: 5.2, battery: 30, type: 'consumer' },
    { id: 5, name: 'Factory X', production: 0, consumption: 12.0, battery: 60, type: 'consumer' },
  ])
  const [transfers, setTransfers] = useState([])
  const [isSimulating, setIsSimulating] = useState(false)

  useEffect(() => {
    let interval
    if (isSimulating) {
      interval = setInterval(() => {
        setHouses(prev => prev.map(h => ({
          ...h,
          production: Math.max(0, h.production + (Math.random() - 0.5)),
          consumption: Math.max(0, h.consumption + (Math.random() - 0.5)),
          battery: Math.min(100, Math.max(0, h.battery + (Math.random() - 0.5) * 5))
        })))
        
        const producers = houses.filter(h => h.production > h.consumption)
        const consumers = houses.filter(h => h.consumption > h.production)
        
        if (producers.length > 0 && consumers.length > 0) {
          const producer = producers[Math.floor(Math.random() * producers.length)]
          const consumer = consumers[Math.floor(Math.random() * consumers.length)]
          const amount = Math.min(producer.production - producer.consumption, consumer.consumption - consumer.production)
          
          if (amount > 0.5) {
            setTransfers(prev => [...prev.slice(-9), {
              from: producer.name,
              to: consumer.name,
              amount: amount.toFixed(2),
              time: new Date().toLocaleTimeString()
            }])
          }
        }
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [isSimulating, houses])

  const totalProduction = houses.reduce((acc, h) => acc + h.production, 0)
  const totalConsumption = houses.reduce((acc, h) => acc + h.consumption, 0)
  const avgBattery = houses.reduce((acc, h) => acc + h.battery, 0) / houses.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent mb-4"
          >
            GridOptima
          </motion.h1>
          <p className="text-gray-400 text-lg">Microgrid Energy-Sharing Simulator</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-amber-400" />
                Grid Overview
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Total Production</span>
                    <Sun className="w-5 h-5 text-green-400" />
                  </div>
                  <div className="text-2xl font-bold text-green-400">{totalProduction.toFixed(1)} kW</div>
                </div>

                <div className="p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Total Consumption</span>
                    <Zap className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="text-2xl font-bold text-red-400">{totalConsumption.toFixed(1)} kW</div>
                </div>

                <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Avg Battery Level</span>
                    <Battery className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-blue-400">{avgBattery.toFixed(0)}%</div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-amber-400" />
                Energy Transfers
              </h2>
              
              <div className="space-y-2 max-h-48 overflow-y-auto">
                <AnimatePresence>
                  {transfers.length === 0 ? (
                    <div className="text-center text-gray-500 py-4">
                      <Activity className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No transfers yet</p>
                    </div>
                  ) : (
                    transfers.map((transfer, i) => (
                      <motion.div
                        key={i}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="flex items-center gap-2 text-sm p-2 bg-white/5 rounded-lg"
                      >
                        <span className="text-green-400">{transfer.from}</span>
                        <ArrowRight className="w-4 h-4 text-amber-400" />
                        <span className="text-red-400">{transfer.to}</span>
                        <span className="ml-auto text-amber-400">{transfer.amount} kW</span>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsSimulating(!isSimulating)}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                isSimulating 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
              }`}
            >
              {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Home className="w-5 h-5 text-amber-400" />
                Microgrid Nodes
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {houses.map((house) => (
                  <motion.div
                    key={house.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-xl border transition-all ${
                      house.type === 'producer' 
                        ? 'bg-green-500/10 border-green-500/20' 
                        : 'bg-red-500/10 border-red-500/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {house.type === 'producer' ? <Sun className="w-5 h-5 text-green-400" /> : <Factory className="w-5 h-5 text-red-400" />}
                        <span className="font-semibold">{house.name}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        house.type === 'producer' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {house.type}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Production</span>
                        <span className="text-green-400">{house.production.toFixed(1)} kW</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Consumption</span>
                        <span className="text-red-400">{house.consumption.toFixed(1)} kW</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Battery</span>
                        <span className="text-blue-400">{house.battery.toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                        <motion.div
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${house.battery}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-amber-400">{houses.length}</div>
            <div className="text-gray-400 text-sm">Active Nodes</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-yellow-400">{transfers.length}</div>
            <div className="text-gray-400 text-sm">Energy Transfers</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-orange-400">{(totalProduction - totalConsumption).toFixed(1)}</div>
            <div className="text-gray-400 text-sm">Net Balance (kW)</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">AI</div>
            <div className="text-gray-400 text-sm">Smart Grid</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
