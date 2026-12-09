# Changelog

All notable changes to this project will be documented in this file.

# [1.104.0] - 2026-12-02

### Added

- Sensocon - DataSling Series WS-DP
- Sensocon - DataSling Series WS-HT
- Sensocon - DataSling Series WS-G
- Sensocon - DataSling Series WS-W
- Sensocon - DataSling Series WS-TI
- Sensocon - DataSling Series WS-AI
- Sensocon - DataSling Series WS-VI
- Sensocon - DataSling Series WS-CI

### Changed

- Sensocon DataSling Series WM: updated device photo

### Removed

- Sensocon - DataSling Series WS (replaced by the eight family types above)

# [1.103.0] - 2026-11-26

### Added

- EMU - Professional II
- Kamstrup - Multical

# [1.102.0] - 2026-11-16

### Added

- Sensocon - DataSling Series WS
- Sensocon - DataSling Series WM

# [1.101.5] - 2026-11-05

### Added

- WIKA A2G-520
- WIKA FLRU + NETRIS3
- WIKA GD-20-W
- WIKA NETRIS F
- WIKA PEU + NETRIS3
- WIKA PGU + NETRIS3
- WIKA PGW23.100.11
- WIKA TGU + NETRIS3
- WIKA TRU + NETRIS3
- WIKA TRW

- Sensative - Comfort
- Sensative - Drip
- Sensative - Drip-Oil

### Changed

- Made tests faster
- Testing errors are now none cascading
- Fixed test for dds04-lb

# [1.101.4] - 2026-10-28

### Fixed

- Decentlab TRS11: `dielectricPermittivity` now decodes identically in Node.js and GraalJS by writing out `Math.pow` as multiplications

### Changed

- Option to test in integration mode is now extended
- Dates manipulated while testing are now forced onto UTC

# [1.101.3] - 2026-10-28

### Fixed

- Fixed deprecated references in github actions

# [1.101.2] - 2026-10-27

### Fixed

- Enless TX PULSE 600-036, 600-037, 600-038 and TX CONTACT 600-039: pulse counters now reference `pulseInput/count` and the OPEN/CLOSED state fields no longer reference the boolean `digitalInput`
- Miromico Alarm: removed the out-of-range `maximum` of `batteryUsage`

### Changed

- Schema validation now applies the platform's `$ref` merge (type, unit and measurementType from the reference) and fails on `$ref`s not pointing to a measurement type, type mismatches with the `$ref`, enum values not matching the property type and integer bounds outside the 32-bit range

# [1.101.1] - 2026-10-26

### Fixed

- SmartEnds BrighterBins: `distanceError` is now typed as string to match its enum values

# [1.101.0] - 2026-10-26

### Added

- Miromico - Alarm

### Changed

- Framer push now also controlls sub collections
- Episensor added backfilling cap

# [1.100.3] - 2026-10-19

### Changed

- Added new workflow to push synced requests to framer

# [1.100.2] - 2026-10-13

### Changed

- meta.jsons got reworked. New properties useCases & keywords got introduced and populated.
- Device description also got standardised.

# [1.100.1] - 2026-10-08

### Changed

- WS202 - Interpreting pir as occupancy and give it out as such
- Browan devices - emiting configuration and system data which came with a newer firmware version

# [1.100.0] - 2026-10-07

### Added

- MClimate PIR Mini
- MClimate HT + PIR Lite
- MClimate CO2 + PIR Lite
- MClimate CO2 Display
- MClimate CO2 Display Lite
- MClimate Wireless Thermostat
- MClimate Fan Coil Thermostat
- MClimate 16A Switch & Power Meter (16ASPM)
- MClimate 16A Dry Switch (16ADS)
- MClimate T-Valve
- MClimate Open/Close Sensor

### Fixed

- MClimate Vicki & Vicki V4 - Command responses no longer crash the decoder and status flags (open window, child lock, motor and battery flags) are decoded correctly
- MClimate Vicki - Downlink encoder sends the period for setInternalAlgoParams, a two byte motor position for setTargetTemperatureAndMotorPosition and rounds decimal values
- MClimate Flood Sensor - Flood and box tamper flags are decoded correctly
- MClimate HT & Button - Command responses are decoded instead of being read as a keepalive, which produced wrong values (e.g. 781.3 °C)
- MClimate CO2 - Command responses use the CO2 sensor commands instead of the Vicki ones and no longer end up in the default topic

### Changed

- MClimate Vicki, Vicki V4, Flood Sensor, HT, Button & CO2 - Added a configuration topic for command responses (one datapoint per setting)
- MClimate Vicki & Vicki V4 - Added valve openness, D2D and low battery flags
- MClimate Vicki & Vicki V4 - Removed the raw_payload topic
- MClimate HT & CO2 - Humidity is reported with two decimals instead of being rounded to an integer

# [1.99.2] - 2026-09-30

### Changed

- Episensor - Discarding old episens data as it interfers with the state

# [1.99.1] - 2026-09-28

### Changed

- Disruptive - Added repeat flag on repeated datapoints

# [1.99.0] - 2026-09-01

### Added

- Terabee - POC

### Changed

- Removed and replaced substr with substring

# [1.98.1] - 2026-08-04

### Changed

- Asystom Sentinel - Added posibility for to decode fragmented payloads
- Browan - Catching empty browan payloads

# [1.98.0] - 2026-07-27

### Added

- Elsys - ERS Interact Lite

# [1.97.4] - 2026-07-23

### Changed

- Xovis PC2SV5 - Split occupancy and queue message
- Watteco Bob - Introduced new topic for runtime & status messages and extrapolated description and outputs of already existing datapoints

