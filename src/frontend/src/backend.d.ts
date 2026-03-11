import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Employee {
    id: bigint;
    lat: number;
    lng: number;
    status: string;
    name: string;
    shiftTime: string;
}
export interface Vehicle {
    id: bigint;
    status: string;
    assignedEmployeeIds: Array<bigint>;
    plate: string;
    currentLat: number;
    currentLng: number;
    driverName: string;
}
export interface Alert {
    id: bigint;
    message: string;
    timestamp: bigint;
    severity: string;
}
export interface backendInterface {
    addAlert(message: string, severity: string): Promise<void>;
    addDemoData(): Promise<void>;
    getAllAlerts(): Promise<Array<Alert>>;
    getAllEmployees(): Promise<Array<Employee>>;
    getAllVehicles(): Promise<Array<Vehicle>>;
    updateEmployeeStatus(_employeeId: bigint, _status: string): Promise<void>;
    updateVehiclePosition(_vehicleId: bigint, _lat: number, _lng: number): Promise<void>;
}
