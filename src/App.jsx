import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" }
];

const sectionIds = navLinks.map((link) => link.id);

const socials = [
  { name: "GitHub", link: "https://github.com/surajkumar-beep/" },
  { name: "LinkedIn", link: "https://www.linkedin.com/in/surajkumarmahapatro11/" }
];

const stats = [
  { value: 8.59, label: "CGPA", decimals: 2 },
  { value: 5, label: "Projects", decimals: 0 },
  { value: 3, label: "Internships", decimals: 0 },
  { value: 5, label: "Certifications", decimals: 0 }
];

const skills = {
  "Programming Languages": ["Java", "Python", "SQL"],
  Backend: ["Core Java", "JDBC", "Spring Boot", "Servlets"],
  Frontend: ["HTML", "CSS", "JavaScript", "React.js"],
  Database: ["MySQL"],
  Tools: ["GitHub", "VS Code", "Eclipse", "STS"]
};

const techList = Object.values(skills).flat();

const projects = [
  {
    name: "AI-Based Personal Voice Assistant",
    icon: "voice",
    description: "Built a Python-based AI voice assistant for hands-free desktop automation and voice commands.",
    technologies: ["Python", "Speech Recognition", "Automation", "Cohere/OpenAI API"],
    link: "https://github.com/surajkumar-beep/Personal-Voice-Assistant"
  },
  {
    name: "Smart Chatbot for Java Query Language",
    icon: "robot",
    description: "Developed an AI-powered Java debugging assistant using NLP and Flask to detect 35+ Java errors and provide relevant fixes.",
    technologies: ["Python", "NLP", "TF-IDF", "Flask", "Java (javac)", "HTML/CSS"],
    link: "https://github.com/surajkumar-beep/java-chatbot"
  },
  {
    name: "RoadRisk AI",
    icon: "warning",
    description: "Developed an ML-powered road accident severity prediction and analytics platform using Flask.",
    technologies: ["Python", "Machine Learning", "Flask"],
    link: "https://github.com/surajkumar-beep/RoadRisk-AI"
  },
  {
    name: "Stock Price Prediction System",
    icon: "chart",
    description: "Developed a stock price prediction system using machine learning and deep learning models.",
    technologies: ["Python", "Machine Learning", "Pandas", "NumPy", "Matplotlib"],
    link: "https://github.com/surajkumar-beep/Stock-Price-Prediction"
  },
  {
    name: "E-Commerce Web Application",
    icon: "cart",
    description: "Developed a full-stack e-commerce application with authentication, cart management, and order processing.",
    technologies: ["JSP", "Servlets", "JDBC", "MySQL", "Apache Tomcat"],
    link: "https://github.com/surajkumar-beep/ECommerce-Website"
  }
];

const experience = [
  {
    company: "Eduskills Academy",
    role: "Java Full Stack Developer Intern",
    period: "Jan – Mar 2026",
    description:
      "Completed a virtual internship building web applications using Java and frontend technologies. Gained practical experience in backend development, database integration, and web technologies."
  },
  {
    company: "Eduskills Academy",
    role: "SQL and DBMS Intern",
    period: "Apr – Jun 2026",
    description:
      "Completed a virtual internship focused on SQL and database management, working with MySQL queries, database design and data handling."
  },
  {
    company: "Hebbale Academy",
    role: "Python and AWS Cloud Intern",
    period: "45 Days",
    description:
      "Completed a virtual internship through the Industry Exposure Program. Gained hands-on experience with AWS, web technologies, Python, and cloud-based application development."
  }
];

const education = [
  {
    name: "GIET University",
    course: "B.Tech in Computer Science and Engineering",
    result: "CGPA: 8.59"
  },
  {
    name: "Sri Chaitanya Junior College",
    course: "Higher Secondary Education",
    result: "Percentage: 95.2%"
  },
  {
    name: "Gnana Bharati English Medium School",
    course: "Matriculation",
    result: "Percentage: 74.5%"
  }
];

const certifications = [
  {
    provider: "Oracle",
    name: "Data Science Professional Certification",
    link: "https://drive.google.com/file/d/1Gi0g4TUFs2YgD3bYHV0vNlysGKYLRR0H/view?usp=drive_link"
  },
  {
    provider: "AWS",
    name: "Certificate of Python – AWS",
    link: "https://drive.google.com/file/d/1Gz3EURux92TY3grEcMJGftM-odGNqRkk/view?usp=drive_link"
  },
  {
    provider: "Infosys",
    name: "Front End Web Development",
    link: "https://drive.google.com/file/d/1EBvr1hAL_ROijiXsuQrIJSbSTZgheL0H/view?usp=drive_link"
  },
  {
    provider: "Eduskills Academy",
    name: "Java Full Stack Developer Internship",
    link: "https://drive.google.com/file/d/1sH6DFhm_idd03sYyJspIOBIrh5tp6cHO/view?usp=sharing"
  },
  {
    provider: "Eduskills Academy",
    name: "SQL and Database Management Internship",
    link: "https://drive.google.com/file/d/16etT3Un4uDoZsBBY6-hmhTrGuBVhLNgI/view?usp=drive_link"
  }
];

const contactFields = [
  { name: "name", type: "text", placeholder: "Your Name" },
  { name: "email", type: "email", placeholder: "Your Email" },
  { name: "subject", type: "text", placeholder: "Subject" }
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return progress;
}

const delay = (index) => ({ "--i": index });

const from = (side) => `reveal from-${side}`;

const alternate = (index) => (index % 2 ? "right" : "left");

