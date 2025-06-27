import { useEffect, useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import gsap from 'gsap'

const Projects = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const projectsRef = useRef(null)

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
    .fromTo(projectsRef.current.children,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
      "-=0.3"
    )
  }, [])

  const projects = [
    {
      title: 'FinTech UI Dashboard',
      description: 'A comprehensive financial dashboard with real-time analytics, transaction management, and investment tracking. Built with React and modern UI principles.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Mobile Banking App',
      description: 'Intuitive mobile banking application with biometric authentication, quick transfers, and expense tracking. Designed for optimal user experience.',
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['React Native', 'Node.js', 'MongoDB', 'Figma'],
      liveUrl: '#',
      githubUrl: '#'
    },
    // {
    //   title: 'VR Content Platform',
    //   description: 'Virtual reality content management platform with immersive experiences, user analytics, and content distribution system.',
    //   image: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tags: ['Unity', 'C#', 'WebXR', 'Three.js'],
    //   liveUrl: '#',
    //   githubUrl: '#'
    // },
    {
      title: 'E-commerce Website',
      description: 'Modern e-commerce platform with advanced filtering, payment integration, and inventory management. Optimized for performance and SEO.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Vercel'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Food Delivery App',
      description: 'Complete food delivery solution with real-time tracking, restaurant management, and seamless ordering experience.',
      image: 'https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg?auto=compress&cs=tinysrgb&w=800',
      tags: ['Flutter', 'Firebase', 'Google Maps', 'Payment Gateway'],
      liveUrl: '#',
      githubUrl: '#'
    },
    // {
    //   title: 'Smart Home Robot',
    //   description: 'Autonomous home assistant robot with AI-powered voice recognition, navigation system, and IoT device integration.',
    //   image: 'https://images.pexels.com/photos/8566526/pexels-photo-8566526.jpeg?auto=compress&cs=tinysrgb&w=800',
    //   tags: ['Python', 'ROS', 'TensorFlow', 'Raspberry Pi'],
    //   liveUrl: '#',
    //   githubUrl: '#'
    // }
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-purple-500">Projects</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            A showcase of my recent work spanning web development, mobile apps, and robotics projects
          </p>
        </div>

        <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-purple-500 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-40 sm:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a 
                    href={project.liveUrl}
                    className="bg-purple-600 hover:bg-purple-700 text-white p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    <ExternalLink size={16} className="sm:w-5 sm:h-5" />
                  </a>
                  <a 
                    href={project.githubUrl}
                    className="bg-gray-800 hover:bg-gray-700 text-white p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    <Github size={16} className="sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
                  {project.description}
                </p>
                
                {/* Tags */}
                {/* <div className="flex flex-wrap gap-1 sm:gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-purple-600/20 text-purple-400 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm border border-purple-600/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {/* <div className="text-center mt-8 sm:mt-12">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 text-sm sm:text-base">
            View All Projects
          </button>
        </div> */}
      </div>
    </section>
  )
}

export default Projects