# [1.97.3] - 2026-07-08

### Changed

- Xovis PC2SV5 - Added support age bucket addon

# [1.97.2] - 2026-07-06

### Changed

- VS350 - Added support for new version

# [1.97.1] - 2026-06-30

### Changed

- DS3604 - Removed aforementioned change again
- Merged available sensors

# [1.97.0] - 2026-06-25

### Added

- Pressac - CT Clamp
- Pressac - Room Conditions Sensor

# [1.96.4] - 2026-06-18

### Changed

- DS3604 - translating Umlaute which where not supported by the device

# [1.96.3] - 2026-06-17

### Changed

- Elsys - removed readme as its not supported
- DT Contact - Added functionality that measures the time the sensor has contact and no contact

# [1.96.2] - 2026-06-09

### Changed

- Elsys - Unified uplink where possible and extended sensor settings for newer device versions

# [1.96.1] - 2026-05-28

### Changed

- Enless - fixed conversion issue for status and alarms

# [1.96.0] - 2026-05-20

### Added

- Efento - 4-20 mA Analog Sensor Interface

# [1.95.1] - 2026-05-13

### Changed

- Warmdesk values are now taken over if space was not used for the defined mimimum usage time
- Added explanation of customFields to the readme

# [1.95.0] - 2026-05-06

### Added

- Pressac - IAQ

# [1.94.0] - 2026-05-05

### Added

- Wika - Netris 2

# [1.93.0] - 2026-04-27

### Changed

- Adds new `counterType` to identify counter measurements:
  - `"counterType": "monotonic"` to identify an ever-increasing counter and never resets under normal operation
  - `"counterType": "delta"` to identify where the device reports the increment since its last transmission rather than the absolute total
  - `"counterType": "gauge"` is the default when the field is absent; set it explicitly only when you want to make the intent unambiguous
  - `"counterType": "categorical"` to identify any measurement whose value is a string enum or boolean — the platform will not attempt arithmetic aggregation on it
- Adds new `*Delta` measurement types for energy and flow

# [1.92.1] - 2026-04-13

### Changed

- VergeSense - Cloud connector - Now also emits sensor report data

# [1.92.0] - 2026-04-02

### Added

- Sensry.io - Kallisto

# [1.91.1] - 2026-03-25

### Changed

- VergeSense - Cloud connector - Now also emits floor data

# [1.91.0] - 2026-03-19

### Added

- Adeunis - Temp 4

# [1.90.0] - 2026-03-10

### Added

- inBiot - MICA
- inBiot - MICA MINI
- inBiot - MICA PLUS
- inBiot - MICA WELL

# [1.89.0] - 2026-02-26

### Added

- Monnit - Wireless current monitoring meter. Available as 20, 150, and 500-amp industrial-grade devices.

# [1.88.2] - 2026-02-25

### Changed

- Enhanced the Disruptive Technologies Wireless Contact Sensor to allow washroom usage output

# [1.88.1] - 2026-02-12

### Changed

- Enhanced the Disruptive Technologies Wireless Contact Sensor to also output door counts

# [1.88.0] - 2026-02-03

### Added

- Episensor - Episensor

### Changed

- Changed cTof function so it rounds the farenheit values up to 2 decimals

# [1.87.0] - 2026-01-28

### Added

- Hilscher - IO-Link Master

# [1.87.1] - 2026-01-30

### Changed

- Changed image size and added IO-Link to the sensor field.

# [1.87.0] - 2026-01-28

### Added

- Hilscher - IO-Link Master

# [1.86.0] - 2026-01-07

### Added

- Dragino - DDS04-LB

# [1.85.0] - 2026-01-6

### Added

- AirThings - Rel. Light

# [1.84.0] - 2025-12-8

### Added

- Dragino - DDS20-LB

# [1.83.0] - 2025-12-4

### Added

- Dragino - LHT65N-VIB
- Milesight - GS601

# [1.82.0] - 2025-11-17

### Added

- Asystom - Sentinel

# [1.81.0] - 2025-11-13

### Added

- Decentlab - Rad

# [1.80.0] - 2025-11-11

### Changed

- TBDW100 - Browan, Disruptive technologies - Proximity, Elsys - EMS Door, Swisscom - Multisense
- Added door count datapoints

# [1.79.0] - 2025-10-23

### Added

- TWTG - Neon Vibration

### Changed

- Nexelec Origin - Now correctly grabs the event.timestamp

# [1.78.0] - 2025-10-21

### Changed

- Netvox & Advantech - Added batteryLevel calculations

# [1.77.1] - 2025-10-17

### Added

- Elsys - ELT-2-Radar
- Elsys - ELT-2-Ultrasonic-5m
- Elsys - ELT-2-Ultrasonic-10m
- Elsys - ELT-2-Ultrasonic-snow
- Elsys - ELT-2-Internal antenna
- Elsys - ERS Display
- Elsys - ERS Display CO2

### Changed

- Updated Elsys names
- Fixed downlink response handling for DS3604
- Added possibility for Xovis to send age data
- Merged Acceleration, Accelerometer - XYZ and Vibration into Accelerometer in the meta files

# [1.77.0] - 2025-10-08

### Added

- Advantech - WISE2410

# [1.76.0] - 2025-10-06

### Added

- Netvox - R712
- Netvox - R718A
- Netvox - R718B
- Netvox - R718G
- Netvox - R718LB
- Netvox - R718WA
- Netvox - RB11E

# [1.75.1] - 2025-10-02

### Changed

- DS3604 Downlink encoder now excpects a payload object and allows multidownlinks

