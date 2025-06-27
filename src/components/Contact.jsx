import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import gsap from 'gsap'

const Contact = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const mapRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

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
    .fromTo(formRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(infoRef.current,
      { x: 100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(mapRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.3"
    )
  }, [])

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    
    // Animate button on submit
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'karthickg0806@gmail.com',
      link: 'mailto:karthickg0806@gmail.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+919514887848',
      link: 'tel:+919514887848'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Salem, Tamil Nadu, India',
      link: '#'
    }
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-purple-500">Touch</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Have a project in mind or want to collaborate? I'd love to hear from you. 
            Let's create something amazing together.
          </p>
        </div>

        <div className="flex items-center justify-center flex-1">
          {/* Contact Form */}
          {/* <div ref={formRef} className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left">Send Me a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 text-sm sm:text-base">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:border-purple-500 focus:outline-none transition-colors duration-300 text-sm sm:text-base"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 text-sm sm:text-base">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:border-purple-500 focus:outline-none transition-colors duration-300 text-sm sm:text-base"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-gray-300 mb-2 text-sm sm:text-base">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:border-purple-500 focus:outline-none transition-colors duration-300 text-sm sm:text-base"
                  placeholder="Project Collaboration"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2 text-sm sm:text-base">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white focus:border-purple-500 focus:outline-none transition-colors duration-300 resize-none text-sm sm:text-base"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="submit-btn w-full bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 flex items-center justify-center space-x-2 text-sm sm:text-base"
              >
                <Send size={18} className="sm:w-5 sm:h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div> */}

          {/* Contact Information */}
          <div ref={infoRef} className="space-y-6 sm:space-y-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left">Contact Information</h3>
            
            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 bg-gray-800/50 border border-gray-700 rounded-lg hover:border-purple-500 transition-all duration-300 hover:scale-105 group"
                >
                  <div className="bg-purple-600 p-2 sm:p-3 rounded-lg group-hover:bg-purple-700 transition-colors duration-300">
                    <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm sm:text-base">{info.title}</h4>
                    <p className="text-gray-400 text-sm sm:text-base">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Map */}
            {/* <div ref={mapRef} className="mt-6 sm:mt-8">
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 h-48 sm:h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 sm:w-12 sm:h-12 text-purple-500 mx-auto mb-3 sm:mb-4" />
                  <h4 className="text-white font-semibold mb-2 text-sm sm:text-base">Location</h4>
                  <p className="text-gray-400 text-sm sm:text-base">San Francisco, California</p>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2">Available for remote work worldwide</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact