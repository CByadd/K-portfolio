import { useEffect, useRef } from 'react'
import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react'
import gsap from 'gsap'

const Footer = () => {
  const footerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    )
  }, [])

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Karthick080', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/karthick-g-300460276?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
    { icon: Mail, href: 'karthickg0806@gmail.com', label: 'Email' }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer ref={footerRef} className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Brand */}
          <div className="space-y-3 sm:space-y-4 text-center md:text-left">
            <div className="text-xl sm:text-2xl font-bold">
              <span className="text-white">Port</span>
              <span className="text-purple-500">folio</span>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              Creating innovative digital experiences and intelligent robotic solutions. 
              Let's build the future together.
            </p>
            <div className="flex space-x-3 sm:space-x-4 justify-center md:justify-start">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="bg-gray-800 hover:bg-purple-600 text-gray-400 hover:text-white p-2 sm:p-3 rounded-lg transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon size={16} className="sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4 text-center md:text-left">
            <h3 className="text-white font-semibold text-base sm:text-lg">Quick Links</h3>
            <ul className="space-y-1 sm:space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-purple-500 transition-colors duration-300 text-sm sm:text-base"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4 text-center md:text-left">
            <h3 className="text-white font-semibold text-base sm:text-lg">Get In Touch</h3>
            <div className="space-y-1 sm:space-y-2 text-gray-400 text-sm sm:text-base">
              <p>karthickg0806@gmail.com</p>
              <p>+919514887848</p>
              <p>Salem,Tamil Nadu,India</p>
            </div>
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3 sm:p-4">
              <p className="text-gray-300 text-xs sm:text-sm">
                Available for freelance projects and full-time opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center space-y-3 sm:space-y-4 md:space-y-0">
          <p className="text-gray-400 text-xs sm:text-sm flex items-center text-center">
            © 2024 Karthick. Made with <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 mx-1" /> and lots of coffee.
          </p>
          <div className="flex space-x-4 sm:space-x-6 text-xs sm:text-sm text-gray-400">
            <a href="#" className="hover:text-purple-500 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-purple-500 transition-colors duration-300">Terms of Service</a>
          </div>
        </div> */}
      </div>
    </footer>
  )
}

export default Footer