const tilt = {
  onMouseMove: (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${x * 8}deg`);
    event.currentTarget.style.setProperty("--rx", `${-y * 8}deg`);
  },
  onMouseLeave: (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  }
};

function Section({ id, eyebrow, title, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-heading reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TagList({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

function Stat({ value, label, decimals, index }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / 1600, 1);
        setCount(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className={`card stat ${from("right")}`} ref={ref} style={delay(index)} {...tilt}>
      <strong>{count.toFixed(decimals)}</strong>
      <span>{label}</span>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");

  const activeSection = useActiveSection(sectionIds);
  const progress = useScrollProgress();
  useReveal();

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setEmailStatus("Sending message...");

    const form = event.target;
    const data = Object.fromEntries(new FormData(form));

    try {
      await emailjs.send(
        "service_an517jd",
        "template_16lpoek",
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message
        },
        "CDtD_D6lXSulNh2I3"
      );
      setEmailStatus("Your message has been sent successfully.");
      form.reset();
    } catch {
      setEmailStatus("Message could not be sent. Please try again.");
    }
  };

  return (
    <div className={`portfolio ${theme}`}>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <nav className="navbar">
        <a href="#home" className="logo">SKM</a>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
          <button
            className="menu-button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      <header className="hero section" id="home">
        <span className="orb orb-one" />
        <span className="orb orb-two" />

        <div className={`hero-content ${from("left")}`}>
          <p className="eyebrow">Hello, I'm</p>
          <h1>Suraj Kumar Mahapatro</h1>
          <h2>Aspiring Java Developer</h2>
          <p className="hero-text">
            I enjoy building software, solving problems and learning
            new technologies to develop useful applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button primary">View My Projects</a>
            <a href="/Suraj-Resume.pdf" download className="button secondary">Download Resume</a>
            <a href="#contact" className="button secondary">Contact Me</a>
          </div>
        </div>

        <div className={`hero-image ${from("right")}`}>
          <img src="/profile.jpg" alt="Suraj Kumar Mahapatro" />
        </div>
      </header>

      <div className="marquee">
        <div className="marquee-track">
          {[...techList, ...techList].map((tech, index) => (
            <span key={index}>{tech}</span>
          ))}
        </div>
      </div>

      <Section id="about" eyebrow="Get to know me" title="About Me">
        <div className="about-layout">
          <div className={`about-content ${from("left")}`}>
            <p>
              I am an aspiring Java Developer with an interest in software
              development and problem-solving. I enjoy working with Java,
              learning backend technologies and building practical applications.
            </p>
            <p>
              Currently, I am improving my skills in Data Structures and
              Algorithms using Java, Spring Boot, REST APIs and React.js.
              My goal is to grow as a Software Developer.
            </p>
          </div>

          <div className="stats">
            {stats.map((stat, index) => (
              <Stat key={stat.label} {...stat} index={index} />
            ))}
          </div>
        </div>
      </Section>

      <Section id="skills" eyebrow="What I work with" title="My Skills">
        <div className="grid">
          {Object.entries(skills).map(([category, items], index) => (
            <div className={`card ${from(alternate(index))}`} style={delay(index)} key={category} {...tilt}>
              <h3>{category}</h3>
              <TagList items={items} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="What I've built" title="My Projects">
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`card project-row ${from("left")}`} key={project.name} {...tilt}>
              <div
                className="project-icon"
                data-icon={project.icon}
                style={{ "--icon": `url(/icons/${project.icon}.png)` }}
              >
                <span />
              </div>

              <div className="project-body">
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <TagList items={project.technologies} />
              </div>

              <a className="card-link project-link" href={project.link} target="_blank" rel="noreferrer">
                View on GitHub →
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="My journey" title="Experience">
        <div className="timeline">
          {experience.map((item, index) => (
            <div className={`timeline-item ${from("right")}`} key={item.role}>
              <div className="card" {...tilt}>
                <span className="period">{item.period}</span>
                <h3>{item.role}</h3>
                <p className="company">{item.company}</p>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Academic background" title="Education">
        <div className="grid">
          {education.map((item, index) => (
            <div className={`card education-card ${from(alternate(index))}`} style={delay(index)} key={item.name} {...tilt}>
              <h3>{item.name}</h3>
              <p>{item.course}</p>
              <span className="badge">{item.result}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="certifications" eyebrow="My learning journey" title="Certifications">
        <div className="grid">
          {certifications.map((certificate, index) => (
            <div className={`card certificate-card ${from(alternate(index))}`} style={delay(index)} key={certificate.name} {...tilt}>
              <span className="period">{certificate.provider}</span>
              <h3>{certificate.name}</h3>
              <a className="card-link" href={certificate.link} target="_blank" rel="noreferrer">
                View Certificate →
              </a>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Let's connect" title="Contact Me">
        <div className="contact-layout">
          <div className={`contact-info ${from("left")}`}>
            <p>Have a question or an opportunity? Send me a message.</p>
            <a href="mailto:saikumarmahapatro18@gmail.com" className="contact-email">
              saikumarmahapatro18@gmail.com
            </a>
            <div className="social-links">
              {socials.map((social) => (
                <a key={social.name} href={social.link} target="_blank" rel="noreferrer">
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          <form className={`contact-form card ${from("right")}`} onSubmit={handleContactSubmit}>
            {contactFields.map((field) => (
              <input key={field.name} {...field} required />
            ))}
            <textarea name="message" placeholder="Your Message" rows="6" required />
            <button type="submit" className="button primary">Send Message</button>
            <p className="email-status" aria-live="polite">{emailStatus}</p>
          </form>
        </div>
      </Section>

      <a href="#home" className={`to-top ${progress > 0.08 ? "show" : ""}`} aria-label="Back to top">
        ↑
      </a>
    </div>
  );
}

export default App;