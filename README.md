<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Gdankz/Gdankz/main/assets/star-chart-dark.svg">
  <img src="https://raw.githubusercontent.com/Gdankz/Gdankz/main/assets/star-chart-light.svg" width="100%" alt="Gabriel Bayu, backend and IoT developer, next to a circular star chart of the past year of GitHub contributions">
</picture>

<p align="center"><sub>One dot per day, clockwise from the top. Bigger dots are busier days, and the line joins the busiest day of each month.</sub></p>

I build backends in Go and Laravel, and I like software that touches hardware: Arduino, Raspberry Pi, and machines that move. I am based in Klaten, Central Java, and open to new work and collaborations.

<p>
  <a href="https://gdankz.github.io/Portfolio/"><kbd> <br>&nbsp; Portfolio &nbsp;<br>&nbsp;</kbd></a>
  <a href="https://drive.google.com/file/d/1v1khSAosJNf7UScnJxxHU7R623u9CeBf/view?usp=sharing"><kbd> <br>&nbsp; CV &nbsp;<br>&nbsp;</kbd></a>
  <a href="https://www.linkedin.com/in/gabriel-bayu/"><kbd> <br>&nbsp; LinkedIn &nbsp;<br>&nbsp;</kbd></a>
  <a href="mailto:gabrielbayu03@gmail.com"><kbd> <br>&nbsp; Email &nbsp;<br>&nbsp;</kbd></a>
</p>

<!-- activity:start -->
> [!NOTE]
> **2,844 contributions** in the past year, on 177 active days. 2,733 of them are in private repositories, so the projects below show only part of my work.
<!-- activity:end -->

## Skills, and where I used them

**Backend**<br>
![Go](https://img.shields.io/badge/Go-262f56?logo=go&logoColor=a99bff) ![Gin](https://img.shields.io/badge/Gin-262f56?logo=gin&logoColor=a99bff) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-262f56?logo=postgresql&logoColor=a99bff) ![Laravel](https://img.shields.io/badge/Laravel-262f56?logo=laravel&logoColor=a99bff) ![Firebase](https://img.shields.io/badge/Firebase-262f56?logo=firebase&logoColor=a99bff)<br>
Used in [Cash-Accounting](https://github.com/Gdankz/Cash-Accounting), [SIPAIR](https://github.com/Gdankz/PKMLaravel) and [Ami-Catering](https://github.com/Gdankz/Ami-Catering)

**Hardware and IoT**<br>
![Arduino](https://img.shields.io/badge/Arduino-262f56?logo=arduino&logoColor=a99bff) ![C++](https://img.shields.io/badge/C++-262f56?logo=cplusplus&logoColor=a99bff)<br>
Used in [CNC-Gui](https://github.com/Gdankz/CNC-Gui), [Motorcycle-Counter](https://github.com/Gdankz/Motorcycle-Counter) and [AutomaticHandSanitizer](https://github.com/Gdankz/AutomaticHandSanitizer)

**Machine learning**<br>
![Python](https://img.shields.io/badge/Python-262f56?logo=python&logoColor=a99bff) ![Keras](https://img.shields.io/badge/Keras-262f56?logo=keras&logoColor=a99bff) ![scikit-learn](https://img.shields.io/badge/scikit--learn-262f56?logo=scikitlearn&logoColor=a99bff)<br>
Used in [Australian-Weather-ANN](https://github.com/Gdankz/Australian-Weather-ANN) and [JST](https://github.com/Gdankz/JST)

**Interfaces**<br>
![TypeScript](https://img.shields.io/badge/TypeScript-262f56?logo=typescript&logoColor=a99bff) ![React](https://img.shields.io/badge/React-262f56?logo=react&logoColor=a99bff) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-262f56?logo=tailwindcss&logoColor=a99bff) ![GNOME Shell](https://img.shields.io/badge/GNOME_Shell-262f56?logo=gnome&logoColor=a99bff) ![PyQt6](https://img.shields.io/badge/PyQt6-262f56?logo=qt&logoColor=a99bff)<br>
Used in [Portfolio](https://github.com/Gdankz/Portfolio), [Islet](https://github.com/Gdankz/Islet) and [CNC-Gui](https://github.com/Gdankz/CNC-Gui)

## Projects

### [Islet](https://github.com/Gdankz/Islet)

<a href="https://github.com/Gdankz/Islet"><img src="https://raw.githubusercontent.com/Gdankz/Gdankz/main/assets/islet.jpg" width="100%" alt="Islet expanded at the top of a GNOME desktop, showing the clock, battery, Wi-Fi, Bluetooth, Caffeine, Sound and Record toggles, and a volume slider"></a>

A notch-style island for GNOME Shell 50 on Wayland. It shows the clock and status icons at rest, opens into quick controls on hover, and briefly shows notifications or the song that just started. Written in JavaScript, available in English and Indonesian.

### [CNC-Gui](https://github.com/Gdankz/CNC-Gui)

Monitoring and safety software for a 3-axis CNC that mills PCBs. It streams G-code to the machine and plots the tool path as it cuts. If the PCB bracket comes loose, the casing opens, or someone presses STOP, it halts the spindle and the motors.

```mermaid
flowchart TB
  file[G-code file] --> gui[PyQt6 operator panel]
  gui --> report[Excel report]
  gui <-->|USB serial| grbl[GRBL controller: X, Y, Z axes]
  gui <-->|USB serial| hub[Arduino: encoders, START, STOP]
  hub <-->|serial| io[Arduino: limit switches, spindle]
```

### More public work

- [**Cash-Accounting**](https://github.com/Gdankz/Cash-Accounting) tracks a household budget, with a Go and PostgreSQL API behind a React frontend.
- [**SIPAIR**](https://github.com/Gdankz/PKMLaravel) shows a patient's water intake and urine output live from Firebase. Built with Laravel for the PKM-KC student program.
- [**Australian-Weather-ANN**](https://github.com/Gdankz/Australian-Weather-ANN) predicts whether it will rain tomorrow, with 85% accuracy on 51,959 held-out rows.

<details>
<summary>Smaller builds and coursework</summary>

- [Motorcycle-Counter](https://github.com/Gdankz/Motorcycle-Counter): two ultrasonic sensors count passing motorcycles and light an LED for parking capacity. C++ on Arduino.
- [AutomaticHandSanitizer](https://github.com/Gdankz/AutomaticHandSanitizer): touchless dispenser with an infrared sensor and a servo. C++ on Arduino.
- [BranchAndBound-Maze](https://github.com/Gdankz/BranchAndBound-Maze): shortest path through a 10x10 maze with a priority queue. Java.
- [Ant-Colony-Optimization](https://github.com/Gdankz/Ant-Colony-Optimization): route finding between cities with pheromone trails. C++.
- [GUI-Topsis](https://github.com/Gdankz/GUI-Topsis): desktop app that ranks products by weighted criteria. Python and Tkinter.
- [SinauGolang](https://github.com/Gdankz/SinauGolang): Go practice, including a small bank system with tests.

</details>
