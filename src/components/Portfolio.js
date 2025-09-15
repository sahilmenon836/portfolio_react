import Project from "./Project";
import { Link } from "react-router-dom";

export default function Portfolio() {
  // Fake project data (you can add your real ones later)
  const projects = [
    {
      title: "Personal Website",
      description: "This very website made with React",
      tech: "React, CSS, React Router",
      link: null
    },
    {
      title: "FS Practical App",
      description: "Mini e-commerce app built as part of practicals",
      tech: "React, Context, Hooks",
      link: "/fsapp"  // internal link
    },
    {
      title: "Python Project",
      description: "A data analysis project using Python and Pandas",
      tech: "Python, Pandas, Matplotlib",
      link: "https://github.com/yourusername/python-project"
    }
  ];

  return (
    <div style={styles.container}>
      <h1>My Portfolio</h1>
      <div style={styles.grid}>
        {projects.map((proj, index) => (
          proj.link && proj.link.startsWith("/") ? (
            // Internal link (React Router)
            <div key={index} style={styles.cardWrapper}>
              <Project {...proj} />
              <Link to={proj.link}>Open</Link>
            </div>
          ) : (
            // External link (GitHub, etc.)
            <Project key={index} {...proj} />
          )
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "30px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cardWrapper: {
    margin: "10px",
  }
};
