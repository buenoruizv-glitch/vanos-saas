import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // In a real scenario, this would query Firestore or an InfluxDB to retrieve
  // the latest telemetry from the campervan's ECU.
  
  // Adding random fluctuation to simulate a live engine
  const speed = Math.floor(Math.random() * (100 - 80) + 80);
  const rpm = Math.floor(Math.random() * (3000 - 2000) + 2000);
  
  return NextResponse.json({
    timestamp: new Date().toISOString(),
    speed: speed,
    engineRpm: rpm,
    fuelLevel: 75,
    cleanWater: 85,
    greyWater: 20,
    batteryPrimary: 100,
    batteryAux: 60,
    temperatureInternal: 22.5,
    temperatureExternal: 15.0,
    gps: {
      lat: 40.4168,
      lng: -3.7038
    }
  });
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    
    // Here we would push `payload` to an event queue or write into Firestore.
    console.log("[IoT/Telemetry] Received ECU Payload:", payload);

    return NextResponse.json({ success: true, processedAt: new Date().toISOString() }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Invalid JSON format" }, { status: 400 });
  }
}
