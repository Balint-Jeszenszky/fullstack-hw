import { Button } from "react-bootstrap";
import SensorReadingForm from "./SensorReadingForm";
import { useParams } from "react-router-dom";
import { useState } from "react";
import type { SensorReading } from "../../types/sensorReading";
import { useCreateSensorReading } from "../../hooks/useCreateSensorReading";
import { ErrorModal } from "../../components/ErrorModal";

function SensorReadingsPage() {
  const { id: sensorId } = useParams<{ id: string }>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const { createSensorReading, error, clearError } = useCreateSensorReading();

  const openForm = () => {
    setShowModal(true);
  }

  const cancelSaveReading = () => {
    setShowModal(false);
  }

  const saveReading = (reading: Omit<SensorReading, 'sensorId'>) => {
    if (!sensorId) {
      return;
    }

    createSensorReading({
      sensorId,
      ...reading,
    });

    setShowModal(false);
  }

  return (
    <>
      {error && (
        <ErrorModal show={!!error} message={error.description} code={error.code} closeText="Ok" onClose={clearError} />
      )}
      {showModal && (<SensorReadingForm onCancel={cancelSaveReading} onSave={saveReading} />)}
      <h2>Sensor readings</h2>
      <Button onClick={openForm}>Add new reading</Button>
    </>
  );
}

export default SensorReadingsPage;
