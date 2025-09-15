export default function Profile() {
  return (
    <div style={styles.container}>
      <img 
        src="https://via.placeholder.com/150" 
        alt="Profile" 
        style={styles.image} 
      />
      <h1>Hey, I’m Sahil Menon</h1>
      <p>
        I’m a BCA student at PCACS College. Passionate about coding, 
        web development, and exploring cybersecurity & ethical hacking.
      </p>
      <p><b>Skills:</b> React, HTML, CSS, JavaScript, Python</p>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  image: {
    borderRadius: "50%",
    marginBottom: "20px",
  }
};