# [1.75.0] - 2025-09-25

### Added

- Nexelec - Origin

### Changed

- Added a fix for the Flash'O where multiple phases can send but would get emited as the same
- Updated a lot of datapoints with schema references

# [1.74.0] - 2025-09-16

### Added

- Enless 600-021
- Enless 600-022
- Enless 600-023
- Enless 600-031
- Enless 600-032
- Enless 600-034
- Enless 600-035
- Enless 600-036
- Enless 600-037
- Enless 600-038
- Enless 600-039
- Enless 600-050
- Enless 600-051
- Enless 600-052
- Enless 600-053
- Enless 600-062
- Enless 600-065
- Enless 600-232

### Changed

- Unifyed occupancy occupancy to send 1 or 0 if its not an elsys device

# [1.73.0] - 2025-09-15

### Added

- Dragino - SE0X-LB
- Enlink - IAQ
- Termokon - MCS-LRW

### Changed

- DS3604 downlink and config additions
- Added Fahrenheit emit to airthings & disruptive devices

# [1.72.0] - 2025-09-08

### Added

- Milesight - CT103
- Thermokon - SAB07
- Milesight - AM102

# [1.71.0] - 2025-09-03

### Changed

- Fixed tests for meta schemas to not time out when schema is not valid

# [1.70.0] - 2025-08-28

### Added

- Descriptions for missing meta schema properties.

# [1.69.0] - 2025-08-19

### Added

- MOKO - LW005-MP
- MOKO - LW007-PIR

# [1.69.0] - 2025-08-19

### Added

- Dragino - S31LB-LS

### Changed

- Fixed race condition while loading schemas in Kuando busylight tests

# [1.68.0] - 2025-07-23

### Added

- Hager - TG563A

### Changed

- Disruptive Proximity now emits washroom usage

# [1.67.0] - 2025-07-16

### Added

- Moko - LW001-BG-PRO

### Changed

- Elsys EMS Door now emits absolutcounts on events too
- Added env template and option to test locally with "LOCAL" TEST_MODE

# [1.66.1] - 2025-07-15

### Changed

- VergeSense now emits sign of live values
- Airthings devices now emit pm values
- Disruptive devices now repeat on change values and suppress lifecycles to once an hour

# [1.66.0] - 2025-07-09

### Added

- Akenza building edge - Energy
- Akenza building edge - Occupancy
- Akenza building edge - Water

### Changed

- Decentlab IAM - Fixed tests

# [1.65.2] - 2025-06-30

### Changed

- Decentlab IAM - Unifyd occupancy topic so its in line with the rest
- Environment data model - added pm4
- IOS data model - added count for buttons
- Spaces data model - added percentFree, percentOccupied

# [1.65.2] - 2025-07-01

### Added

- Usage count measurement type

### Changed

- Browan Tabs Door & Window Sensor, TBDW100 - Add usage count schema

# [1.65.1] - 2025-06-24

### Changed

- Airthings - Merging new and old samples to always emit a complete payload
- Disruptive Technologies temperature & humidity - will now split subsamples into their own samples
- Terabee People Counting XL - Now counts relative and absolute forward and backward

# [1.65.0] - 2025-06-19

### Added

- Airthings - Cloud Connector

### Changed

- BRAKING CHANGE: Disruptive Technologies temperature values will now be saved on the default topic

# [1.64.2] - 2025-06-18

### Changed

- Vergesense - Now repeats samples each hour to keep the buckets full

# [1.64.1] - 2025-06-12

### Changed

- Data model - added feet and inches for distance
- Vergesense Cloud-connector - handling occupancy on a different topic
- Disruptive Proximity and Proximity Counter - now give out calculated values
- Vegapulse Devices - give out distance in all possible units now

# [1.64.0] - 2025-06-11

### Added

- Wika - Netris 1
- Wika - Pew
- Vegapulse - Vegapulse Air 42
- Vegapulse - Vegapulse Air 43

# [1.63.0] - 2025-05-22

### Added

- Axis - People Counter

# [1.62.0] - 2025-05-16

### Added

- Disruptive - Contact
- Disruptive - Proximity Counter
- Disruptive - Touch Counter

# [1.61.0] - 2025-04-23

### Added

- Vegapulse - Vegapulse air
- IMBuildings - VertiCount
- Milesight - CT305
- Milesight - CT310
- Milesight - EM300-CL
- Milesight - FT101
- Milesight - TS201
- Milesight - WS303

### Changed

- Removed illegal temperature values for all Dragino devices

# [1.60.0] - 2025-04-03

### Changed

- New tests for camelcasing datakeys and underscoring topics
- Adapted all the following devices
- IMBuildings - ComfortSensor
- IMBuildings - MoodBox
- IMBuildings - OfficeOccupancyCounter
- IMBuildings - PeopleCounter
- Comtac - LPN_DO
- Decentlab - NTU
- Decentlab - PM
- Enginko - EGK-LW22PLG
- Enginko - MCF-LW12MET
- Lansen - G2-LDP
- Milesight - CT101
- Miromico - Insight
- Talkpool - OY1700
- Xovis - PC2S
- Yosensi - YO-360
- Yosensi - YO-Agribox
- Yosensi - YO-AirflowPro
- Yosensi - YO-AirflowProDual
- Yosensi - YO-Ambience
- Yosensi - YO-Distance
- Yosensi - YO-H2O
- Yosensi - YO-ParticulateMatterSensor
- Yosensi - YO-PeopleCounter
- Yosensi - YO-Power
- Yosensi - YO-RefrigerantMonitor
- Yosensi - YO-RelaySwitch
- Yosensi - YO-Temp
- Yosensi - YO-Thermostat
- Yosensi - YO-VibrationMonitor

