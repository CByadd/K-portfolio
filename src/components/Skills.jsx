import { useEffect, useRef } from 'react'
import {
  SiFigma,
  SiAdobephotoshop,
  SiCanva,
  SiGit,
  SiGithub,
  SiAdobeillustrator,
  SiPython,
  SiHtml5,
  SiArduino
} from 'react-icons/si';

import {
  TerminalSquare, // for VS Code
  Cpu,            // for MATLAB, Simulink, SolidWorks
  Scissors,       // for Capcut
  Film            // for DaVinci Resolve
} from 'lucide-react';


import gsap from 'gsap'

const Skills = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const skillsRef = useRef(null)
  const toolsRef = useRef(null)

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
    .fromTo(skillsRef.current.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      "-=0.3"
    )
    .fromTo(toolsRef.current.children,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      "-=0.5"
    )

    // Animate skill bars
    const skillBars = document.querySelectorAll('.skill-bar')
    skillBars.forEach((bar, index) => {
      const percentage = bar.dataset.percentage
      gsap.fromTo(bar,
        { width: '0%' },
        { 
          width: `${percentage}%`, 
          duration: 1.5, 
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      )
    })
  }, [])

  const designSkills = [
    { name: 'UI/UX Design', percentage: 95 },
    { name: 'Prototyping', percentage: 90 },
    { name: 'Wireframing & Mockups', percentage: 88 },
   
  ]

  const techSkills = [
    { name: 'Brand Identity', percentage: 92 },
    { name: 'Visual Design', percentage: 88 },
     { name: 'User Research', percentage: 85 }
    // { name: 'JavaScript/TypeScript', percentage: 90 },
    // { name: 'Machine Learning', percentage: 85 },
    // { name: 'IoT Development', percentage: 82 }
  ]
const Roboticsskills = [
  { name: 'Robot Kinematics & Dynamics', percentage: 90 },
  { name: 'Simulation using MATLAB / Simulink', percentage: 85 },
  { name: '3D CAD Design (Fusion 360 / SolidWorks)', percentage: 88 },
  { name: 'Embedded Systems (Arduino / Raspberry Pi)', percentage: 92 },
  { name: 'Sensor Integration & Instrumentation', percentage: 87 },
  { name: 'Motion Planning & Control', percentage: 89 },
  { name: 'Python for Robotics & Automation', percentage: 91 },
  { name: 'ROS (Robot Operating System)', percentage: 86 }
]



const tools = [
  { icon: SiFigma, name: 'Figma', category: 'Design' },
  { icon: SiAdobephotoshop, name: 'Adobe Photoshop', category: 'Design' },
  { icon: SiCanva, name: 'Canva', category: 'Design' },
  { icon: TerminalSquare, name: 'Visual Studio Code', category: 'Development' },
  { icon: SiGit, name: 'Git', category: 'Version Control' },
  { icon: SiGithub, name: 'GitHub', category: 'Version Control' },
  { icon: Cpu, name: 'MATLAB', category: 'Simulation' },
  { icon: Cpu, name: 'Simulink', category: 'Simulation' },
  { icon: Cpu, name: 'SolidWorks', category: 'CAD Design' },
  { icon: SiAdobeillustrator, name: 'Adobe Illustrator', category: 'Design' },
  { icon: SiPython, name: 'Python', category: 'Programming' },
  { icon: SiHtml5, name: 'HTML', category: 'Web' },
  { icon: SiArduino, name: 'Arduino', category: 'Hardware' },
  { icon: Scissors, name: 'Capcut', category: 'Video Editing' },
  { icon: Film, name: 'DaVinci Resolve', category: 'Video Editing' }
];




  return (
    <section id="skills" ref={sectionRef} className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4 sm:px-6">
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-purple-500">Skills</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            My technical expertise spans across design, development, and robotics engineering
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12 sm:mb-16">
          {/* Design Skills */}
          <div ref={skillsRef} className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left">Design Skills</h3>
            {designSkills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium text-sm sm:text-base">{skill.name}</span>
                  <span className="text-purple-500 font-bold text-sm sm:text-base">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="skill-bar bg-gradient-to-r from-purple-600 to-blue-500 h-2 rounded-full"
                    data-percentage={skill.percentage}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div ref={skillsRef} className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left"></h3>
            {techSkills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium text-sm sm:text-base">{skill.name}</span>
                  <span className="text-purple-500 font-bold text-sm sm:text-base">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="skill-bar bg-gradient-to-r from-blue-600 to-purple-500 h-2 rounded-full"
                    data-percentage={skill.percentage}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div ref={skillsRef} className="space-y-4 sm:space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center lg:text-left"> Robotics Skills</h3>
            {Roboticsskills.map((skill, index) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300 font-medium text-sm sm:text-base">{skill.name}</span>
                  <span className="text-purple-500 font-bold text-sm sm:text-base">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div 
                    className="skill-bar bg-gradient-to-r from-blue-600 to-purple-500 h-2 rounded-full"
                    data-percentage={skill.percentage}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Technologies */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center"></h3>
          <div ref={toolsRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {tools.map((tool, index) => (
              <div 
                key={tool.name}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 sm:p-6 text-center hover:border-purple-500 transition-all duration-300 hover:scale-105 hover:bg-gray-800/70"
              >
                <tool.icon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500 mx-auto mb-2 sm:mb-3" />
                <h4 className="text-white font-medium mb-1 text-xs sm:text-sm">{tool.name}</h4>
                <p className="text-gray-400 text-xs">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Design Process */}
        <div className="mt-16 sm:mt-20">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">Design Process</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { step: '01', title: 'Research', desc: 'Understanding user needs and market requirements' },
              { step: '02', title: 'Ideation', desc: 'Brainstorming and conceptualizing solutions' },
              { step: '03', title: 'Design', desc: 'Creating wireframes, prototypes, and final designs' },
              { step: '04', title: 'Testing', desc: 'User testing and iterative improvements' }
            ].map((process, index) => (
              <div key={process.step} className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <span className="text-white font-bold text-sm sm:text-base">{process.step}</span>
                </div>
                <h4 className="text-white font-semibold mb-2 text-sm sm:text-base">{process.title}</h4>
                <p className="text-gray-400 text-xs sm:text-sm px-2">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills