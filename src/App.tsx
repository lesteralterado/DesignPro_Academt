import Navbar from './components/Navbar'
import ShinyText from './components/ShinyText'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

function App() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-7xl mx-auto py-12 lg:py-20">
            {/* Top Section - Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 lg:mb-24">
              {/* Left Column */}
              <div className="space-y-4">
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  We deliver transformative programs that empower emerging product designers with cutting-edge expertise and vision to thrive globally.
                </p>
              </div>

              {/* Right Column - Right aligned on lg+ */}
              <div className="lg:text-right">
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  8000+ Talented Designers Launched !
                </p>
              </div>
            </div>

            {/* Hero Section - Center Aligned */}
            <div className="text-center space-y-6 lg:space-y-8">
              {/* Small Uppercase Text */}
              <p className="text-white/80 text-xs sm:text-sm tracking-tight font-medium uppercase">
                Seats for Next Program Opening Soon
              </p>

              {/* Main Heading */}
              <h1 className="text-white">
                <div className="tracking-tighter leading-[0.85]">
                  <span className="block font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                    Become
                  </span>
                  <span className="block font-medium text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                    <ShinyText
                      text="Product Leader."
                      baseColor="#64CEFB"
                      shineColor="#ffffff"
                      animationDuration={3}
                      gradientSpread={100}
                    />
                  </span>
                </div>
              </h1>

              {/* CTA Button */}
              <div className="flex justify-center pt-8">
                <motion.a
                  href="#"
                  className="group inline-flex items-center gap-2 bg-black text-white rounded-full px-6 py-3 md:px-8 md:py-4 hover:bg-gray-900 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="font-medium">Apply for Next Enrollment</span>
                  <motion.div
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <ArrowRight size={20} />
                  </motion.div>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
