import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="found"> 
            <h2>Sorry</h2>
            <p>The page can not found</p>
            <Link to="/" style={{
                color:'black',
                fontSize:'20px',
                fontFamily: "'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif"
            }}>Back To The Homepage</Link>
        </div>
    );
}
 
export default NotFound;