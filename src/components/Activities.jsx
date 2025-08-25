// File: src/components/Activities.jsx
import { motion } from 'framer-motion'

const Activities = () => {
  const activities = [
    {
      id: 1,
      title: "Solar Surface Walk",
      description: "Walk on the surface of the sun with our specially designed heat-resistant suits",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$299"
    },
    {
      id: 2,
      title: "Corona Diving",
      description: "Dive through the sun's magnificent corona for a once-in-a-lifetime experience",
      image: "/1.jpeg",
      price: "$459"
    },
    {
      id: 3,
      title: "Solar Flare Observation",
      description: "Witness the spectacular solar flares from our safe observation deck",
      image: "/2.jpeg",
      price: "$199"
    },
    {
      id: 4,
      title: "Zero Gravity Dining",
      description: "Enjoy gourmet meals while floating in zero gravity with a view of the sun",
      image: "/3.jpeg",
      price: "$349"
    },
    {
      id: 5,
      title: "Sunset on Mercury",
      description: "Experience double sunsets from the closest planet to the sun",
      image: "https://images.unsplash.com/photo-1531219572328-a0171b4448a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$599"
    },
    {
      id: 6,
      title: "Solar Photography Workshop",
      description: "Learn to capture stunning images of the sun with professional equipment",
      image: "https://images.unsplash.com/photo-1579566346927-c68383817a25?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      price: "$249"
    }
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-orange-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">Amazing Activities</h2>
          <p className="text-orange-700 max-w-2xl mx-auto">
            Choose from our wide range of solar adventures and create memories that will last a lifetime
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{activity.title}</h3>
                  <span className="bg-yellow-100 text-yellow-800 text-sm font-bold px-3 py-1 rounded-full">
                    {activity.price}
                  </span>
                </div>
                <p className="text-gray-600">{activity.description}</p>
                <button className="mt-4 bg-gradient-to-r from-yellow-500 to-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Activities;