import { Link,useLocation } from "react-router-dom"
import "../components/styles.css"


function Master(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/" state={{course:"CSE"}}>Main</Link> 
        <Link to="/home" state={{course:"CSE"}}>Home</Link>
        <Link to="/about" state={{course:"Ap"}}>About</Link>
        <Link to="/contact" state={{course:"CSE"}}>Contact</Link>
        <br></br>
        <h1>This is the main page u know!!!!</h1>
        <input type="text" placeholder="Enter Your Name"/>
        <p>IM belongs to......{location.state?.course}</p>
        <p></p>
        </div>        
        </>
    )
}

export default Master