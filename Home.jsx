import { Link,useLocation} from "react-router-dom"
import "../components/styles.css"
function Home(){
    const location = useLocation();

    return(
        <>
       <h1>This is home page</h1>
       <p>IM belongs to......{location.state?.course}</p>
       <div className="head">
        <Link to="/" state={{course:"CSE"}}>Main</Link> 
        <Link to="/home" state={{course:"CSE"}}>Home</Link>
        <Link to="/about" state={{course:"CSE"}}>About</Link>
        <Link to="/contact" state={{course:"CSE"}}>Contact</Link>
        <br></br>
        </div>
        </>
    )
}

export default Home