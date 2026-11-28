import { useEffect } from "react";
import { useAlerts } from "../../hooks/useAlerts";

function AlertsPage() {
  const { alerts, loading, refetch } = useAlerts();

  useEffect(() => {
    const intervalId = setInterval(refetch, 5000);
    return () => clearInterval(intervalId);
  }, [refetch]);

  return (
    <>
      <h2 className="mb-4">Alerts</h2>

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
