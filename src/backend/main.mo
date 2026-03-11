import Array "mo:core/Array";
import Text "mo:core/Text";
import List "mo:core/List";
import Float "mo:core/Float";
import Nat "mo:core/Nat";

actor {
  type Employee = {
    id : Nat;
    name : Text;
    lat : Float;
    lng : Float;
    shiftTime : Text;
    status : Text; // waiting, boarded, completed
  };

  type Vehicle = {
    id : Nat;
    plate : Text;
    driverName : Text;
    currentLat : Float;
    currentLng : Float;
    status : Text; // idle, on_route, completed
    assignedEmployeeIds : [Nat];
  };

  type Alert = {
    id : Nat;
    message : Text;
    severity : Text; // info, warning, critical
    timestamp : Int;
  };

  let employees = List.empty<Employee>();
  let vehicles = List.empty<Vehicle>();
  let alerts = List.empty<Alert>();

  public shared ({ caller }) func addDemoData() : async () {
    employees.add({
      id = 1;
      name = "Alice";
      lat = 12.9716;
      lng = 77.5946;
      shiftTime = "9AM";
      status = "waiting";
    });

    employees.add({
      id = 2;
      name = "Bob";
      lat = 12.9720;
      lng = 77.5950;
      shiftTime = "10AM";
      status = "waiting";
    });

    employees.add({
      id = 3;
      name = "Charlie";
      lat = 12.9730;
      lng = 77.5960;
      shiftTime = "9AM";
      status = "waiting";
    });

    for (i in Nat.range(1, 9)) {
      vehicles.add({
        id = i;
        plate = "KA01" # i.toText();
        driverName = "Driver " # i.toText();
        currentLat = 12.9716 + i.toFloat() * 0.001;
        currentLng = 77.5946 + i.toFloat() * 0.001;
        status = "idle";
        assignedEmployeeIds = [];
      });
    };
  };

  public query ({ caller }) func getAllEmployees() : async [Employee] {
    employees.toArray();
  };

  public query ({ caller }) func getAllVehicles() : async [Vehicle] {
    vehicles.toArray();
  };

  public query ({ caller }) func getAllAlerts() : async [Alert] {
    alerts.toArray();
  };

  public shared ({ caller }) func addAlert(message : Text, severity : Text) : async () {
    let newAlert = {
      id = alerts.size();
      message;
      severity;
      timestamp = 0;
    };
    alerts.add(newAlert);
  };

  public shared ({ caller }) func updateEmployeeStatus(_employeeId : Nat, _status : Text) : async () {
    ();
  };

  public shared ({ caller }) func updateVehiclePosition(_vehicleId : Nat, _lat : Float, _lng : Float) : async () {
    ();
  };
};
