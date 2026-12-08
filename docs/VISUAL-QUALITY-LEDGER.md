# Visual review ledger

An experience passes after the rendered scene is compared with [What If engine overheating](https://whatif.crawfordgroupholdings.com/engine-overheats/) on desktop and phone widths. Check recognizable components, meaningful motion, distinct causal states, controls, a reduced-motion equivalent and model accuracy. Record screenshots, tests, the source commit and verified production deployment for each pass.

| ID | Experience | Status | Rendered review notes |
| --- | --- | --- | --- |
| 001 | Inside a Four-Stroke Engine | Local review in progress | Linked stroke motion reviewed locally. Production verification pending. |
| 002 | How Bicycle Gears Work | Local review in progress | Chain, pedals and wheels move at the selected ratio. Production verification pending. |
| 003 | How Hydraulic Brakes Work | Pending visual rework | Caliper area changes the reading with virtually identical pad geometry. |
| 004 | How a Refrigerator Moves Heat | Pending visual rework | Show heat crossing each coil when the compressor runs. |
| 005 | How an Air Conditioner Works | Pending visual rework | Show indoor and outdoor air paths with clear operating modes. |
| 006 | How a Washing Machine Works | Pending visual rework | Keep the water level independent of the rotating drum and show discharge. |
| 007 | How an Elevator Works | Pending visual rework | Link car, counterweight, ropes and sheave to the same travel. |
| 008 | How a Lock and Key Work | Pending visual rework | Show the key lift the pins and align the shear line before the plug turns. |
| 009 | How Levers and Pulleys Help Us Lift | Pending visual rework | Animate the lever pivot or rope and load together for each rig. |
| 010 | How a Jet Engine Produces Thrust | Pending visual rework | Show the gas stream through compressor, combustor, turbine and nozzle. |
| 011 | How Electricity Reaches Your Home | Pending visual rework | Make changes in current and line heating visible at equal delivered power. |
| 012 | How a Battery Stores and Supplies Energy | Pending visual rework | Show distinguishable external charge transfer and internal ion migration. |
| 013 | How Solar Panels Generate Electricity | Pending visual rework | Connect light reaching the cells to DC output and inverter action. |
| 014 | How a Wind Turbine Generates Electricity | Pending visual rework | Distinguish low wind from protective cut-out and check active rotor states. |
| 015 | How an Electric Motor Turns | Pending visual rework | Connect the supplied electrical state to rotor torque. |
| 016 | How a Generator Makes Electricity | Pending visual rework | Connect coil angle to a signed AC output trace. |
| 017 | How a Household Circuit Works | Pending visual rework | Show switches and loads as recognizable components with visible branch response. |
| 018 | How Circuit Breakers and GFCIs Protect People | Pending visual rework | Show the appropriate protection contacts open and the load de-energize. |
| 019 | How LEDs Produce Light | Pending visual rework | Show the emitting junction in the lit state and distinguish missing current control. |
| 020 | How an EV Charges | Pending visual rework | Show charging hardware and the rate change during tapering. |

## 001 · Inside a four-stroke engine

Source commit: `6e4aaedf806d40c0cec9086e2145ab3e2de84104`. The piston and crank move in sync through each stroke, with an explicit valve state and an animated chamber volume. The paused view holds a static frame and retains the stroke explanation. The local static build produced 200 lessons and 206 indexed pages. All 211 model tests passed. Chromium checked keyboard mode switching and playback, all four stroke options, the paused reduced-motion view, reflow, and automated accessibility at 1440 px and 393 px. Zero axe WCAG A/AA violations were reported in the tested guided view. Physical device and screen-reader checks were outside this test.

- [desktop-0](visual-review/hiw-001-desktop-0.png)
- [desktop-2](visual-review/hiw-001-desktop-2.png)
- [phone-0](visual-review/hiw-001-phone-0.png)
- [phone-3](visual-review/hiw-001-phone-3.png)

Production deployment and post-deployment verification: pending.

## Desktop review of the first and last activity options

- [Experiences 1–5](visual-review/hiw-audit-1.jpg)
- [Experiences 6–10](visual-review/hiw-audit-2.jpg)
- [Experiences 11–15](visual-review/hiw-audit-3.jpg)
- [Experiences 16–20](visual-review/hiw-audit-4.jpg)

All 20 pairs were captured and visually inspected. This sampling does not establish complete motion, responsive or accessibility coverage for experiences 002–020.

## 002 · How Bicycle Gears Work

Source commit: `91dd900dfe2994b9903c616acb9a29deb4c468b1`. Sprocket size follows tooth count, and the chain links, cranks and wheel spokes move together during guided playback. The reduced-motion view preserves the selected gear geometry, ratio, distance and torque explanation. The local build and 211 model tests passed. Chromium verified the three selectable gear ratios, animation periods, keyboard playback, reduced-motion state and 393 px reflow. Production verification is pending.

- [desktop-0](visual-review/hiw-002-desktop-0.png)
- [desktop-2](visual-review/hiw-002-desktop-2.png)
- [phone-0](visual-review/hiw-002-phone-0.png)
- [phone-2](visual-review/hiw-002-phone-2.png)
