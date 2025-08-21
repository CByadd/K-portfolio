import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const About = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    })

    tl.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
    .fromTo(imageRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(contentRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(statsRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      "-=0.3"
    )
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-purple-500">Me</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Passionate about creating innovative solutions that bridge the gap between design and technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="flex justify-center order-1 lg:order-1">
            <div className="relative">
              <div className="w-64 h-80 sm:w-72 sm:h-88 md:w-80 md:h-96 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                <img 
                  src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043234/k%3Dportfolio/1000306808_m6upjg.jpg" 
                  alt="About Karthick" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* <div className="absolute -bottom-4 sm:-bottom-6 -right-4 sm:-right-6 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 bg-purple-600 rounded-2xl flex items-center justify-center">
                <span className="text-white font-bold text-sm sm:text-base lg:text-lg">5+</span>
              </div> */}
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="space-y-4 sm:space-y-6 order-2 lg:order-2">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left">
              UX/UI Designer & Robotics Engineer
            </h3>
            
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I'm a passionate designer and engineer with over 1 years of experience in creating 
              digital experiences and robotic solutions. My journey began with a fascination for 
              how technology can solve real-world problems and enhance human experiences.
            </p>
            
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I specialize in user-centered design, interactive prototyping, and developing 
              intelligent robotic systems. My approach combines aesthetic sensibility with 
              technical expertise to deliver solutions that are both beautiful and functional.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
              <div>
                <h4 className="text-purple-500 font-semibold mb-2 text-sm sm:text-base">Design Focus</h4>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• User Experience Design</li>
                  <li>• Interface Design</li>
                  <li>• Prototyping</li>
                  <li>• Design Systems</li>
                </ul>
              </div>
              <div>
                <h4 className="text-purple-500 font-semibold mb-2 text-sm sm:text-base">Engineering</h4>
                <ul className="text-gray-300 space-y-1 text-sm">
                  <li>• Kinematics and Dynamics</li>
                  <li>• Sensors and Actuators</li>
                  <li>• Soft Skills & domain Expertise</li>
                  <li>• Simulation & Analysis</li>
                </ul>
              </div>
            </div>

            <div className="text-center lg:text-left">
              {/* <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 mt-4 sm:mt-6 text-sm sm:text-base">
                Download CV
              </button> */}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-12 sm:mt-16 lg:mt-20">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-500 mb-2">10+</div>
            <div className="text-gray-400 text-xs sm:text-sm">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-500 mb-2">2+</div>
            <div className="text-gray-400 text-xs sm:text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-500 mb-2">7+</div>
            <div className="text-gray-400 text-xs sm:text-sm">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-purple-500 mb-2">11+</div>
            <div className="text-gray-400 text-xs sm:text-sm">Awards Won</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About