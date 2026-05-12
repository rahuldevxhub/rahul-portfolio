import React from "react";
import {  FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";


const Project = ({darkMode}) => {
  const projects = [
    {
      id: 1,
      title: "Chat App By Rahul",
      desc: "This application allows users to register, log in, and communicate in real time with other users through a clean and interactive interface. It supports both instant messaging and user presence features, making conversations feel live and dynamic.",
      image: project3,
       demo: "https://mern-chat-app-63nq.vercel.app",
       gitRepo:'https://github.com/rahuldevxhub/mern-chatApp',
      tags: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
    },
     {
      id: 2,
      title: "Personal Portfolio Website",
      desc: "The application enables users to create, update, delete, and track tasks in real time. All tasks are securely stored in a MongoDB database, ensuring data persistence across sessions. The frontend is built with React + Vite, providing a fast and interactive UI, while the backend is powered by Express.js and Node.js, handling RESTful APIs and database operations.",
      image: project2,
       demo: "https://rahul-portfolio-brown-one.vercel.app/",
       gitRepo:'https://github.com/rahuldevxhub/rahul-portfolio',
      tags: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
    },
    {
      id: 3,
      title: "ToDo Mern App",
      desc: "This application allows users to manage their personal tasks in a structured and persistent way. Users can add new todos, mark tasks as completed, edit existing tasks, and delete them when no longer needed. All data is securely stored in a MongoDB database, ensuring tasks remain saved even after page refresh or logout.",
       demo: "https://todo-mern-fullstack-app.vercel.app/",
       gitRepo:'https://github.com/rahuldevxhub/todo-mern-fullstack-app',
      image: project1,
      tags: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "MERN Stack"],
    },
  ];
  return (
  <section
  id='projects' 
  
  style={{
    backgroundColor: darkMode ?  '#111827' :'#f9fafb'
  }} className="relative py-24 scroll-mt-24">
    <div className="container mx-auto px-4 text-center"
    data-aos='fade-up'>
      <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{
        color:darkMode ? 'white' : '#1f2937'
      }}>
       My <span style={{
        background:'linear-gradient(to right, #f97316, #f59e0b)',
        WebkitBackgroundClip:"text",
        backgroundClip:'text',
        color:'transparent'
       }}>
        Projects 
       </span>
      </h2>
      <p className="max-w-xl mx-auto mb-6"
      style={{
        color:darkMode ? '#d1d5db' : '#6b7280'
      }}
      >A showcase of my recent work</p>
    </div>
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12 px-6">
      {
      projects.map((project, index) => (
        <div 
        key={project.id} style={
          {
            background: darkMode ? 
            'linear-gradient(to right, #1f2937, #111827)'
            :
            'linear-gradient(to right, #ffffff, #f9fafb)',
            borderColor: darkMode ? '#374151' : 'e5e7eb'
          }
        } className="group rounded-xl border duration-300 hover:border-orange-500/50 transition-all" 
        data-aos='fade-up'
        data-aos-delay={index*100}>
          <div className="h-36 overflow-hidden rounded-t-xl">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

          </div>
          <div className="p-4">
            <h3 className="text-lg font-bold mb-2" style={{
              color:darkMode ? 'white' : '#1f2937'
            }}>{project.title}</h3>
            <p className="text-sm mb-3" style={{
              color: darkMode ? '#d1d5db' : '#6b7280'
            }}>
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {
                project.tags.map((tag,idx)=>(
                  <span key={idx} style={
                    {
                      backgroundColor: darkMode ? '#374151' : '#f3f4f6',
                      color:darkMode ? '#d1d5db' : '#6b7280'
                    }
                  } className="px-2 py-1 text-xs rounded-full">
                    {
                      tag
                    }

                  </span>
                ))
              }
            </div>
            <div className="flex gap-2">
              <a href={project.gitRepo}
               target="_blank"
                style={{
                backgroundColor:darkMode ? '#374151' : '#f3f4f6', 
                color: darkMode ? 'white' : '#374151'
              }} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm rounded-lg hover:opacity-90 transition-colors" data-aos = 'zoom-in'
              data-aos-delay="300">
                <FaGithub className='text-sm' />
                <span>code</span>
              </a>
              <a href={project.demo}
               target="_blank"
                style={{
              background:'linear-gradient(to right, #f97316 , #f59e0b)', 
                color: darkMode ? 'white' : '374151'
              }} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-white text-sm rounded-lg  hover:shadow-orange-500/25 transition-all" data-aos = 'zoom-in'
              data-aos-delay="300">
                <FaExternalLinkAlt className='text-sm' />
                <span>Demo</span>
              </a>

             
            </div>
           
            
            
          </div>

        </div>

      ))
    }
    </div>
    

  </section>
  )
};

export default Project;
