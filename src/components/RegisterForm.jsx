// File: src/components/RegisterForm.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sun } from 'lucide-react'
import { img } from 'framer-motion/client';

const RegisterForm = () => {

  const [show,setShow] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    activity: ''
  })

const showingfunction = (e)=>{
e.preventDefault()

setShow(true)
}


  const activities = [
    'Solar Tour',
    'Sun Diving',
    'Cosmic Dining',
    'Stargazing',
    'Zero Gravity Experience'
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
      <>
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-orange-50">
      <div className="max-w-md mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-6 text-center">
            <Sun className="h-12 w-12 text-white mx-auto mb-2" />
            <h2 className="text-2xl font-bold text-white">Join the Adventure</h2>
            <p className="text-yellow-100">Register for your Planet Sun experience</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="activity" className="block text-sm font-medium text-gray-700 mb-1">
                Select Activity
              </label>
              <select
                id="activity"
                name="activity"
                value={formData.activity}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
                required
              >
                <option value="">Choose an activity</option>
                {activities.map((activity) => (
                  <option key={activity} value={activity}>
                    {activity}
                  </option>
                ))}
              </select>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit" onClick={showingfunction}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300"
            >
              Register Now
            </motion.button>
          </form>
        </motion.div>
      </div>

   


    </section>

  {show?<img src="/2.jpeg" className='p-3 w-800' />:""}
    
    </>
  )
}

export default RegisterForm;