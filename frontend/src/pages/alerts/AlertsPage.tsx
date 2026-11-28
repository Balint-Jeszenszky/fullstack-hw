import { useEffect } from "react";
import { useAlerts } from "../../hooks/useAlerts";
import { ErrorModal } from "../../components/ErrorModal";

function AlertsPage() {
  const { alerts, loading, refetch, error } = useAlerts();

  useEffect(() => {
    if (error) {
      return;
    }

    const intervalId = setInterval(refetch, 5000);
    return () => clearInterval(intervalId);
  }, [refetch, error]);

  return (
    <>
      <h2 className="mb-4">Alerts</h2>

      {error && (
        <ErrorModal show={!!error} message={error.description} code={error.code} closeText="Retry" onClose={refetch} />
      )}

      {loading && (
        <div className="spinner-border fg-primary" role="status">
          <span className="visually-hidden">Loading…</span>
        </div>
      )}

      {!loading && (
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Message</th>
              <th>Sensor</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr
                key={`${alert.sensorId} ${alert.timestamp}`}
                className="cursor-pointer"
              >
                <td>{alert.message}</td>
                <td>{alert.sensorId}</td>
                <td>{alert.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default AlertsPage;
