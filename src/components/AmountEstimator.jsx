// File: src/components/AmountEstimator.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'

const AmountEstimator = () => {
  const [activity, setActivity] = useState('')
  const [duration, setDuration] = useState(1)
  const [participants, setParticipants] = useState(1)

  const activities = [
    { name: 'Solar Surface Walk', basePrice: 299 },
    { name: 'Corona Diving', basePrice: 459 },
    { name: 'Solar Flare Observation', basePrice: 199 },
    { name: 'Zero Gravity Dining', basePrice: 349 },
    { name: 'Sunset on Mercury', basePrice: 599 },
    { name: 'Solar Photography Workshop', basePrice: 249 }
  ]

  const selectedActivity = activities.find(a => a.name === activity)
  const totalCost = selectedActivity 
    ? (selectedActivity.basePrice * duration * participants).toFixed(2)
    : '0.00'

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-orange-50">
      <div className="max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-6 text-center">
            <Calculator className="h-12 w-12 text-white mx-auto mb-2" />
            <h2 className="text-2xl font-bold text-white">Cost Estimator</h2>
            <p className="text-yellow-100">Calculate your Planet Sun adventure cost</p>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label htmlFor="activity" className="block text-sm font-medium text-gray-700 mb-2">
                Select Activity
              </label>
              <select
                id="activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
              >
                <option value="">Choose an activity</option>
                {activities.map((activity) => (
                  <option key={activity.name} value={activity.name}>
                    {activity.name} (${activity.basePrice})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                Duration (days)
              </label>
              <input
                type="range"
                id="duration"
                min="1"
                max="10"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                className="w-full h-2 bg-yellow-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between mt-2">
                <span>1 day</span>
                <span className="font-bold">{duration} day{duration > 1 ? 's' : ''}</span>
                <span>10 days</span>
              </div>
            </div>

            <div>
              <label htmlFor="participants" className="block text-sm font-medium text-gray-700 mb-2">
                Number of Participants
              </label>
              <div className="flex items-center">
                <button 
                  onClick={() => setParticipants(Math.max(1, participants - 1))}
                  className="bg-yellow-500 text-white w-8 h-8 rounded-l-md flex items-center justify-center"
                >
                  -
                </button>
                <input
                  type="number"
                  id="participants"
                  min="1"
                  max="20"
                  value={participants}
                  onChange={(e) => setParticipants(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 h-8 text-center border-y border-yellow-500"
                />
                <button 
                  onClick={() => setParticipants(participants + 1)}
                  className="bg-yellow-500 text-white w-8 h-8 rounded-r-md flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            {selectedActivity && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-yellow-50 p-4 rounded-lg border border-yellow-200"
              >
                <h3 className="font-bold text-lg text-orange-900 mb-2">Cost Breakdown</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>{selectedActivity.name} x {duration} day{duration > 1 ? 's' : ''}</span>
                    <span>${selectedActivity.basePrice * duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{participants} participant{participants > 1 ? 's' : ''}</span>
                    <span>x{participants}</span>
                  </div>
                  <div className="border-t border-yellow-300 pt-1 mt-1 font-bold text-lg flex justify-between">
                    <span>Total Cost</span>
                    <span>${totalCost}</span>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300"
            >
              Book Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AmountEstimator