import React from "react";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";

import LinkedInIcon from "@mui/icons-material/LinkedIn";
import DownloadIcon from "@mui/icons-material/Download";
import PlayForWorkIcon from "@mui/icons-material/PlayForWork";
import EmailIcon from "@mui/icons-material/Email";
import { FaReact, FaNodeJs, FaGithub, FaLinkedin } from "react-icons/fa";
import { SiExpress, SiMongodb } from "react-icons/si";

const Hero = ({ darkMode }) => {
  const socialIcons = [
    {
      icon: InstagramIcon,
      alt: "Instagram",
      link: "https://www.instagram.com/rahul.rajak.09/",
    },
    {
      icon: LinkedInIcon,
      alt: "Linkedin",
      link: "https://www.linkedin.com/in/rahul-kumar-rajak-031565347/",
    },
    {
      icon: GitHubIcon,
      alt: "GitHub",
      link: "https://github.com/rahuldevxhub",
    },
    {
      icon: EmailIcon,
      alt: "Email",
      link: "mailto:rahulrajakchas321@gmail.com",
    },
  ];
  const socialLinks = {
    github: "https://github.com/rahuldevxhub",
    instagram: "https://www.instagram.com/rahul.rajak.09/",
    linkedin: "https://www.linkedin.com/in/rahul-kumar-rajak-031565347/",
    mail: "mailto:rahulrajakchas321@gmail.com",
  };

  const darkTheme = {
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    buttonSecondary:
      "text-white border-2 border-orange-500 hover:bg-orange-600",
    decorativeCircle: "bg-orange-500 opacity",
  };
  const lightTheme = {
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-800",
    buttonSecondary:
      "text-gray-800 border-2 border-orange-500 hover:bg-orange-500 hover:text-white",
    decorativeCircle: "bg-orange-400 opacity-20",
  };

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <div className=" relative overflow-hidden min-h-screen flex flex-col">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="body-font z-10"
      >
        <div className="container mx-auto flex px-4 sm:px-8 lg:px-14 py-12 lg:py-32 flex-col lg:flex-row items-center justify-center gap-12 lg:mt-0 mt-14">
          <div className="lg:w-1/2 w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0">
            <div
              className="flex justify-center lg:justify-start gap-4 sm:gap-6 sm:mb-7 w-full"
              data-aos="fade-up"
              style={{
                animation: "float 4s ease-in-out infinite",
              }}
            >
              {socialIcons.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    data-aos-delay={`${400 + index * 100}`}
                    className="transform hover:scale-110 transition-transform duration-300"
                  >
                    <Icon
                      src={social.icon}
                      alt={social.alt}
                      className={`w-8 h-8 sm:w-10 sm:h-10 object-contain ${darkMode ? "" : "filter brightness-75"}`}
                    />
                  </a>
                );
              })}
            </div>
            <h1
              className={`title-font text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Hi, I'm Rahul
            </h1>
            <p
              className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
              data-aos="fade-up"
              data-aos-delay="600"
            >
              I am a MERN Stack Developer skilled in MongoDB, Express.js, React,
              and Node.js, with experience in building full-stack web
              applications. I am passionate about creating efficient, scalable,
              and user-friendly solutions and continuously improving my
              development skills.
            </p>
            <div className="w-full pt-4 sm:pt-6">
              <div
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <a href={"#"} download className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items justify-center text-white bg-linear-to-r from-orange-500 to-amber-500 border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgba(225, 165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform">
                    <PlayForWorkIcon className="w-4 h-4 sm:h-5 sm:2-5 mr-2" />
                    Download CV
                  </button>
                </a>
                <a href={"#contact"} className="w-full sm:w-auto">
                  <button
                    className={`w-auto sm:w-auto inline-flex items ${theme.buttonSecondary} justify-center text-gray-900 bg-linear-to-r  border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_40px_rgba(225, 165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform`}
                  >
                    <EmailIcon className="w-4 h-4 sm:w-5 sm:h-5  mr-2" />
                    Contact
                  </button>
                </a>
              </div>
            </div>
          </div>
          <div
            className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500">
                  <div
                    className="w-fit rounded-3xl p-[2px] bg-linear-to-r from-cyan-500 via-purple-500 to-pink-500 shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:scale-105 transition duration-500"
                    style={{
                      animation: "float 4s ease-in-out infinite",
                    }}
                  >
                    <div className="bg-[#0b0f1a] rounded-3xl p-6 sm:p-8 w-full  max-w-2xl min-h-[300px] text-sm">
                      {/* Top bar */}
                      <div className="flex gap-2 mb-4">
                        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                      </div>

                      {/* Path */}
                      <p className="text-gray-400 mb-4">~/rahul-portfolio</p>

                      {/* whoami */}
                      <p className="text-gray-400">$ whoami</p>
                      <p className="text-cyan-400 mb-4">
                        → MERN Stack Developer
                      </p>

                      {/* about */}
                      <p className="text-gray-400">$ about_me</p>
                      <p className="text-green-400 mb-4">
                        Passionate about building scalable, efficient and
                        user-friendly web applications.
                      </p>

                      {/* skills */}
                      <p className="text-gray-400">$ skills --list</p>
                      <div className="flex flex-wrap gap-2 mt-2 mb-4">
                        <span className="flex items-center gap-1 bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-md">
                          <FaReact /> React
                        </span>
                        <span className="flex items-center gap-1 bg-green-500/10 text-green-400 px-3 py-1 rounded-md">
                          <FaNodeJs /> Node.js
                        </span>
                        <span className="flex items-center gap-1 bg-gray-500/10 text-gray-300 px-3 py-1 rounded-md">
                          <SiExpress /> Express
                        </span>
                        <span className="flex items-center gap-1 bg-green-700/10 text-green-500 px-3 py-1 rounded-md">
                          <SiMongodb /> MongoDB
                        </span>
                      </div>

                      {/* connect */}
                      <p className="text-gray-400">$ connect</p>
                      <div className="flex gap-3 mt-2">
                        <a href={socialLinks.instagram} target="_blank">
                          <InstagramIcon className="text-blue-400 cursor-pointer hover:scale-110 transition" />
                        </a>
                        <a href={socialLinks.github} target="_blank">
                          <GitHubIcon className="text-white cursor-pointer hover:scale-110 transition" />
                        </a>
                        <a href={"#contact"} >
                          <EmailIcon className="text-pink-400 cursor-pointer hover:scale-110 transition" />
                        </a>
                        <a href={socialLinks.linkedin} target="_blank">
                          <LinkedInIcon className="text-blue-400 cursor-pointer hover:scale-110 transition" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className=" mt-12 inline-block px-6 py-3 rounded-2xl 
  bg-white/5 backdrop-blur-md 
  border border-white/10 
  shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                  data-aos="fade-left"
                  data-aos-delay="400"
                  style={{
                    animation: "float 4s ease-in-out infinite",
                  }}
                >
                  <p className="font-mono text-sm sm:text-base flex items-center gap-2">
                    <span className="text-pink-400">const</span>

                    <span className="text-cyan-400">developer</span>

                    <span className="text-gray-300">=</span>

                    <span className="text-yellow-400">"Rahul"</span>

                    <span className="text-gray-300">;</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
