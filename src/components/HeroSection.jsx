import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useTypewriter, Cursor } from 'react-simple-typewriter'

// The Spline runtime is ~4 MB of JS; load it in a separate chunk after first paint.
const Spline = lazy(() => import('@splinetool/react-spline'))

const HeroSection = () => {
  // ✅ Typewriter config
  const [text] = useTypewriter({
    words: [
      "Creative\nPractical Solutions",
      "Smart\nReliable Workflows",
      "Your\nDream Website",
      "Fast\nReliable Results"
    ],
    loop: true,
    typeSpeed: 40,     // fast typing
    deleteSpeed: 25,   // fast erasing
    delaySpeed: 1500,  // pause before erase
  })

  return (
    <section className="h-screen bg-gradient-to-b from-violet-200 to-violet-50 dark:from-violet-900 dark:to-black
    flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">

      {/* Left Section */}
      <div className='z-40 xl:mb-0 mb-[20%]'> 
        <motion.h1 
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 0.1
          }}
          className="text-gray-900 dark:text-white text-5xl md:text-4xl lg:text-6xl font-bold z-10 mb-6 mt-9 leading-tight"
        >
          {/* Building stays fixed above */}
          <span className="block">Building</span>

          {/* Typed text */}
          {text.split("\n").map((line, idx, arr) => {
            const isLast = idx === arr.length - 1
            return (
              <span 
                key={idx} 
                className={isLast ? "inline-block" : "block"}
              >
                {line}
                {isLast && <Cursor cursorStyle="|" cursorBlinkSpeed={900} />}
              </span>
            )
          })}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 40,
            damping: 25,
            delay: 1.8,
            duration: 1.5
          }}
          className='text-xl lg:text-2xl text-violet-900 dark:text-purple-200 max-w-2xl'
        >
          {/* I deliver robust, production-ready websites and web apps with speed and precision.
          Every project is backed by clean code, clear communication, and a commitment to getting it done, on time everytime. */}
        I build modern, high-quality MERN web apps that work fast and look great.
I focus on writing clean code, working smoothly with teams, and delivering every project on time.
        
        
        </motion.p>
      </div>

      {/* Right Section */}
      <Suspense fallback={null}>
        <Spline
          className='absolute xl:right-[-28%] right-0 top-[-20%] lg:top-0'
          scene="https://prod.spline.design/ZH0N0X5EF3nNQdC1/scene.splinecode"
        />
      </Suspense>
    </section>
  )
}

export default HeroSection
