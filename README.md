# NaviGo V2.1: DIY 6-DOF-Style 3D Navigation Controller

**Print. Build. Navigate. Electronics around $20.**
Stop navigating 3D with one hand. **NaviGo V2.1** is a **100% PCB-free** DIY 6-axis 3D navigation controller powered by the **Waveshare RP2040-Zero**, delivering smooth native viewport control across **8 major desktop CAD, 3D, and game-engine platforms** plus **browser-based Web CAD** on **Windows and Linux**, at a fraction of the $150 to $400 price of commercial 3D mice.

**Featured on Instructables**, where the build files are free as a Christmas gift.

![Platform](https://img.shields.io/badge/OS-Windows%20%7C%20Linux-0284C7?style=for-the-badge)
![Microcontroller](https://img.shields.io/badge/MCU-RP2040--Zero-141820?style=for-the-badge)
![Apps](https://img.shields.io/badge/Supported%20Apps-8%20Desktop%20%2B%20Web%20CAD-16A34A?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Hardware-PCB--Free-D97706?style=for-the-badge)
[![3D Assembly Manual](https://img.shields.io/badge/3D%20Manual-Interactive%20Viewer-7C3AED?style=for-the-badge)](https://eslameldeknawy.github.io/NaviGo-3D-Controller/)

---

## Watch NaviGo in Action

[![NaviGo Demo Across CAD, 3D and Engine Apps](https://img.youtube.com/vi/HrUuJDkjKqE/maxresdefault.jpg)](https://youtu.be/HrUuJDkjKqE)

**[Watch the full demo on YouTube](https://youtu.be/HrUuJDkjKqE)**: native viewport navigation across 3ds Max, Blender, FreeCAD, Inventor, Maya, Unity, Fusion 360, and AutoCAD, plus a top-down view of the reactive WS2812B LED ring.
**[Watch the step-by-step assembly and setup video](https://youtu.be/Sm0FoQflIkc)**: complete walkthrough of wiring, sensor alignment, 3D assembly, and software setup.

---

## Interactive 3D Assembly Manual

[![NaviGo Interactive 3D Assembly Manual](images/interactive_guide.png)](https://eslameldeknawy.github.io/NaviGo-3D-Controller/)

**[Open the Interactive 3D Assembly Manual in your browser](https://eslameldeknawy.github.io/NaviGo-3D-Controller/)** (runs directly on GitHub Pages, no download required).

- **7-step guided assembly** with a built-in step checklist for every stage of the build.
- **Exploded view slider (0% to 100%)** and **X-Ray mode** so you can see exactly how every layer stacks together.
- **Parts Inspector (19 components):** click any printed or electronic component to inspect its exact placement and role.
- **Orbit, zoom, Day/Night mode, and keyboard shortcuts** (`← / →` for steps, `X` for X-Ray, `R` to reset camera).

---

## How You Drive It

- **Pan:** tilt the knob left, right, up, or down.
- **Orbit:** hold the top touch sensor and tilt.
- **Zoom:** touch either side zoom sensor.
- **Roll:** hold the top touch together with either side touch, then tilt left or right.

Six movements across modes: three translations and three rotations, with the LED ring showing the current mode.

---

## Get the Complete DIY Build Package

The unified composite firmware (`NaviGo.uf2`), Universal Installers (Windows `.exe` and Linux `.AppImage`), Web CAD browser extension, interactive 3D assembly manual, and pinout reference are freely hosted right here to keep updates effortless.
To build your own unit, grab the **3D-printable STL/3MF files (Parts 0 to 7 plus `X_diffuser`)** and build guides using either option below:

### 💛 Support the Project

> **The complete, all-in-one DIY package is on [Gumroad](https://eslamslab.gumroad.com/l/navigo-v2): all STL/3MF files plus 2 illustrated PDF guides for mechanical assembly and electronics and wiring, in one closed package.**
>
> **It was $14.99. Right now it is Pay What You Want starting at $4.99**, as a holiday celebration and a way to support future development. Every contribution funds the next version, including macOS and Revit support.

**Free STL files and build guide:** the printable files and step-by-step instructions are free on **[Instructables](https://www.instructables.com/NaviGo-PCB-Free-DIY-3D-Navigation-CAD-Mouse-Under-/)** as a Christmas gift. The project is **Featured** there. A star on GitHub helps too.

> **No 3D printer, or no time to solder?**
> We are preparing **Hardware DIY Kits** (all parts in one box) and **Pre-Assembled Plug and Play** units.
> **[Join the official hardware waitlist](https://tally.so/r/Yj48Ev)**
> **Community and v2.2 beta testing (macOS / Revit):** [join the Discord server](https://discord.gg/EVMMZKuaEr) and share a photo of your finished build.

---

## Why Makers Love NaviGo V2.1

- **100% PCB-free architecture:** no waiting weeks for custom PCBs or paying fabrication shipping. Uses a generic off-the-shelf WS2812B LED ring and a tiny `2x6` stripboard power rail.
- **Unified composite firmware (Serial + WebHID in one file):** desktop CAD add-ins and browser Web CAD run on the same `NaviGo.uf2` with zero reflashing. Smart auto-muting silences USB HID whenever a desktop add-in connects, and wakes WebHID when it closes.
- **Full Web CAD support (Onshape, Tinkercad, SketchUp Web):** navigate inside Chromium browsers via WebHID with physical mouse isolation, so your regular cursor stays free.
- **Use whatever sensor is in your drawer:** firmware auto-detects **8 accelerometers** on boot. Analog: `ADXL335` / `GY-61` type. I2C: `ADXL345`, `MPU6050`, `MPU6500`, `MPU9250`, `LIS3DH`, `MMA8452Q`, `BMI160`.
- **Advanced Tuning and onboard NaviGo Memory:** configure LED count (1 to 64), ring rotation, axis invert and swap, and zoom pad swap in the installer. Fine-tune deadzone, tilt range, smoothing, and typing bump filtering with **High Precision**, **Balanced**, or **Vibration Shield** presets, test on a **live 3D cube**, and save to the device. No code editing or resoldering.
- **Integrated-spacer PETG flexure spring:** the V1.0 spacer is merged into the spring (Part 2), giving smooth self-centering tension with no metal springs to source.
- **One-click Universal Installer:** flash firmware, auto-detect sensors, tune settings, install native plugins and the Web CAD extension, and get update alerts, all from one interface on Windows and Linux.

---

## Print Settings

- **Material:** PETG recommended for all parts, and **required for the Part 2 spring**. Other parts can temporarily use whatever filament you have.
- **Layer height:** 0.2 mm. The knob (Part 1) can go finer for higher quality.
- **Infill:** 100% for every part except Part 7 Base Bottom at 15 to 20%. You may place metal balls, nuts, or any weight inside Part 7 before the top layers close, or leave it hollow.
- **Orientation:** as shown in the [Interactive 3D Assembly Manual](https://eslameldeknawy.github.io/NaviGo-3D-Controller/), except the knob (Part 1) prints upside down resting on its top face.
- **Supports:** only Parts 3, 5, and 6 need supports.
- **Diffuser:** white or translucent printed material, or cut from thin plastic sheet using `X_diffuser`.

Printed parts: 0 Knob hat, 1 Knob, 2 Spring, 3 Fixed to base top, 4 Sensor bracket, 5 Base top, 6 Ring light holder, 7 Base Bottom, plus `X_diffuser`.

---

## Supported Software

### Desktop (8 native integrations)
| Platform | Versions | OS |
| :--- | :--- | :--- |
| Autodesk Fusion 360 | Current | Windows |
| Blender | 3.x / 4.x+ | Windows and Linux |
| FreeCAD | 0.21 / 1.0+ | Windows and Linux |
| Autodesk Inventor | 2025 to 2026+ | Windows |
| Autodesk 3ds Max | 2022 to 2027+ | Windows |
| Autodesk AutoCAD | 2025 to 2027+ | Windows |
| Autodesk Maya | 2022 to 2027+ | Windows and Linux |
| Unity Editor | 2022 / Unity 6+ | Windows and Linux |

### Browser Web CAD (Chrome, Brave, Edge via WebHID)
Onshape, Tinkercad, and SketchUp Web on Windows and Linux, with orbit, pan, and zoom and physical cursor isolation.

Next up for v2.2: native macOS support and Autodesk Revit integration.

---

## Bill of Materials

All electronic parts are inexpensive off-the-shelf modules, **around $20 total**, with zero custom PCBs:

| Component | Qty | Notes |
| :--- | :---: | :--- |
| [Waveshare RP2040-Zero](https://s.click.aliexpress.com/e/_c3Foye7n) | 1 | USB-C microcontroller |
| [Accelerometer module (MPU6050 linked)](https://s.click.aliexpress.com/e/_c4rP6EZx) | 1 | Any of the 8 auto-detected sensors |
| [TTP223 capacitive touch modules](https://s.click.aliexpress.com/e/_c4WOUYpj) | 3 | 1 top mode sensor, 2 side zoom sensors |
| [WS2812B LED ring](https://s.click.aliexpress.com/e/_c3W2TFY9) | 1 | 1 to 64 LEDs, 16 standard, ID at least 42 mm, OD at most 70 mm, runs on 3.3V |
| [Flexible ribbon wire](https://s.click.aliexpress.com/e/_c3qhGXT7) | about 1 m | 28 to 30 AWG, 15 cm leads inside the moving knob |
| [Prototype stripboard](https://s.click.aliexpress.com/e/_c3atk3mh) | 1 | Small 2x6 piece for the 3.3V and GND rails |
| M3 x 8 mm screws | 16 | Body stack, base closure, sensor holder |
| Thin double-sided tape and diffuser | | For mounting modules and the light diffuser |

Disclosure: the component links above are AliExpress affiliate links, which help support Eslam's Lab at no extra cost to you.

---

## Pinout Overview (RP2040-Zero)

> **3.3V power only.** Every module must run from the 3.3V pin. Never connect anything to 5V.

| Signal | Pin | Notes |
| :--- | :--- | :--- |
| WS2812B LED ring DI | GPIO 0 | Data IN only |
| Zoom OUT touch | GPIO 2 | Swappable in the installer |
| Zoom IN touch | GPIO 3 | Swappable in the installer |
| Top touch | GPIO 4 | Inside the knob, flexible leads |
| Accelerometer | GPIO 26 / 27 | Analog XOUT/YOUT, or I2C SDA/SCL |
| Power rail | 3.3V and GND | Via the 2x6 stripboard, never 5V |

Full wiring and assembly instructions are free in the [Interactive 3D Assembly Manual](https://eslameldeknawy.github.io/NaviGo-3D-Controller/), on [Instructables](https://www.instructables.com/NaviGo-PCB-Free-DIY-3D-Navigation-CAD-Mouse-Under-/), and in the [assembly video](https://youtu.be/Sm0FoQflIkc), with illustrated PDF guides in the [Gumroad](https://eslamslab.gumroad.com/l/navigo-v2) package.

---

## Software and Firmware Updates

Grab the latest Universal Installer and firmware from the **[Releases](../../releases)** page. A star on this repo gets you notified of new releases.

- **Firmware:** `NaviGo.uf2`, also bundled inside both installers.
- **Windows:** run `Install_NaviGo.exe`, flash, select your CAD apps, click Install / Repair.
- **Linux:** download the `.AppImage`, double-click to run. USB permissions are set up automatically.

---

## Licence

Copyright 2026 **Eslam Eldeknawy (Eslam's Lab)**. All Rights Reserved. NaviGo is not open source.

- **Software** (firmware, installers, add-ins, Web CAD extension): [PolyForm Strict License 1.0.0](https://polyformproject.org/licenses/strict/1.0.0). See the [LICENSE](LICENSE) file.
- **3D models and guides:** NaviGo Personal DIY Licence v1.0. Print, assemble, and privately modify NaviGo for yourself, and use the finished controller as a tool in your own paid CAD and 3D work. No sharing, re-uploading, or redistributing the files, and no kits, manufacturing, or sales without a separate written licence. Schools, companies, and bulk use need a separate licence. Contact: `sallosallo(at)gmail.com`.

Build, wire, and use at your own risk, and follow the 3.3V wiring instructions.
