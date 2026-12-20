# Frontend changelog

## Release 6.12.0

- Open either version tile in More to read release notes and switch between the frontend and backend histories. Backend notes require HA-Backend 9.6.0 or later.
- The SMS balance tile now shows PLN above the two decimal places next to the whole amount.

Date: 20.12.2026

## Release 6.11.1

- Updated Daniel’s bedside remote labels. Button 2 now shows dimmer and brighter shelf lighting, and button 4 is unassigned.

Date: 01.12.2026

## Release 6.11.0

- Added brightness controls for Daniel’s shelf light under Lights.
- Updated the bedside remote to show the shelf light and whole-home actions.

Date: 26.11.2026

## Release 6.10.0

- More now shows the backend version, the number of synced entities and the SMS balance in PLN, even when Home Assistant is offline.

Date: 25.11.2026

## Release 6.9.0

- Added infrared remotes for the Philips TV, JBL soundbar and home theater PC.
- The remote control view remembers the last category you used.

Date: 20.11.2026

## Release 6.8.2

- Fixed an issue where holding a tile could open an invisible dialog.
- Interrupted presses no longer open dialogs when the dashboard wakes up.

Date: 18.11.2026

## Release 6.8.1

- The dashboard reconnects and refreshes its data when the browser tab or Fully Kiosk screen wakes up, avoiding repeated connection messages.

Date: 10.11.2026

## Release 6.8.0

- Added weekly radiator schedules. Edit up to six temperature changes per day and copy one day to others.
- Battery indicators now warn at 30% or below.

Date: 09.11.2026

## Release 6.7.1

- Notification cards now show icons, battery levels, overdue days and reasons a device is offline.
- Added a shortcut to Alerts and a notification gallery under More → Testing.

Date: 24.10.2026

## Release 6.7.0

- Added detailed lists for deadlines and sensor alerts, SMS delivery errors and live 3D print progress.
- Water leak notifications now offer a confirmation step before disabling alerts.

Date: 24.10.2026

## Release 6.6.0

- Added radiator controls for the living room and both bedrooms. Check battery levels and adjust the target temperature from the dashboard.

Date: 03.10.2026

## Release 6.5.0

- Added SMS alert controls and a Send test SMS tile under More.

Date: 27.09.2026

## Release 6.4.0

- Added a time range editor for Do Not Disturb and balcony circuit schedules.

Date: 18.09.2026

## Release 6.3.1

- Fixed view transitions when switching between the dashboard, weather and notifications.

Date: 12.09.2026

## Release 6.3.0

- Improved touch feedback for lights and air conditioning, and made mobile weather details easier to navigate.
- Added a notification LED control under More.

Date: 11.09.2026

## Release 6.2.1

- Fixed the layout of tile placeholders while data loads.

Date: 10.09.2026

## Release 6.2.0

- Tiles now show placeholders while waiting for data, keeping the grid in place.

Date: 10.09.2026

## Release 6.1.0

- Added a Backend logs tile under System to inspect and refresh recent events.

Date: 07.09.2026

## Release 6.0.1

- Corrected the wind direction arrow in the weather view.

Date: 07.09.2026

## Release 6.0.0

- Updated light controls and battery readings for newer Home Assistant and Zigbee2MQTT versions.
- Replaced the Zigbee network overview with a battery list and added battery readings to leak sensor tiles.

Date: 05.09.2026

## Release 5.1.1

- Fixed Docker builds that could fail when installing dependencies with Yarn.

Date: 05.09.2026

## Release 5.1.0

- Added a date picker to reset countdowns and removed service enable and disable controls.

Date: 05.09.2026

## Release 5.0.4

- Tiles now give visual feedback as you press them.

Date: 04.09.2026

## Release 5.0.3

- Added vibration feedback for taps and long presses on supported devices.

Date: 04.09.2026

## Release 5.0.2

- Fixed missed clicks on interactive tiles.

Date: 04.09.2026

## Release 5.0.1

- Improved how tiles handle taps, long presses and scrolling.

Date: 04.09.2026

## Release 5.0.0

- The dashboard now connects to Home Assistant through the backend. Set `VITE_BACKEND_HOST` and sign in with `DASHBOARD_ACCESS_TOKEN`.
- The Home Assistant access token stays on the backend. The dashboard can remove its saved login from More.

Date: 03.09.2026

## Release 4.2.0

- Added a floating, translucent navigation bar on mobile.

Date: 19.07.2026

## Release 4.1.0

- Added a tile for Ania’s bedside lamp.

Date: 05.08.2025

## Release 4.0.6

- Made dates in the calendar easier to read.

Date: 22.06.2025

## Release 4.0.5

- Added a calendar to the notifications view and a shortcut for the manual kitchen lighting alert.
- Improved forecast layouts and fixed overflow in the printer camera view.

Date: 21.06.2025

## Release 4.0.4

- Restored kitchen light readings after the illuminance sensor changed its identifier.

Date: 10.04.2025

## Release 4.0.3

- Fixed the balcony power tile so it reads the correct sensor.

Date: 23.11.2024

## Release 4.0.2

- Updated balcony controls to use the new electrical circuit.

Date: 23.11.2024

