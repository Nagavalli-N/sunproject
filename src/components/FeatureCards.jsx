// File: src/components/FeatureCards.jsx
import { motion } from 'framer-motion'
import { SolarSystem, SpaceShuttle, Astronaut } from './Icons'

const FeatureCards = () => {
  const features = [
    {
      id: 1,
      title: "Solar Tours",
      description: "Journey through our magnificent solar system with guided tours to each planet",
      icon: <SolarSystem />,
      color: "bg-yellow-500"
    },
    {
      id: 2,
      title: "Cosmic Food",
      description: "Taste interstellar cuisine prepared by our award-winning cosmic chefs",
      icon: <SpaceShuttle />,
      color: "bg-orange-500"
    },
    {
      id: 3,
      title: "Sun Diving",
      description: "Experience the thrill of diving through the sun's corona in specially designed suits",
      icon: <Astronaut />,
      color: "bg-red-500"
    }
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">Unforgettable Experiences</h2>
          <p className="text-orange-700 max-w-2xl mx-auto">
            Discover the amazing adventures that await you on Planet Sun
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className={`h-2 ${feature.color}`}></div>
              <div className="p-6">
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <div className="text-white text-2xl">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeatureCards;