import { useNavigate } from "react-router-dom";
import { useSensors } from "../../hooks/useSensors";
import { ErrorModal } from "../../components/ErrorModal";

function SensorPage() {
  const { sensors, loading, error, refetch } = useSensors();
  const navigate = useNavigate();

  return (
     <>
      <h2 className="mb-4">Sensors</h2>

      {error && (
        <ErrorModal show={!!error} message={error.description} code={error.code} closeText="Retry" onClose={refetch} />
      )}
      
      {loading && (
        <div className="spinner-border fg-primary" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
      )}

      <table className="table table-hover">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {sensors.map((sensor) => (
            <tr
              key={sensor.id}
              onClick={() => navigate(`./${sensor.id}`)}
              className="cursor-pointer"
            >
              <td>{sensor.name}</td>
              <td>{sensor.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default SensorPage;