## Release 4.0.1

- Restored the Bambu Lab camera view after its Home Assistant entity changed.

Date: 28.10.2024

## Release 4.0.0

- Added support for universal remotes and whole-home light controls.
- Updated the button labels on Daniel’s remote.

Date: 07.10.2024

## Release 3.7.1

- Added a switch to turn off the printer automatically after a print finishes.

Date: 08.09.2024

## Release 3.7.0

- Added Bambu Lab printer status, a camera view, pause and light controls, and power monitoring.

Date: 30.08.2024

## Release 3.6.1

- Fixed the dismiss action on washing machine notifications.

Date: 20.08.2024

## Release 3.6.0

- Added energy monitoring tiles and replaced the old washing machine state tile.

Date: 19.08.2024

## Release 3.5.1

- Added a coffee machine cleaning countdown.
- The air conditioner now highlights the selected operating and fan modes.

Date: 12.07.2024

## Release 3.5.0

- Added the washing machine leak sensor to Alerts.

Date: 04.07.2024

## Release 3.4.3

- Added switches for the Gree air conditioner’s X-Fan, panel light and health mode.

Date: 28.06.2024

## Release 3.4.2

- Fixed unresponsive touch controls on the air conditioner tile.

Date: 16.06.2024

## Release 3.4.1

- Added circuit breaker tiles for the air conditioner.

Date: 12.06.2024

## Release 3.4.0

- Added controls for a Gree air conditioner, including temperature, operating mode and fan settings.

Date: 28.05.2024

## Release 3.3.3

- Added countdowns for car insurance renewal and vehicle inspection.

Date: 04.05.2024

## Release 3.3.2

- Fixed a remote control button that could not be selected.

Date: 21.04.2024

## Release 3.3.1

- Added cabinet lighting controls and rearranged the light tiles.

Date: 19.03.2024

## Release 3.3.0

- Grouped kitchen automation controls and maintenance deadlines in Automations.
- The service status table now shows which services are enabled.

Date: 09.02.2024

## Release 3.2.3

- Fixed the air quality display when no reading is available.

Date: 25.01.2024

## Release 3.2.2

- Updated kitchen controls for the new lighting automation and added an action to water filter inspection reminders.

Date: 07.01.2024

## Release 3.2.1

- Added UV and air quality history charts to the weather view.

Date: 05.01.2024

## Release 3.2.0

- Added action buttons to notifications and clearer remote control labels.
- The NAS security tile now hides details when the sensor is unavailable.

Date: 30.12.2023

## Release 3.1.3

- Corrected the pressure change shown on the weather tile.

Date: 21.12.2023

## Release 3.1.2

- Updated single-button remote controls to send commands through the backend.

Date: 21.12.2023

## Release 3.1.1

- Added the chance of rain to compact weather and connected the living room and kitchen remotes to the backend.

Date: 19.12.2023

## Release 3.1.0

- Added air quality readings from the World Air Quality Index project.

Date: 07.12.2023

## Release 3.0.0

- Added a notifications view with active alerts, dismiss controls and Do Not Disturb hours.
- Added a dialog for testing notifications.

Date: 06.12.2023

## Release 2.4.1

- The service status view now shows the backend’s current time, start time and uptime.

Date: 02.12.2023

## Release 2.4.0

- Updated tiles to use full Home Assistant entity IDs and added a WC light control and a humidity chart for Ania’s room.

Date: 01.12.2023

## Release 2.3.0

- Added controls for living room ceiling sections and the balcony light.
- The dashboard now reconnects when the tab regains focus and shows loading indicators for history and service status.

Date: 28.11.2023

## Release 2.2.2

- Restored Zigbee device readings after naming changes in Home Assistant and Zigbee2MQTT.

Date: 21.11.2023

## Release 2.2.1

- Fixed reversed switch labels and unnecessary desktop scrolling.
- Weather tiles now indicate when visibility or gust data is missing.

Date: 20.11.2023

## Release 2.2.0

- Added a detailed weather view with a forecast table, history charts and an expandable rain radar.

Date: 18.11.2023

## Release 2.1.0

- Improved mobile forecasts with a scrollable hourly view and a more compact daily layout.

Date: 13.11.2023

## Release 2.0.1

- The weather view now adapts to screen width and opens from the dashboard widget.

Date: 06.11.2023

## Release 2.0.0

- Connected the dashboard to the backend for current weather, hourly and daily forecasts and service status.

Date: 03.11.2023

## Release 1.1.2

- Added a water mineralization filter countdown and adjusted filter replacement warnings.

Date: 22.10.2023

## Release 1.1.1

- Added a speaker test and server rack temperature readings.

Date: 22.09.2023

## Release 1.1.0

- Replaced Customization with More and removed background and color settings.
- Countdown tiles now distinguish overdue dates from upcoming ones.

Date: 15.09.2023

## Release 1.0.1

- Added living room and kitchen remote controls and a dashboard version tile.
- Fixed a reconnect loop after losing the connection.

Date: 30.08.2023

## Release 1.0.0

- Started the dashboard project. The first version grew to include mobile and tablet layouts, Home Assistant controls, sensor history and alerts.

Date: 24.06.2023
