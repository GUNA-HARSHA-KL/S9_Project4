import { Link,useLocation } from "react-router-dom";
import "../components/styles.css";

function Contact() {
  const location = useLocation();
  return (
    <div className="head">
      <nav className="nav">
        <Link to="/" state={{course:"CSE"}}>Main</Link>
        <Link to="/home" state={{course:"CSE"}}>Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/contact" state={{course:"CSE"}}>Contact</Link>
      </nav>

      <h1>Welcome to Contact Page!</h1>

      <div className="contact-card">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp0AKMRV13RBckpYo3XpdhsFcGutHZrO9NRA&s"
          alt="Profile"
          className="profile-pic"
        />
        <p><b>IM belongs to......{location.state?.course}</b></p>
        <p><b>Name:</b> Guna Harsha Gajula</p>
        <p><b>ID Number:</b> 2500030140</p>
        <p><b>Year:</b> 1st Year</p>
        <p><b>Branch:</b> CSE</p>
        <p><b>Address:</b> Tenali</p>
      </div>
    </div>
  );
}

export default Contact;