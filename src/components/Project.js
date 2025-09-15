export default function Project({ title, description, tech, link }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{description}</p>
      <p><b>Tech:</b> {tech}</p>
      {link && (
        <a href={link} style={styles.link} target="_blank" rel="noreferrer">
          View Project
        </a>
      )}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    margin: "10px",
    width: "250px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
  },
  link: {
    display: "inline-block",
    marginTop: "10px",
    color: "blue",
    textDecoration: "underline",
  }
};
