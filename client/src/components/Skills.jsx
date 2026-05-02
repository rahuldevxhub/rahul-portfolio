import React from 'react'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb, SiExpress, SiVite } from "react-icons/si";


const Skills = ({darkMode}) => {
    const skills = [
        {name:'html', icon: FaHtml5, level:90,
            color:'from-orange-500 to-amber-500'
        },
        {name:'css', icon:FaCss3Alt, level:85,
            color:'from-blue-500 to-cyan-500'
        },
         {name:'js', icon:FaJs, level:80,
            color:'from-yellow-500 to-amber-500'
        },
         {name:'mongodb', icon:SiMongodb, level:90,
            color:'from-cyan-500 to-blue-500'
        },
         {name:'express', icon:SiExpress, level:70,
            color:'from-teal-500 to-cyan-500'
        },
         {name:'react', icon:FaReact, level:75,
            color:'from-green-500 to-emerlad-500'
        },
        {name:'vite', icon:SiVite, level:75,
            color:'from-blue-500 to-indige-500'
        },
         {name:'node.js', icon:FaNodeJs, level:70,
            color:'from-red-500 to-orange-500'
        },
    ]
    const iconColors = {
  html: "#E34F26",
  css: "#1572B6",
  js: "#F7DF1E",
  mongodb: "#47A248",
  express: "#000000",
  react: "#61DAFB",
  vite: "#646CFF",
  node: "#339933",
};
  return (
    <section id='skills'
    style={{
        color:darkMode ? '#111827' : '#1f2937'
    }}
    className='py-14 relative overflow-hidden'>
        <div className="py-14 relative overflow-hidden">
            <div className="container px-5 py-14 mx-auto">
                <div className='text-center mb-20 ' data-aos='fade-up'>
                    <h1
                    className='sm:text-4xl text-3xl font-bold title-font mb-4' style={{
                        color:darkMode ? "white" : '#1f2937'
                    }}>
                        My <span style={{
                            background:'linear-gradient(to right, #f97316, #f5930b)',
                             WebkitBackgroundClip:'text', 
                             color:'transparent'
                        }}>
                            Skills
                        </span>
                    </h1>
                    <p className='text-lg max-w-2xl mx-auto leading-relaxed' style={{
                        color:darkMode ? '#d1d5db' :'#4b5563'
                    }}>Technologies and tools I use to build responsive, full-stack web applications using the MERN stack.</p>
                </div>
                <div className="flex flex-wrap -m-4"
                data-aos='fade-up'
                data-aos-delay='200'>
                    {
                        skills.map((skill, index) => (
                            <div key={index}
                            className='p-4 lg:w-1/4 md:w-1/2 w-full '
                            data-aos='fade-up'
                            data-aos-delay={`${300 + index * 100}`}>
                                <div style={{ background:darkMode ? 'linear-gradient(to bottom right , #1f2937, #111827)'
                                 : 
                                 'linear-gradient(to bottom right , #ffffff, #f3f4f6)',
                                 borderColor:darkMode ? '#374151' : '#e5e7eb'

                                }}
                                className='h-full p-6 rounded-2xl hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-2 group hover:shadow-[0_0_30px_rgba(225,165,0,0.15)]'>
                                    <div className="flex items-center mb-6">
                                        <div  style={{ background:darkMode ? 'linear-gradient(to bottom right , #374151, #1f2937)'
                                 : 
                                 'linear-gradient(to bottom right , #ffffff, #f3f4f6)',
                                 borderColor:darkMode ? '#f3f4f6' : '#e5e7eb'

                                }} className='w-16 h-16 rounded-xl p-3 flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                                   
                                   
                                   {(()=>{
                                    const Icon = skill.icon;
                                    return <Icon alt={skill.name} className={` text-4xl w-full object-contain`} style={{ color: iconColors[skill.name] }}  />

                                   })()}
                                    
                                        </div>
                                        <h3 className='text-2xl font-bold ml-4' style={{
                                            color: darkMode ? 'white' : '#1f2937'
                                        
                                        }}>
                                            {skill.name}

                                        </h3>
                                    </div>
                                    <div className="mb-2 flex justify-between items-center">
                                        <span className='font-medium' style={{
                                            color:darkMode ? '#d1d5db' : '#6b7280'
                                        }}>
                                            Proficiency
                                        </span>
                                        <span style={
                                            {
                                                background : 'linear-gradient(to right, #f97316, #f59e0b)',
                                            WebkitBackgroundClip:'text',
                                            backgroundClip:'text',
                                            color:'transparent'
                                            }
                                        }
                                        className='font-bold'>{
                                            skill.level}%</span>
                                    </div>
                                    <div className="w-full rounded-full h-3 overflow-hidden " style={{
                                        backgroundColor: darkMode ? '#374151' :'#e5e7eb'
                                    }}
                                    >
                                        <div className= {
                                            `h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`
                                        } style={{width: `${skill.level}%`}}></div>
                                    </div>
                                    <div className={`mt-6 pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>
                                        <div className="h-1 rounded-full opacity-70 group-hover:w-full transition-all duration-500 w-1/3" style={{
                                            background : 'linear-gradient(to right , #f97316 , #f59e0b'
                                        }}></div>
                                    </div>
                                </div>
                            </div>
                           
                        ))
                    }
                </div>
            </div>
        </div>


    </section>
  )
}

export default Skills