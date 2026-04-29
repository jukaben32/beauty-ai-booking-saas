import { appointments } from "@/lib/demo-data"; export default function AppointmentTable() { return <pre>{JSON.stringify(appointments, null, 2)}</pre>; }