# [1.59.0] - 2025-03-12

### Added

- Yosensi - YO-360
- Yosensi - YO-Agribox
- Yosensi - YO-AirflowPro
- Yosensi - YO-AirflowProDual
- Yosensi - YO-Ambience
- Yosensi - YO-Analog
- Yosensi - YO-Distance
- Yosensi - YO-H20
- Yosensi - YO-MeterPulse
- Yosensi - YO-MeterReader2.0
- Yosensi - YO-ParticulateMatterSensor
- Yosensi - YO-PeopleCounter
- Yosensi - YO-Power
- Yosensi - YO-Pulse
- Yosensi - YO-PurePro
- Yosensi - YO-RefrigerantMonitor
- Yosensi - YO-RelaySwitch
- Yosensi - YO-Thermostat
- Yosensi - YO-VibrationMonitor

### Changed

- Elsys - Omit LoRa secrets from config

# [1.58.1] - 2025-01-10

### Added

- Sensoterra - Sensoterra
- Oxon - Oxobutton 2
- Verge Sense - Cloud connector
- Milesight - EM410-RDL
- Milesight - VS351
- Milesight - VS360
- Milesight - WT201

### Changed

- Unifyed noise and sound into sound for topics and available sensors. Also referencing standard schemas

# [1.57.2] - 2025-01-09

### Changed

- Added downlink encoder for the MCLimate Vicki

# [1.57.1] - 2024-12-12

### Changed

- Implemented warm desk logic. Occupancy devices now output an additional time how long they where unoccupied
- Standardised the occupancy value and added minutesSinceLastOccupied for the upcoming warmdesk logic

# [1.57.0] - 2024-11-28

### Added

- Lansen - G2-LDP
- Miromico - Insight MIOTY
- Sentinum - FebrisCO2 MIOTY

# [1.56.0] - 2024-10-17

### Added

- Quandify - Cubicmeter 1.1 plastic
- Quandify - Cubicmeter 1.1 copper

# [1.55.0] - 2024-10-04

### Added

- Dragino - SW3L
- Netvox - R602
- Netvox - R603
- Watecco - Triphaso

### Changed

- Fixed tests for the acrios system device
- Updated Watteco BoB to also interpret V2 Messages
- Updated picture for Milesight AT101

# [1.54.0] - 2024-09-26

### Added

- Decentlab - ALB
- Decentlab - ATM22
- Decentlab - BLG
- Decentlab - CTD10
- Decentlab - CWS
- Decentlab - DLR2-002
- Decentlab - DLR2-003
- Decentlab - DLR2-004
- Decentlab - DLR2-005
- Decentlab - DLR2-006
- Decentlab - DLR2-008
- Decentlab - DLR2-009
- Decentlab - DLR2-010
- Decentlab - DLR2-011
- Decentlab - DLR2-012
- Decentlab - DS18
- Decentlab - GMM
- Decentlab - ISF
- Decentlab - ITST
- Decentlab - KL66
- Decentlab - LID
- Decentlab - LPW
- Decentlab - LWS
- Decentlab - NTU
- Decentlab - OPTOD
- Decentlab - PAR
- Decentlab - PHEHT
- Decentlab - PM
- Decentlab - PR36CTD
- Decentlab - PYR
- Decentlab - RHC
- Decentlab - SDD
- Decentlab - TP
- Decentlab - TRS11
- Decentlab - TRS12
- Decentlab - TRS21
- Decentlab - WRM
- Decentlab - ZN1
- Decentlab - ZN2

# [1.53.0] - 2024-09-24

### Added

- PMX Systems - PMX TCR Radar Object Counter

# [1.52.0] - 2024-09-13

### Added

- Milesight - UC51X
- Watteco - Flash'O

### Changed

- Added state to get the relative counts for: GWFCoder, TBDW100, DWS, EMS-Door, R718N3, SenlabM, Multisense & Presence Mini
- Added new queue_time topic to Xovis

# [1.52.1] - 2024-09-10

### Changed

- Added data flattening on port 100 for ACRIOS Systems ACR-CV-101L-M-X and updated URL

# [1.52.0] - 2024-08-28

### Added

- ACRIOS Systems - ACR-CV-101L-M-X

# [1.51.1] - 2024-07-30

### Changed

- Swisscom Multisense changed the batteryLevel percentage calculation to include the dropoff

# [1.51.0] - 2024-07-12

### Added

- Decentlab - MES5
- Decentlab - TBRG
- smartEnds - Brigther Bins
- mclimate - Cicki V4

### Changed

- Added new possible datapoints for milesight VS133 & VS121

# [1.50.0] - 2024-06-12

### Added

- Decentlab - DWS

### Changed

- Updated isEmpty to react correctly to not initialized objects
- Updated a few urls in the meta
- Updated some images

# [1.50.0] - 2024-05-24

### Changed

- Implemented references for commonly used datapoints

# [1.49.0] - 2024-05-23

### Changed

- Catching illegal datapoints for the seeed senseCAPS210X series

# [1.48.0] - 2024-05-22

### Added

- Yosensi - Temp
- Yosensi - Pure Pro
- Yosensi - Refrigerant Monitor

### Changed

- ioTracker - Removed 0 gps values in case of an illegal datapoint
- senlabM - Changed txPeriod and logperiod as they where expressed in 2 second intervals
- PeopleCounter - Added batteryLevel
- LP8P - Added batteryLevel

