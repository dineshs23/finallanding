import { motion } from "framer-motion"
import { fadeUp } from "../animations/motion"

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-gray-700">
      <motion.div
        initial="hidden"
        animate="show"
        variants={fadeUp}
        className="pt-32 flex justify-center"
      >
        <button className="border border-white text-white rounded-full px-6 py-2 backdrop-blur-sm hover:bg-white hover:text-gray-900 transition">
          Job Search Super Charged
        </button>
      </motion.div>
    </section>
  )
}

export default Hero
