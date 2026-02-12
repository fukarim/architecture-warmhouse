const express = require('express');
const app = express();
const PORT = process.env.PORT || 8081;

app.use(express.json());

function generateRandomTemperature() {
  return Math.round((Math.random() * 50 - 10) * 10) / 10;
}

const LOCATION_BY_SENSOR_ID = {
  '1': 'Living Room',
  '2': 'Bedroom',
  '3': 'Kitchen'
};

const SENSOR_ID_BY_LOCATION = {
  'Living Room': '1',
  'Bedroom': '2',
  'Kitchen': '3'
};

function normalizeLocationAndSensorID(rawLocation, rawSensorID) {
  let location = (rawLocation || '').trim();
  let sensorID = (rawSensorID || '').trim();

  if (location === '') {
    location = LOCATION_BY_SENSOR_ID[sensorID] || 'Unknown';
  }

  if (sensorID === '') {
    sensorID = SENSOR_ID_BY_LOCATION[location] || '0';
  }

  return { location, sensorID };
}

app.get('/temperature', (req, res) => {
  const queryLocation = req.query.location;
  const querySensorID = req.query.sensorId || req.query.sensorID;
  const { location, sensorID } = normalizeLocationAndSensorID(queryLocation, querySensorID);
  
  const response = {
    value: generateRandomTemperature(),
    unit: 'C',
    timestamp: new Date().toISOString(),
    location: location,
    status: 'active',
    sensor_id: sensorID,
    sensor_type: 'digital',
    description: `Temperature reading from ${location}`
  };

  res.json(response);
});

app.get('/temperature/:sensorID', (req, res) => {
  const sensorID = req.params.sensorID;
  const location = LOCATION_BY_SENSOR_ID[sensorID] || 'Unknown';
  
  const response = {
    value: generateRandomTemperature(),
    unit: 'C',
    timestamp: new Date().toISOString(),
    location: location,
    status: 'active',
    sensor_id: sensorID,
    sensor_type: 'digital',
    description: `Temperature reading from ${location}`
  };

  res.json(response);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Temperature API server is running on port ${PORT}`);
});