# [1.47.0] - 2024-04-26

### Added

- Milesight - CT101
- Milesight - VS135
- Milesight - TS301
- Milesight - TS302

# [1.46.1] - 2024-04-22

### Changed

- Updated data models

# [1.46.0] - 2024-04-17

### Added

- Milesight - VS350

### Changed

- Unified available sensors in the meta.json

# [1.45.0] - 2024-04-12

### Added

- sensingLabs - senlabM

# [1.44.0] - 2024-02-14

### Added

- Tektelic - EdoctorV1

# [1.43.0] - 2024-02-14

### Added

- Elsys - ETHd10
- Elsys - EIAQd10

# [1.42.1] - 2024-01-18

### Changed

- update data-models and add an `example.schema.json` for each default schema

# [1.42.0] - 2024-01-16

### Added

- Alpha Omega Technology / Klax 2.0
- intial set of data models

# [1.41.0] - 2024-01-10

### Added

- tektelik/VIVID - Smart Room Sensor V3.1

### Changed

- renamed tektelik/VIVID - Smart Room Sensor to VIVID - Smart Room Sensor V2.2.0

# [1.40.0] - 2024-01-10

### Added

- Milesight/DS3604
- Milesight/EM300-MLD
- Milesight/EM500-SWL
- Milesight/GS101
- Milesight/GS301
- Milesight/TS101
- Milesight/VS133
- Milesight/VS330
- Milesight/VS340
- Milesight/VS341
- Milesight/WS203
- Milesight/WS51X
- Milesight/WT101

### Changed

- Milesight/AT101: removes location history
- Milesight/EM300-DI: removes location history
- Milesight/EM320-TH: removes temperature/humidity history
- Milesight/WS50X: fixes the output
- Tektelic/EDOCTOR: adjusts name

# [1.39.1] - 2023-11-21

### Changed

- Fixed several data quality issues and improved the overall test setup

# [1.39.0] - 2023-09-27

### Added

- Laiier - SevernWLD

### Changed

- Comtac - Cluey

# [1.38.1] - 2023-09-28

### Added

- Added multiple data model examples

# [1.38.0] - 2023-09-28

### Added

- Nanothings - Nanotag

# [1.38.0] - 2023-09-28

### Added

- Integra - Aquastream
- Enginko - EGK-LW22PLG
- Enginko - MCF-LW12MET
- Enginko - R718N3
- Dragino - Gropoint Air
- Dragino - Gropoint Air V1.1

# [1.37.2] - 2023-08-30

### Added

- Added processingType

### Changed

- Renamed min/max to minimum/maximum

# [1.37.1] - 2023-06-28

### Changed

- Added filllevel compability to all distance sensors

# [1.37.0] - 2023-06-21

### Added

- Seed - SenseCAPT1000A

# [1.36.0] - 2023-06-20

### Added

- Dragino - NDDS20
- Dragino - NDDS75
- Dragino - NSE01

### Changed

- Added new type NBIOT

# [1.35.0] - 2023-06-13

### Added

- Milesight - UC300
- Milesight - EM300-DI
- Milesight - AT101
- Milesight - WS201

# [1.34.1] - 2023-05-28

### Changed

- Added new button topic for the Swisscom Multisense device

# [1.34.0] - 2023-04-03

### Added

- Milesight - EM400-MUD
- Milesight - EM400-TLD
- Milesight - EM400-ULD

### Changed

- Added configuration message to all elsys devices
- Caught to short payload for Abeeway
- Removed inclusion of timestamp for enginko devicses
- Dragino LSN50v2 splitted topics and added test

# [1.33.0] - 2023-03-27

### Added

- Dragino - CPL01
- Dragino - LDDS04
- Dragino - LDDS20
- Dragino - LDDS45
- Dragino - LDDS75
- Dragino - LDS02
- Dragino - LDS03A
- Dragino - LHT52
- Dragino - LHT65
- Dragino - LHT65N
- Dragino - LHT65N-NE117
- Dragino - LLDS12
- Dragino - LLMS01
- Dragino - LSE01
- Dragino - LSN50V2-D20
- Dragino - LSN50V2-D22
- Dragino - LSN50V2-D23
- Dragino - LSN50V2-S31
- Dragino - LSN50V2-S31B
- Dragino - LSPH01
- Dragino - LTC2
- Dragino - LWL02

### Changed

- CM-2 - Updated with new datapoints
- Sentinum - Added Batterylevel
- PepepperLuchs - Took out invalid datapoints
- Ranos DB - Added fix from devs
- IMBuilding Peoplecounter - Added NBIoT functionality

# [1.32.1] - 2023-03-07

### Changed

- Fixed some critical and high vulnerabilities for npm packages

# [1.32.0] - 2023-02-27

### Added

- Milesight - VS132
- Cayenne

### Changed

- Added required for keys in schema files
- Renamed image files to be more standardised
- Renamed voltage to batteryVoltage to standardise keys
- Standardised accceleration/gyro keys

# [1.31.0] - 2023-02-20

### Added

- Sentinum - Apollon Q
- Sentinum - Apollon Zeta
- Sentinum - Febris CO2
- Sentinum - Febris SCW
- Sentinum - Febris TH

# [1.30.6] - 2023-01-25

### Changed

- Xovis - Added timestamp in emit

# [1.30.5] - 2023-01-23

### Changed

- Mclimate - Vicki

# [1.30.4] - 2023-01-17

### Changed

- Xovis - Added more outputs to count

# [1.30.3] - 2023-01-03

### Changed

- RanosDB - Changed uplink to match new firmware and added batteryLevel

