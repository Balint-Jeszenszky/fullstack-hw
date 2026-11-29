import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div>
      <Link to="/sensors" className="btn btn-primary">
        Sensors
      </Link>
      <Link to="/alerts" className="btn btn-primary ms-2">
        Alerts
      </Link>
    </div>
  );
}

export default HomePage;
