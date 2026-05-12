import profile from "../pic/profile.jpeg";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
const About = ({ darkMode }) => {
  const socialLinks = {
    github: "https://github.com/rahuldevxhub",
    instagram: "https://www.instagram.com/rahul.rajak.09/",
    linkedin: "https://www.linkedin.com/in/rahul-kumar-rajak-031565347/",
    mail: "mailto:rahulrajakchas321@gmail.com",
  };

  return (
    <section
      id="about"
      className={`min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 ${
        darkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <div className="max-w-10xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <figure
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-wrap justify-center gap-4 relative order-2 lg:order-1"
        >
          <div
            className="relative w-75 h-75 lg:w-96 lg:h-96 "
            style={{
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <div
              className="absolute -inset-4 lg:-inset-20 bg-linear-to-l  rotate-12  z-0"
              data-aos="zoom-in"
              data-aos-delay="400"
            ></div>
            <img
              src={profile}
              alt=""
              className="w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] rounded-full object-cover z-10 transition-all duration-500 hover:scale-110 hover:-translate-y-2  "
            />
          </div>
        </figure>
        <article
          data-aos="fade-left"
          data-aos-delay="300"
          className="text-center lg:text-left relative order-1 lg:order-2"
        >
          <header>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 text-transparent bg-linear-to-r from-orange-400 to-orange-600 bg-clip-text"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              About Me
            </h1>
          </header>
          <p
            className={`text-sm sm:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 leading-relaxed bg-linear-to-r from-orange-900/10 to-orange-900/5 p-4 sm:p-6 rounded-xl sm:rounded-2xl backdrop-blur-sm 
                ${darkMode ? "text-gray-300" : "text-gray-700"}`}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            I am a MERN Stack Developer with a strong focus on building
            scalable, high-performance, and user-friendly web applications. I
            specialize in MongoDB, Express.js, React, and Node.js, and enjoy
            turning complex problems into simple, efficient solutions. I have
            hands-on experience in developing full-stack projects with clean
            architecture, REST APIs, and responsive UI design. I am passionate
            about writing clean code, improving application performance, and
            continuously learning modern web technologies. My goal is to build
            impactful digital products that deliver great user experiences and
            solve real-world problems.
          </p>
          <div
            className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <div className="flex gap-4 mt-2">
              <a herf={socialLinks.instagram}>
                <InstagramIcon style={{ fontSize: 34 }} className=" text-gray-400cursor-pointer hover:scale-110 transition" />
              </a>
              <a href={socialLinks.github} target="_blank">
                <GitHubIcon style={{ fontSize: 34 }} className={darkMode ? "text-white cursor-pointer hover:scale-110 transition" : "text-gray-900 cursor-pointer hover:scale-110 transition"}/>
              </a>
              <a href={"#contact"}>
                <EmailIcon style={{ fontSize: 34 }} className="text-pink-400 cursor-pointer hover:scale-110 transition" />
              </a>
              <a href={socialLinks.linkedin} target="_blank">
                <LinkedInIcon style={{ fontSize: 34 }} className="text-blue-400 cursor-pointer hover:scale-110 transition" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default About;
{/*   */}
