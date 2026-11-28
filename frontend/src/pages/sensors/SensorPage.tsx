import { useNavigate } from "react-router-dom";
import type { Sensor } from "../../types/sensor";

const mockSensorData: Sensor[] = [
  {
    id: '7a503146-8b86-4f07-8fbd-72c877c34384',
    name: 'Sensor 1',
    type: 'TEMPERATURE'
  },
  {
    id: '67945a41-4638-4c67-909b-60bbb4af5586',
    name: 'Sensor 2',
    type: 'HUMIDITY'
  }
]

function SensorPage() {
  const navigate = useNavigate();

  return (
    <table className="table table-hover">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {mockSensorData.map((sensor) => (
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
  );
}

export default SensorPage;