# [1.30.2] - 2022-12-20

### Changed

- Added check for name length in meta

# [1.30.1] - 2022-12-15

### Changed

- Xovis PC2SV5 - Summating logic samples into one

# [1.30.0] - 2022-12-09

### Added

- Milesight - AM103
- Milesight - AM307
- Milesight - AM308
- Milesight - AM319
- Milesight - EM300-MCS
- Milesight - EM300-SLD
- Milesight - EM310-TILT
- Milesight - EM310-UDL
- Milesight - EM320-TH
- Milesight - EM320-TILT
- Milesight - EM500-LGT
- Milesight - EM500PP
- Milesight - EM500-PT100
- Milesight - EM500-SMTC
- Milesight - EM500-UDL
- Milesight - WS50X
- Milesight - WS50X2
- Milesight - WS52X
- Milesight - WS136
- Milesight - WS156
- Milesight - WS302

# [1.29.0] - 2022-12-06

### Changed

- Added check for misspelled/missing keys in schema files
- Added check for missing topics in meta files
- Fixed those occurrences

# [1.28.0] - 2022-11-29

### Added

- Ascoel - PB868LR
- Seeed - SenseCAP S2101
- Seeed - SenseCAP S2102
- Seeed - SenseCAP S2103
- Seeed - SenseCAP S2104
- Seeed - SenseCAP S2105
- Seeed - SenseCAP A1101

# [1.27.1] - 2022-11-07

### Changed

- Decentlab - PR26 - Added water level as output, updated test

# [1.27.0] - 2022-11-04

### Added

- HKT - Door sensor
- HKT - People counter
- Terabee - Peoplecounting M
- Terabee - Peoplecounting XL
- Adeunis - Dry Contac
- DigitalMatter - oyster3
- Elsys - elt2ultrasonic
- Ewatch - squid hc lorawan
- Mclimate - vicki

### Changed

- Iotracker - Changed meta
- Disruptive Technologies - Added sqi values

# [1.27.0] - 2022-11-03

### Added

- Comtac - Cluey

### Changed

- Xovis - added mod payloads

# [1.26.0] - 2022-10-28

### Added

- Elsys - ers eco
- Elsys - ers eco co2

# [1.25.0] - 2022-10-21

### Added

- Seeed - S2101
- Seeed - S2102
- Disruptive - CO2
- Disruptive - Motion

# [1.24.0] - 2022-09-21

### Added

- ioTracker - ioTracker3

# [1.23.3] - 2022-09-20

### Added

- Enginko - EGK-LW20W00

### Changed

- Adnexo - updated meta
- Xovis - Added plugin data output

# [1.23.2] - 2022-09-08

### Changed

- Enginko - Sensor now sends all samples and emits on defined timestamps
- Changed battery calculations so no negative numbers will be given out anymore

# [1.23.1] - 2022-09-07

### Changed

- Haltian - Changed uplinks so no unknown messages get pushed & Changed topic weather to environment

# [1.23.0] - 2022-08-21

### Added

- Sensing Labs - Senlab D

# [1.22.1] - 2022-08-05

### Added

- Hidden a lot of cluttering kpis

# [1.22.0] - 2022-08-02

### Added

- Adnexo - Ax-dist

### Changed

- Adnexo - Ax-opto changed shemas to mach ax-dist
- Miromico - REV2_V5 changed key names to mach standards
- Updated some meta information
- Changed some sensor images

# [1.21.0] - 2022-07-13

### Added

- Haltian - Thingsee Air
- Haltian - Thingsee Environment
- Haltian - Thingsee Presence

# [1.20.2] - 2022-07-07

### Added

- Decentlab - IAM - lifecycle hide protocolVersion from KPI's

# [1.20.1] - 2022-07-06

### Changed

- Cleaned up readme
- Using the new helper functions

# [1.20.0] - 2022-07-05

### Added

- Adnexo - Ax-opto
- Dragino - LHT65
- Terabee - Level Monitoring XL

# [1.19.0] - 2022-06-30

### Added

- Digitalmatter - Bolt 2-4G
- Digitalmatter - Dart 3
- Digitalmatter - SensorNode
- Digitalmatter - Yabby

# [1.18.3] - 2022-06-20

### Added

- pepperlFuchs - wilsenSonicLevel

# [1.18.2] - 2022-05-31

### Changed

Cleanup and fixes of the below device types

- Adeunis - Pulse
- Talkpool - OY1110
- Tektelic - Smart Room Base
- Tektelic - Smart Room PIR

# [1.18.1] - 2022-05-30

### Changed

- Strip - Presence uplink
- Busylight- Image

# [1.18.0] - 2022-05-24

### Added

- MClimate - Button
- MClimate - CO2
- MClimate - Flood Sensor
- MClimate - HT
- Talkpool - OY1110
- IMBuildings - Moodbox

# [1.17.0] - 2022-04-26

### Added

- Tektelic - Smart room base
- Tektelic - Smart room PIR
- Bosch - Parking lot sensor V0.39

# [1.16.1] - 2022-03-30

### Changed

- Milesight - Ignoring empty payloads
- Akenza - Device simulator
- Yanzi - Took out occupancy & updated noise schema

# [1.16.0] - 2022-03-22

### Added

- Milesight - AM319
- Milesight - EM300-ZLD
- Milesight - VS121
- Milesight - WS101
- Milesight - WS202
- Milesight - WS301

# [1.15.0] - 2022-03-15

### Removed

- Swisscom - Multisense depricated devicetypes

### Changed

- Abeeway - Trackers new topic for gps failed
- Abeeway - Trackers changed meta
- IMBuildings - Counters changed meta

