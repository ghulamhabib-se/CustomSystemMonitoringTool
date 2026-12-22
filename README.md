# Custom System Monitoring Tool

A lightweight, real-time system monitoring application built with **Node.js, JavaScript, HTML, and CSS**. It collects operating system information, monitors CPU and memory resources, retrieves network interface details, and streams live system statistics to a web-based dashboard using Server-Sent Events (SSE).

## Overview

Custom System Monitoring Tool provides a simple way to inspect the health and resource utilization of the machine running the Node.js server.

The application uses Node.js built-in modules to collect system-level information and displays the results through a responsive web dashboard.

Instead of continuously sending HTTP requests, the application uses Server-Sent Events (SSE) to maintain a connection between the server and the browser, allowing the backend to push updated monitoring information.

## Features

### 1. System Information
- Current operating system.
- System architecture.
- Hostname.
- Current username.
- Home directory.
- System uptime.
- Server date and time.

### 2. CPU Monitoring
- Total CPU core count.
- CPU processor model.
- CPU speed.
- Individual CPU core information.
- CPU time statistics, including user, system, and idle time.

### 3. Memory Monitoring
- Total installed RAM.
- Available RAM.
- Used RAM.
- Memory utilization percentage.
- Visual memory utilization indicator.
- High memory usage warning when used RAM exceeds 12 GB.

### 4. Network Monitoring
- Network interface information.
- IP addresses.
- MAC addresses.
- Subnet masks.

### 5. Real-Time Communication
- Server-Sent Events (SSE).
- Persistent server-to-client connection.
- Automatic dashboard updates.
- Live system statistics.

### 6. Web Dashboard
- Responsive dashboard interface.
- Black and yellow visual theme.
- Network and server information cards.
- Memory utilization indicators.
- CPU information table.
- Separate About page.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| JavaScript | Application logic |
| Node.js OS Module | System information |
| Node.js HTTP Module | HTTP server |
| Server-Sent Events | Real-time communication |
| HTML5 | Frontend structure |
| CSS3 | Dashboard styling |
| Chalk | Terminal output styling |

## Project Architecture

The application follows a simple client-server architecture.

```text
Operating System
       |
       v
Node.js OS Module
       |
       v
System Monitoring Functions
       |
       v
getSystemInfo()
       |
       v
Node.js HTTP Server
       |
       v
Server-Sent Events (SSE)
       |
       v
Frontend EventSource
       |
       v
Web Monitoring Dashboard
```

## Project Structure

```text
CustomSystemMonitoringTool/
│
├── server.js
├── systemMonitoring.js
├── MemoryConvert.js
├── SystemLogMonitor.js
│
├── index.html
├── index.js
├── style.css
│
├── about.html
├── about.css
│
├── package.json
├── package-lock.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js installed on your system.
- npm package manager.
- A modern web browser.

### 1. Clone the Repository

```bash
git clone https://github.com/ghulamhabib-se/CustomSystemMonitoringTool.git
```

### 2. Navigate to the Project

```bash
cd CustomSystemMonitoringTool
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Backend Server

```bash
npm run dev
```

The development server uses Node.js watch mode.

By default, the backend listens on:

```text
http://localhost:3000
```

### 5. Open the Frontend

Open `index.html` using a local development server or a suitable static file server.

The frontend connects to the backend SSE endpoint:

```text
http://localhost:3000/home
```

The About page is available through:

```text
about.html
```

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/home` | GET | Establishes SSE connection and streams system information |
| `/about` | GET | Returns server information as plain text |

## How Server-Sent Events Work

Server-Sent Events provide a one-way communication channel from the server to the browser.

In this project:

1. The frontend creates an `EventSource` connection.
2. The Node.js server accepts the connection.
3. The backend collects system information.
4. The information is converted into JSON.
5. The server sends the data through the SSE connection.
6. The browser receives the event and updates the dashboard.

Example:

```javascript
const eventSource = new EventSource(
    "http://localhost:3000/home"
);

eventSource.onmessage = (event) => {
    const systemData = JSON.parse(event.data);

    console.log(systemData);
};
```

## Learning Objectives

This project provides practical experience with:

- Node.js built-in modules.
- Operating system information retrieval.
- Asynchronous JavaScript.
- HTTP server development.
- Server-Sent Events.
- Real-time client-server communication.
- JSON data serialization.
- Frontend and backend integration.
- System resource monitoring.

## Future Improvements

Potential future enhancements include:

- Actual CPU utilization percentage calculation.
- Historical CPU and RAM usage charts.
- Disk usage monitoring.
- Process monitoring.
- Configurable memory warning thresholds.
- Server authentication and access control.
- Multiple server monitoring.
- Exporting system statistics.
- Improved logging and error handling.

## Security Considerations

System monitoring information can contain sensitive server details.

Do not expose this application publicly without implementing appropriate authentication, authorization, network restrictions, and protection of sensitive system information.

## Author

**Ghulam Habib**

Software Engineering Student | Backend Development | Node.js

## GitHub Repository

[Custom System Monitoring Tool](https://github.com/ghulamhabib-se/CustomSystemMonitoringTool)

---

*Built as a practical learning project to explore Node.js system programming, server monitoring, and real-time web communication.*
