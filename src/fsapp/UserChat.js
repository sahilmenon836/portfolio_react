import { Component } from "react";

class UserChat extends Component {
  constructor(props) {
    super(props);
    this.state = {
      serverUrl: "chatserver.local",
      category: "general",
      messages: []
    };
  }

  componentDidMount() {
    console.log("Connected to", this.state.serverUrl);
  }

  componentDidUpdate(prevProps, prevState) {
    if (
      prevState.serverUrl !== this.state.serverUrl ||
      prevState.category !== this.state.category
    ) {
      console.log("Reconnecting to", this.state.serverUrl, "for", this.state.category);
    }
  }

  componentWillUnmount() {
    console.log("Chat disconnected");
  }

  handleCategoryChange = (e) => {
    this.setState({ category: e.target.value });
  };

  handleMessageChange = (e) => {
    this.setState({ newMessage: e.target.value });
  };

  handleSend = () => {
    if (this.state.newMessage) {
      this.setState({
        messages: [...this.state.messages, this.state.newMessage],
        newMessage: ""
      });
      console.log("New chat request:", this.state.newMessage);
    }
  };

  render() {
    return (
      <div style={styles.chatBox}>
        <h3>User Chat</h3>
        <select value={this.state.category} onChange={this.handleCategoryChange}>
          <option value="general">General</option>
          <option value="electronics">Electronics</option>
          <option value="books">Books</option>
          <option value="furniture">Furniture</option>
        </select>
        <div style={styles.messages}>
          {this.state.messages.map((msg, i) => (
            <p key={i}>💬 {msg}</p>
          ))}
        </div>
        <input
          type="text"
          placeholder="Type message..."
          value={this.state.newMessage || ""}
          onChange={this.handleMessageChange}
        />
        <button onClick={this.handleSend}>Send</button>
      </div>
    );
  }
}

const styles = {
  chatBox: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "10px",
    width: "250px",
    backgroundColor: "white",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.2)"
  },
  messages: {
    border: "1px solid #ccc",
    padding: "5px",
    height: "100px",
    overflowY: "auto",
    marginBottom: "5px"
  }
};

export default UserChat;
