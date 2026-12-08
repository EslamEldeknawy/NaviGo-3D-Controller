# NaviGo V2.1 — DIY 6-DOF 3D Navigation Controller

**Print. Build. Navigate — For Under $20.**  
Stop navigating 3D with one hand. **NaviGo V2.1** is a **100% PCB-free** DIY 6-DOF 3D navigation controller powered by the **Waveshare RP2040-Zero**, delivering smooth native viewport control across **8 major desktop CAD, 3D, and game-engine platforms** plus **browser-based Web CAD** on **Windows & Linux**—at a fraction of the $150–$400 price of commercial 3D mice.

![Platform](https://img.shields.io/badge/OS-Windows%20%7C%20Linux-0284C7?style=for-the-badge)
![Microcontroller](https://img.shields.io/badge/MCU-RP2040--Zero-141820?style=for-the-badge)
![Apps](https://img.shields.io/badge/Supported%20Apps-8%20Desktop%20%2B%20Web%20CAD-16A34A?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Hardware-PCB--Free-D97706?style=for-the-badge)

---

## 🎥 Watch NaviGo in Action

[![NaviGo Demo Across CAD, 3D & Engine Apps](https://img.youtube.com/vi/HrUuJDkjKqE/maxresdefault.jpg)](https://youtu.be/HrUuJDkjKqE)

▶️ **[Watch Full Demo on YouTube](https://youtu.be/HrUuJDkjKqE)** — Native viewport navigation across 3ds Max, Blender, FreeCAD, Inventor, Maya, Unity, Fusion 360, and AutoCAD, plus a top-down view of the reactive WS2812B LED force arc.

---

## 🚀 Get the Complete DIY Build Package

The unified composite firmware (`NaviGo.uf2`), Universal Installers (Windows & Linux AppImage), Web CAD browser extension, and pinout reference are freely hosted right here to keep updates effortless.  
To build your own unit, grab the complete **NaviGo V2.1 Digital Maker Pack** — including all **precision 3D-printable STL/3MF files (Parts 0–8 + `X_diffuser.stl`)** and **2 full step-by-step illustrated PDF guides** (Mechanical Assembly + Electronics & Wiring):

👉 **[Download NaviGo V2.1 Complete DIY Package on Gumroad](https://eslamslab.gumroad.com/l/navigo-v2/FIRST50)**  
🔥 **Launch Offer:** Code **`FIRST50`** is auto-applied at checkout for an exclusive early-bird discount *(limited to the first 50 makers!)*.

> **Don't have a 3D printer or don't want to solder?**  
> We are preparing **Hardware DIY Kits** (all parts in one box) and **Pre-Assembled Plug & Play** units.  
> ⏳ **[Join the Official Hardware Waitlist Here](https://tally.so/r/Yj48Ev)**  
> 💬 **Community & v2.2 Beta Testing (macOS / Revit):** [Join our Discord Server](https://discord.gg/EVMMZKuaEr) — share a photo of your finished build!

---

## 💡 Why Makers Love NaviGo V2.1 (Zero-Frustration Build)

- **100% PCB-Free Architecture:** No waiting weeks for custom PCBs or paying fabrication shipping fees. Uses a generic off-the-shelf WS2812B LED ring and a tiny `2×6` stripboard power rail.
- **Unified Composite Firmware (`Serial + WebHID` in One File):** Desktop CAD add-ins and browser-based Web CAD run on the exact same `NaviGo.uf2` firmware with zero reflashing or mode switching. Smart auto-muting silences USB HID whenever a desktop Serial add-on connects (fixing dual-input Pan + Zoom conflicts in Blender) and wakes WebHID right back up when closed.
- **Full Web CAD Support (Onshape, Tinkercad & SketchUp Web):** Navigate natively inside Chromium-based browsers (Chrome, Brave, Edge) via WebHID with smart physical mouse isolation—your regular cursor stays free without hijacking the camera.
- **Use Whatever Sensor Is in Your Drawer:** Firmware automatically detects **8+ accelerometers** on boot:
  - **Analog:** `ADXL335` / `GY-61` (or any 3.3V analog accelerometer such as `MMA7361`).
  - **I2C Digital (7 models):** `ADXL345`, `MPU6050`, `MPU6500`, `MPU9250`, `LIS3DH`, `MMA8452Q`, `BMI160`.
- **Wired Something Backwards? Fix It in Software:** Onboard EEPROM hardware tuning lets you configure LED count (`4–64 LEDs`), ring rotation, `Invert X/Y`, `Swap X/Y`, and `Swap Zoom` directly inside the installer — **no code editing or resoldering required**.
- **Integrated-Spacer PETG Flexure Spring:** The standalone spacer from V1.0 is merged directly into the high-tension spring (`Part 2`), giving smooth self-centering tension with zero metal springs to source.
- **One-Click Universal Installer (Windows & Double-Click Linux AppImage):** Flash firmware (`NaviGo.uf2`), auto-detect sensors, tune EEPROM settings, install native plugins/Web CAD extensions, and receive automatic background GitHub update alerts from a single interface.

---

## 🖥️ Supported Software (Desktop + Web CAD)

### Desktop Suites (8 Native Integrations)
| Platform | Supported Versions | OS Support |
| :--- | :--- | :--- |
| **Autodesk Fusion 360** | Current / Latest | Windows |
| **Blender** | 3.x / 4.x+ | Windows & Linux |
| **FreeCAD** | 0.21 / 1.0+ (incl. AppImage) | Windows & Linux |
| **Autodesk Inventor** | 2025–2026+ | Windows |
| **Autodesk 3ds Max** | 2022–2027+ | Windows |
| **Autodesk AutoCAD** | 2025–2027+ | Windows |
| **Autodesk Maya** | 2022–2027+ | Windows & Linux |
| **Unity Editor** | 2022 / Unity 6+ | Windows & Linux |

### Browser Web CAD (NEW in v2.1 — Chrome, Brave & Edge via WebHID)
| Platform | OS Support | Notes |
| :--- | :--- | :--- |
| **Onshape** | Windows & Linux | Native 6-DOF orbit/pan/zoom with physical cursor isolation |
| **Tinkercad** | Windows & Linux | Native 6-DOF viewport control |
| **SketchUp Web** | Windows & Linux | Native 6-DOF viewport control |

*(Next up for **v2.2.0**: Native **macOS** support and **Autodesk Revit** integration!)*

---

## 🛠️ Bill of Materials (BOM)

All electronic parts are inexpensive, off-the-shelf modules (~$10–$15 total) with **zero custom PCBs** required:

| Component | Qty | Specification & Notes |
| :--- | :---: | :--- |
| **[Waveshare RP2040-Zero](https://s.click.aliexpress.com/e/_c3Foye7n)** | 1× | USB-C microcontroller (flashed with unified `NaviGo.uf2` v2.1) |
| **[Accelerometer Module (MPU6050)](https://s.click.aliexpress.com/e/_c4rP6EZx)** | 1× | **I2C:** `MPU6050` (linked) or `ADXL345`, `MPU6500`, `MPU9250`, `LIS3DH`, `MMA8452Q`, `BMI160` **OR Analog:** `ADXL335` (`GY-61`) |
| **[Capacitive Touch Modules (TTP223)](https://s.click.aliexpress.com/e/_c4WOUYpj)** | 3× | Compact `TTP223` / `TTP233` red modules (1× Top Mode Toggle + 2× Side Zoom In/Out) |
| **[WS2812B LED Ring](https://s.click.aliexpress.com/e/_c3W2TFY9)** | 1× | `4–64 LEDs` (`16-LED` ring standard); `ID ≥ 42 mm`, `OD ≤ 70 mm` — runs directly on `3.3V` |
| **[4-Wire RGB Ribbon Wire Strip](https://s.click.aliexpress.com/e/_c3qhGXT7)** | ~1 m | Flexible peeled `4-wire` RGB ribbon or `28–30 AWG` silicone wire (`15 cm` leads inside moving knob) |
| **[Prototype Stripboard](https://s.click.aliexpress.com/e/_c3atk3mh)** | 1× | Small `2 × 6` hole piece (veroboard) for the `3.3V` and `GND` power distribution rails |
| **M3 × 8 mm Screws** | 16× | `8×` for body stack & base closure + `8×` to fasten the accelerometer holder through the spring (`Part 2`) into the knob |
| **Thin Double-Sided Tape & Diffuser** | — | Non-foam thin tape for mounting modules + translucent plastic sheet cut with `X_diffuser.stl` (hot glue optional) |

*(Disclosure: Component links above are AliExpress affiliate links, which help support Eslam's Lab at no extra cost to you.)*

> **Already have these parts on your bench?**  
> 👉 **[Grab the STL/3MF Print Files & Illustrated Guides on Gumroad (Code: `FIRST50`)](https://eslamslab.gumroad.com/l/navigo-v2/FIRST50)**

---

## ⚡ Quick Hardware & Pinout Overview (RP2040-Zero)

> **⚠️ 3.3V POWER ONLY:** Every module (Accelerometer, 3× Touch Sensors, and the WS2812B LED Ring) MUST be powered from the **3.3V (`3V3`)** pin. Do **NOT** connect anything to the `5V` pin.

| Component / Signal | RP2040-Zero Pin | Notes |
| :--- | :--- | :--- |
| **WS2812B LED Ring (`DI`)** | `GPIO 0` | Connect to **Data IN (`DI`)** only; ignore `DO` (`4–64 LEDs`, 16-LED standard) |
| **Zoom OUT Touch (`TTP223`)** | `GPIO 2` | Swappable with Zoom IN via Installer |
| **Zoom IN Touch (`TTP223`)** | `GPIO 3` | Swappable with Zoom OUT via Installer |
| **Main Top Touch (`TTP223`)** | `GPIO 4` | Mounted inside knob (`15 cm` flexible leads) |
| **Analog Accel (`XOUT / YOUT`)** | `GPIO 26 / GPIO 27` | Axis order swappable in EEPROM / CAD panel |
| **I2C Accel (`SDA / SCL`)** | `GPIO 26 / GPIO 27` | `SDA → GPIO 26`, `SCL → GPIO 27` (**Do NOT swap!**) |
| **Power Rail (All 5 Modules)** | `3.3V & GND` | Distribute via a `2×6` stripboard rail — **never use 5V** |

*(Full step-by-step wiring diagrams and exploded 3D assembly views are included in the 2 PDF guides on Gumroad.)*

---

## 📦 Software & Firmware Updates

Already built your NaviGo? Grab the latest Universal Installer and Firmware from the **[Releases](../../releases)** page *(and drop a ⭐ Star on this repo to get notified when new updates release!)*:

📖 Full step-by-step setup & axis tuning guide: [FLASHING_AND_SETUP_GUIDE.md](FLASHING_AND_SETUP_GUIDE.md)
- **Windows:** Run `Install_NaviGo.exe` → flash the bundled `NaviGo.uf2` firmware → select your CAD apps (including Web CAD) → click **Install / Repair**.
- **Linux (Ubuntu / Arch / Fedora):** Download `NaviGo_Linux_V2.1.0-x86_64.AppImage` (double-click to run; automatic `udev`/`hidraw` setup included) or extract `NaviGo_Linux_V2.1.0.tar.gz` to flash firmware and deploy plugins for Blender, FreeCAD, Maya, Unity, and Web CAD.

---

## 📜 License & Commercial Restrictions

Copyright © 2026 **Eslam Eldeknawy (Eslam's Lab)**. All Rights Reserved.

- **Software, Firmware & Plugins ([PolyForm Strict License 1.0.0](https://polyformproject.org/licenses/strict/1.0.0)):** The firmware binaries (`.uf2`), Universal Installers, native CAD/3D plugins, Web CAD extension, and repository documentation are provided free of charge for **personal, educational, and non-commercial use**. Redistribution, modification, or commercial distribution of the software is not permitted without prior written authorization. See the [LICENSE](LICENSE) file for full terms.
- **3D Models (`STL`/`3MF`) & Illustrated Guides (NaviGo Personal DIY Licence v1.0 — Personal & Professional Tool Use):** The 3D-printable STL files (available free on [Instructables](https://www.instructables.com/NaviGo-PCB-Free-DIY-3D-Navigation-CAD-Mouse-Under-/)) and the complete STL/3MF + Illustrated PDF Guide bundle (available on [Gumroad](https://eslamslab.gumroad.com/l/navigo-v2) as Pay-What-You-Want) are licensed under the **NaviGo Personal DIY Licence v1.0**. You are free to print, assemble, modify privately for your own use, and use NaviGo as an input tool for your **personal or company/professional CAD work**. Sharing, uploading, redistributing, or reselling the digital files is strictly prohibited.
- **No Commercial Manufacturing:** Manufacturing, 3D-printing, or selling physical units or DIY kits based on these designs without explicit written permission from the author is strictly prohibited. For commercial or educational licensing inquiries, contact `sallosallo(at)gmail.com`.
