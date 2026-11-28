import { Button } from "react-bootstrap";
import SensorReadingForm from "./SensorReadingForm";
import { useParams } from "react-router-dom";
import { useState } from "react";
import type { SensorReading } from "../../types/sensorReading";

function SensorReadingsPage() {
  const { id: sensorId } = useParams<{ id: string }>();
  const [showModal, setShowModal] = useState<boolean>(false);

  const openForm = () => {
    setShowModal(true);
  }

  const cancelSaveReading = () => {
    setShowModal(false);
  }

  const saveReading = (reading: Partial<SensorReading>) => {
    console.log(reading)
  }

  return (
    <>
      <SensorReadingForm show={showModal} onCancel={cancelSaveReading} onSave={saveReading} />
      <h2>Sensor readings</h2>
      <Button onClick={openForm}>Add new reading</Button>
    </>
  );
}

export default SensorReadingsPage;