# [1.14.0] - 2022-03-11

### Added

- Xovis - PC2SV5

# [1.13.0] - 2022-03-03

### Added

- Abeeway - Badge tracker
- Abeeway - Compact tracker
- Abeeway - Micro tracker
- IMBuidlings - Comfort sensor
- IMBuidlings - Office occupancy counter
- IMBuidlings - People counter

# [1.12.2] - 2022-03-02

### Changed

- Adeunis - FTD Network Tester Added batteryLevel
- Sensative - small uplink change
- Swisscom - Multisense small schema change
- Yanzi - Ignoring not documented payloads
- Universal - Fire Extinguisher changed meta

# [1.12.1] - 2022-02-10

### Changed

- Comtac - CM-1 & CM-2 Added batteryLevel
- Elsys - ELT changed schema
- Elsys - CO2 added motion
- Miromico - miro Click deleted unused schema & fixed typo
- Oxon - Oxobutton changed schema
- Sensativ - Strip +Guard changed dataKey name
- Swisscom - Multisense fixed unit typo & rounded voltage
- nke Watteco - BoB assistant changed meta and renamed devicetype

# [1.12.0] - 2022-02-04

### Added

- Yanzi - Comfort
- Yanzi - Motion+
- Yanzi - Presence Mini
- Yanzi - Plug

# [1.11.1] - 2022-01-28

### Changed

- Comtac - CM1 changed schema
- Elsys - ELT-2 changed schema
- Swisscom - Multisense updated meta topics
- Watecco - BoB updated meta

# [1.11.0] - 2022-01-25

### Added

- Elsys - ERS VOC

# [1.10.0] - 2022-01-21

### Added

- Adeunis - Pulse
- Digitalmatter - G62

# [1.9.3] - 2022-01-20

### Changed

- Browan - Changed battery calculation
- Comtac - CM-2 added datapoint to schema
- Elsys - Changed battery calculation
- Elsys - ELT-2 changed meta
- Pipiot - Changed meta

# [1.9.2] - 2022-01-06

### Changed

- Pipiot - Changed meta

# [1.9.1] - 2022-01-11

### Changed

- Browan - Changed name from "Motion Sensor PIR, TBDMS100" -> "Motion Sensor PIR, TBMS100"
- Miromico - Changed name from "Insight" -> "miro Insight"
- Browan - TBSound updated schema & deleted unused data
- Elsys - ERS Sound changed meta
- Miromico - REV 2_5 deleted unused data
- PNI - Placepod changed temperature to signed
- Sensative - Strips changed name of datakey

# [1.9.0] - 2022-01-04

### Added

- Pipiot - LevelSense
- Pipiot - PeopleSense

# [1.8.1] - 2022-01-03

### Changed

- Decentlab IAM - Added batteryVoltage
- Elsys ERS - Deleted motion
- PNIcorp Placepod - Changed meta
- Talkpool OY1700 - Splited schemas

# [1.8.0] - 2021-12-16

### Added

- Browan - TBDMS100

# [1.7.2] - 2021-12-16

### Changed

- Comtact CM-3 - Fixed a bug where wrong topics got emited and added testscript

# [1.7.1] - 2021-12-08

### Changed

- Elsys Door - Added topics in meta to match new output
- Miromico insight - Version & picture
- Sensative - Strip MS-Guard Presence description & availableSensors
- Sensative - Strip Presence availableSensors

# [1.7.0] - 2021-12-02

### Changed

- Bosch - parkingLotSensor Changed string output to ENUM
- Elsys - Added Battery in percent for all sensors which give out voltage
- Elsys - EMS Door spliced schemas so we dont have double KPI for the same value
- Globalsat - LS-113G deleted unused keys
- Oxon - Buttonboard deleted unused key
- PNI - PlacePod changed some data outputs to enum instead of string
- Talkpool - oy1200 changed some data outputs to enum instead of string
- Talkpool - oy1700 changed some data outputs to enum instead of string

### Breaking changes

- Miromico - miro Click V2.5.0 changed name to miro Click and changed Versions
- Miromico - miro Click V2.0.0 deleted old devicetype in response to manufacturer
- Swisscom - Multisense unified all devicetypes to one and named the old ones to deprecated

# [1.6.0] - 2021-11-15

### Added

- Miromico - Insight

# [1.5.1] - 2021-11-15

### Changed

- Sensative - Strip MS-Guard Presence description
- Sensative - Strip Presence description

# [1.5.0] - 2021-10-26

### Added

- Sensative - Strip Presence

### Changed

- Changed folder name for sensative

# [1.4.3] - 2021-10-21

### Changed

- Updated tests to match the new guidelines
- Changed Kuando Busylight name!
- Changed description of ranosDB2

# [1.4.3] - 2021-10-20

### Added

- Added functionality to run tests in integration mode

# [1.4.2] - 2021-10-19

### Changed

- Oxon - Buttonboard changed from button ID to individual button outputs.

# [1.4.1] - 2021-10-18

### Changed

- Added titles/units to schemas

# [1.4.0] - 2021-10-13

### Added

- DSS - Ranos DB 2

# [1.3.2] - 2021-10-12

### Changed

- Disruptive Technologies - Fix event type extraction

# [1.3.1] - 2021-10-11

### Changed

- Disruptive Technologies - Changed images
- Decentlab LP8P - Changed metatext and renamed datakeys

## [1.3.0] - 2021-10-07

### Added

- Plenom - Kuando busylight

## [1.2.0] - 2021-10-07

### Added

- Decentlab - LP8P

# [1.1.6] - 2021-10-07

