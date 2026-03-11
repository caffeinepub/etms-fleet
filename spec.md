# ETMS - Enterprise Transport Management System

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Three-view tabbed app: Employee App, Driver App, Employer Dashboard
- Employee App: shift info card (time, vehicle plate, ETA countdown), Scan QR/Board button, Cancel Ride, Masked Call Driver buttons, live Leaflet map with animated cab marker and employee pickup markers
- Driver App: digital manifest list of stops (employee name, pickup time, distance), No Show button, Leaflet map with office marker
- Employer Dashboard: God's Eye Fleet View with Leaflet map showing 8+ cabs, stats cards (active vehicles, employees pooled, CO2 saved, seat utilization), live alerts panel
- Global SOS button in header (red, triggers alert toast + adds alert to dashboard)
- Live GPS indicator badge in header
- Toast notification system for all actions
- Simulated real-time car movement on employee map
- Backend stores: employees list, fleet vehicles, alerts log, route assignments

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: Store employees, vehicles, route assignments, alerts. Provide query/update APIs.
2. Frontend: Dark theme (bg-gray-950), three tabs, Leaflet maps via react-leaflet or direct Leaflet import, toast system, animated car simulation, all interactivity from original HTML reproduced.
