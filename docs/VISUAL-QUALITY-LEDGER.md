# Visual review ledger

An experience passes after the rendered scene is compared with [What If engine overheating](https://whatif.crawfordgroupholdings.com/engine-overheats/) on desktop and phone widths. Check recognizable components, meaningful motion, distinct causal states, controls, a reduced-motion equivalent and model accuracy. Record screenshots, tests, the source commit and verified production deployment for each pass.

| ID | Experience | Status |
| --- | --- | --- |
| 001 | Inside a Four-Stroke Engine | Local review in progress |
| 002 | How Bicycle Gears Work | Pending visual rework |
| 003 | How Hydraulic Brakes Work | Pending visual rework |
| 004 | How a Refrigerator Moves Heat | Pending visual rework |
| 005 | How an Air Conditioner Works | Pending visual rework |
| 006 | How a Washing Machine Works | Pending visual rework |
| 007 | How an Elevator Works | Pending visual rework |
| 008 | How a Lock and Key Work | Pending visual rework |
| 009 | How Levers and Pulleys Help Us Lift | Pending visual rework |
| 010 | How a Jet Engine Produces Thrust | Pending visual rework |
| 011 | How Electricity Reaches Your Home | Pending visual rework |
| 012 | How a Battery Stores and Supplies Energy | Pending visual rework |
| 013 | How Solar Panels Generate Electricity | Pending visual rework |
| 014 | How a Wind Turbine Generates Electricity | Pending visual rework |
| 015 | How an Electric Motor Turns | Pending visual rework |
| 016 | How a Generator Makes Electricity | Pending visual rework |
| 017 | How a Household Circuit Works | Pending visual rework |
| 018 | How Circuit Breakers and GFCIs Protect People | Pending visual rework |
| 019 | How LEDs Produce Light | Pending visual rework |
| 020 | How an EV Charges | Pending visual rework |

## 001 · Inside a four-stroke engine

Source commit: `6e4aaedf806d40c0cec9086e2145ab3e2de84104`. The piston and crank move in sync through each stroke, with an explicit valve state and an animated chamber volume. The paused view holds a static frame and retains the stroke explanation. The local static build produced 200 lessons and 206 indexed pages. All 211 model tests passed. Chromium checked keyboard mode switching and playback, all four stroke options, the paused reduced-motion view, reflow, and automated accessibility at 1440 px and 393 px. Zero axe WCAG A/AA violations were reported in the tested guided view. Physical device and screen-reader checks were outside this test.

- [desktop-0](visual-review/hiw-001-desktop-0.png)
- [desktop-2](visual-review/hiw-001-desktop-2.png)
- [phone-0](visual-review/hiw-001-phone-0.png)
- [phone-3](visual-review/hiw-001-phone-3.png)

Production deployment and post-deployment verification: pending.
