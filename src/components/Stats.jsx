import { motion } from "framer-motion"


const Stats = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }


  const lineVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotateX: -90,
    },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }


  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }


  const line1 = "Land your Dream"
  const line2 = "Dev Job."


  return (
    <section className="py-20 px-4 overflow-hidden bg-gradient-to-r from-blue-500 to-gray-700">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center perspective-1000"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-semibold tracking-tight leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-gray-300 to-gray-800">
            {/* First Line */}
            <motion.span variants={lineVariants} className="block mb-2">
              {line1}
            </motion.span>


            {/* Second Line */}
            <motion.span variants={lineVariants} className="block">
              {line2}
            </motion.span>
          </h1>


          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.8,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="h-1 w-32 bg-white mx-auto mt-8 rounded-full origin-center"
          />
        </motion.div>
      </div>
    </section>
  )
}


export default Stats




