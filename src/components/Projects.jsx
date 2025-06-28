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
      title: 'FXDX 2.0 14 Dashboard',
      description: 'A clean and modern dashboard interface designed for data visualization and user analytics. FXDX 2.0 includes multiple modules like overview stats, user control, reports, and real-time updates for enhanced productivity and decision-making. ',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043172/k%3Dportfolio/Screenshot_2025-06-27_220758_jhvvbe.png',
      tags: ['React', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
      liveUrl: 'https://www.figma.com/design/beTDAs14qwly6HN7Nj9vsn/FXDX-2.0-14?node-id=1-1192&t=bTtbwIWOaKjxhnS3-1',
      githubUrl: '#'
    },
    {
      title: 'NEWS App',
      description: 'A sleek and modern news app designed to deliver real-time, personalized news updates across various categories like tech. sports, world affairs, and entertainmant. Focused on Clean UI smooth user flow',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043172/k%3Dportfolio/Screenshot_2025-06-27_220811_rveycg.png',
      tags: ['React Native', 'Node.js', 'MongoDB', 'Figma'],
      liveUrl: 'https://www.figma.com/design/Pqfl5mTXnT4FllnqV7nPL1/NEWS-UI-DESING?node-id=0-1&t=ybjvZ4a7WC6Auak9-1',
      githubUrl: '#'
    },
    {
      title: 'Vijo’s Creation E-Commerce Website',
      description: 'Handcrafted jewelry brand website designed with focus on natural stone product display, responsive layout.',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043171/k%3Dportfolio/Screenshot_2025-06-27_220702_hpes4z.png',
      tags: ['Unity', 'C#', 'WebXR', 'Three.js'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'E-commerce Website for Beauty Products',
      description: 'Premium e-commerce platform with immersive product browsing experience and streamlined checkout process.',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043171/k%3Dportfolio/Screenshot_2025-06-27_220745_v47agl.png',
      tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Vercel'],
      liveUrl: 'https://www.figma.com/design/WZMC8CHuL4fYZ6Q7OGpojW/Vijo%E2%80%99s-Creation-E-Commerce-Website?node-id=2-1196&t=KzuRMgyKDrDWS3jI-1',
      githubUrl: '#'
    },
    {
      title: 'SteeGo - Food Delivery App UI',
      description: ' A vibrant and user-friendly food delivery app crafted to simplify food ordering and discover: SteeGo focuses on fast navigation, s¢ checkout, and visually rich menu listit engaging user experience.',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043171/k%3Dportfolio/Screenshot_2025-06-27_220732_mdbb0n.png',
      tags: ['Flutter', 'Firebase', 'Google Maps', 'Payment Gateway'],
      liveUrl: 'https://www.figma.com/design/KgE8Ld6oJEj6iy8H8r8yNn/SteeGo-%E2%80%93-Food-Delivery-App-Ui?node-id=0-1&t=aMdPFL8goAsCEXN1-1',
      githubUrl: '#'
    },
    {
      title: 'Line Follower Robot',
      description: 'A simple yet efficient autonomous robot designed to follow a predefined path using IR sensor input and motor control logic. Built for educational and prototype-level robotics applications.',
      image: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1751043172/k%3Dportfolio/Screenshot_2025-06-27_220716_wxvpga.png',
      tags: ['Python', 'ROS', 'TensorFlow', 'Raspberry Pi'],
      liveUrl: 'https://www.linkedin.com/posts/karthick-g-300460276_robotics-automation-engineering-activity-7292585701475237888-viWs?utm_source=social_share_video_v2&utm_medium=android_app&rcm=ACoAAENXt7AB-9eiNULtsunDTXcvJ-4HemifYuA&utm_campaign=whatsapp',
      githubUrl: '#'
    }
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
                  {/* <a 
                    href={project.githubUrl}
                    className="bg-gray-800 hover:bg-gray-700 text-white p-2 sm:p-3 rounded-full transition-all duration-300 hover:scale-110"
                  >
                    <Github size={16} className="sm:w-5 sm:h-5" />
                  </a> */}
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