import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <Link to="/sensors" className="btn btn-primary">
        Sensors
      </Link>
    </div>
  );
}

export default HomePage;
