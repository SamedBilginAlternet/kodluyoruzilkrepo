import { motion } from "framer-motion";

const quickStats = [
  {
    icon: "EDU",
    text: "Computer Engineering (Pamukkale University Graduate)",
  },
  {
    icon: "WORK",
    text: "Currently working at Alternet Yazilim",
  },
  {
    icon: "APP",
    text: "Creator of LearnGerman-AIBuddy (Live on App Store & Google Play)",
  },
  {
    icon: "LIFE",
    text: "Motorcycle enthusiast & Tech explorer",
  },
];

const techStack = [
  { category: "Backend", tools: ".NET, Java, Spring Boot" },
  { category: "Frontend/Mobile", tools: "React, Flutter" },
  { category: "Databases", tools: "MS SQL Server, MySQL" },
  { category: "Infrastructure", tools: "Docker, CI/CD" },
];

const projects = [
  {
    title: "LearnGerman-AIBuddy",
    desc: "An AI-integrated mobile app for language learners. Developed with Flutter and a robust backend.",
  },
  {
    title: "Hospital Management System",
    desc: "A modern microservices-based approach to healthcare management built with Java/Spring Boot.",
  },
  {
    title: "ERP Dyehouse Management",
    desc: "Specialized workflow management for the textile industry.",
  },
];

const activities = [
  { label: "Backend Architecture", level: 92 },
  { label: "Microservices", level: 88 },
  { label: "Mobile Performance", level: 85 },
];

const shell = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const list = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export default function App() {
  return (
    <motion.main className="profile-page" variants={shell} initial="hidden" animate="show">
      <motion.span
        className="orb orb-a"
        aria-hidden="true"
        animate={{ y: [0, -8, 0], x: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="orb orb-b"
        aria-hidden="true"
        animate={{ y: [0, 9, 0], x: [0, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.header
        className="profile-header"
        variants={rise}
      >
        <p className="tag">SamedBilginAlternet</p>
        <h1>Full Stack Software Engineer</h1>
        <p>
          I am a Full Stack Software Engineer and Computer Engineering Master's Student
          based in Istanbul. I specialize in building robust backend architectures,
          scalable microservices, and high-performance mobile applications.
        </p>
      </motion.header>

      <section className="content-grid" aria-label="Profile content">
        <motion.section
          className="panel panel-3d"
          aria-label="Quick Stats"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>Quick Stats</h2>
          <motion.ul className="stats-list" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            {quickStats.map((item) => (
              <motion.li
                key={item.text}
                className="stat-item"
                variants={rise}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <span className="stat-badge">{item.icon}</span>
                <p>{item.text}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>

        <motion.section
          className="panel panel-3d"
          aria-label="Tech Stack and Tools"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>Tech Stack & Tools</h2>
          <motion.ul className="stack-table" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {techStack.map((row) => (
              <motion.li
                key={row.category}
                className="stack-row"
                variants={rise}
                whileHover={{ y: -3 }}
              >
                <strong>{row.category}</strong>
                <p>{row.tools}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>

        <motion.section
          className="panel panel-3d"
          aria-label="GitHub Activities and Stats"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>GitHub Activities & Stats</h2>
          <motion.ul
            className="simple-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            variants={list}
          >
            {[
              "Samed's Stats",
              "Top Languages",
              "GitHub Streak",
            ].map((item) => (
              <motion.li key={item} variants={rise}>
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>

        <motion.section
          className="panel panel-3d"
          aria-label="Highlighted Projects"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>Highlighted Projects</h2>
          <motion.ol className="project-list" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
            {projects.map((project) => (
              <motion.li key={project.title} variants={rise}>
                <motion.article className="project-item" whileHover={{ y: -4 }}>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                </motion.article>
              </motion.li>
            ))}
          </motion.ol>
        </motion.section>

        <motion.section
          className="panel panel-3d"
          aria-label="Connect with me"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>Connect with Me</h2>
          <nav className="connect-links" aria-label="Social links">
            <a href="#" aria-label="LinkedIn profile">LinkedIn</a>
            <a href="#" aria-label="Email address">Email</a>
          </nav>
        </motion.section>

        <motion.section
          className="panel panel-3d"
          aria-label="Live engineering activity"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <h2>Live Engineering Focus</h2>
          <motion.ul
            className="activity-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={list}
          >
            {activities.map((item) => (
              <motion.li key={item.label} variants={rise}>
                <header>
                  <strong>{item.label}</strong>
                  <span>{item.level}%</span>
                </header>
                <meter min="0" max="100" value={item.level} />
              </motion.li>
            ))}
          </motion.ul>
        </motion.section>

        <motion.section
          className="quote"
          variants={rise}
          whileHover={{ scale: 1.01 }}
          aria-label="Quote"
        >
          "The best way to predict the future is to invent it."
        </motion.section>
      </section>

      <motion.footer
        className="profile-footer"
        variants={rise}
      >
        Portfolio snapshot powered by React + Framer Motion.
      </motion.footer>
    </motion.main>
  );
}