### Changed

- Distuptive technologies - adapt event payload

# [1.1.5] - 2021-10-06

### Changed

- Adeunis - ftdNetworkTester

### Deleted

- Adeunis - ftdNetworkTesterV2

# [1.1.4] - 2021-10-04

### Changed

- Enginko - MCF-LW12CO2E removed unused schemas and changed meta accordingly
- Xovis PC2S - Updated uplink so it's working with akenza.io & added tests

## [1.1.3] - 2021-09-30

### Added

- Adeunis - ftdNetworkTesterV2

## [1.1.2] - 2021-09-29

### Changed

- Adeunis - ftdNetworkTester added default schema & uplink test

## [1.1.0] - 2021-09-20

### Added

- Milesight - AM104
- Milesight - AM107
- Milesight - EM300-TH
- Milesight - EM500-CO2

# [1.0.18] - 2021-09-17

### Changed

- Enginko - MCF-LW12CO2E cleaned up the uplink

## [1.0.17] - 2021-09-15

### Changed

- New images for Disruptive Technologies Sensors

## [1.0.16] - 2021-09-15

### Added

- Disruptive Technologies - Humidity Sensor
- Disruptive Technologies - Proximity Sensor
- Disruptive Technologies - Temperature Sensor
- Disruptive Technologies - Touch Sensor
- Disruptive Technologies - Water Sensor

## [1.0.15] - 2021-08-18

### Added

- Enginko - MCF-LW12CO2E

## [1.0.14] - 2021-08-10

### Added

- Astraled - CO2, VOC luminaire V0.03

### Fixed

- Schemas of all astraled sensors changed so all possible datapoints are shown

## [1.0.13] - 2021-07-20

### Fixed

- Several name and description improvements

## [1.0.12] - 2021-07-20

### Fixed

- Comtac - CM 1 uplink

## [1.0.11] - 2021-07-12

### Added

- Gavazzi - UWPA/UWPM

## [1.0.10] - 2021-07-06

### Changed

- Deprecates the usage of `payload_hex` => use `payloadHex` instead

## [1.0.9] - 2021-06-22

### Added

- Landis+Gyr - ULTRAHEAT T550

## [1.0.8] - 2021-06-21

### Added

- GWF - RCM®-LRW10

## [1.0.7] - 2021-06-08

### Added

- AstraLED - Mantis
- Aiut - alevel V1
- Aiut - alevel V2

## [1.0.6] - 2021-06-04

### Added

- Tinovi - PM-IO-5-SM

## [1.0.5] - 2021-06-01

### Added

- Comtac - CM-4

## [1.0.4] - 2021-05-20

### Added

- Dragino - LSE01

## [1.0.3] - 2021-05-19

### Added

- Digitalmatter - Oyster

## [1.0.2] - 2021-05-10

### Fixed

- Adds `eslint` to improve code style

## [1.0.1] - 2021-05-07

### Fixed

- Fixes an issue where little endian conversion for GlobalSat LT-20 was wrong

## [1.0.0]

### Added

- Adeunis - FTD Network tester
- Akenza - Device Simulator
- AstraLED - CO2, VOC luminaire
- Avelon - Wisely CarbonSense
- Bosch - Parking Lot Sensor
- Browan - Temperature & Humidity Sensor, TBHH100, Tabs
- Browan - Door & Window Sensor, TBDW100 Tabs
- Browan - Sound Level Sensor, TBSL100, Tabs
- Browan - Water Leak Sensor, TBWL100, Tabs
- Comtac - LPN CM-1 Sensor
- Comtac - LPN CM-2 Sensor
- Comtac - LPN CM-3 Sensor
- Comtac - LPN DO
- Comtac - LPN Multi-Sensor 3
- Decentlab - DL-ATM41
- Decentlab - DL-IAM
- Decentlab - DL-MBX
- Decentlab - DL-PR21
- Decentlab - DL-PR26
- Decentlab - DL-PR36
- Decentlab - DL-SHT35
- Decentlab - DL-SMTP
- Elsys - ELT-2
- Elsys - ELT Lite
- Elsys - EMS Desk
- Elsys - EMS Door
- Elsys - EMS Lite
- Elsys - EMS
- Elsys - ERS CO2 Lite
- Elsys - ERS CO2
- Elsys - ERS Desk
- Elsys - ERS Eye
- Elsys - ERS Lite
- Elsys - ERS Sound
- Elsys - ERS
- GlobalSat - LS-113G
- GlobalSat - LT-20/LT-20P
- Miromico - FMLR IoT Button V2.5.0
- Miromico - FMLR IoT Button V2.0.0
- Netvox - R312A - Wireless Emergency Button
- Netvox - Door R311A-Wireless Door/Window Sensor (LoRaWAN)
- Netvox - R711-Wireless Temperature and Humidity Sensor
- Oxon - Buttonboard (LoRaWAN)
- Oxon - Oxobutton Q, (LoRaWAN)
- PNI - PlacePod (Surface & In-Ground Mount)
- RAK - 612 WisNode Button
- Sensative - All Strips (LoRaWAN)
- Swisscom - Multisense - Ambiance
- Swisscom - Multisense - Button
- Swisscom - Multisense - Door
- Swisscom - Multisense - General
- Swisscom - Multisense - Vibration
- Swisscom - Multisense - Workplace
- Synetica - Enlink DP
- Synetica - Enlink T
- Talkpool - OY1210 CO2 meter
- Talkpool - OY1700 Particles meter
- Universal - Fire Extinguisher
- nke Watecco - BOB Assistant
- Xovis - PC2S
