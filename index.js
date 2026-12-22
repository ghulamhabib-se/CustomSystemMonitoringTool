
function GetServerSideData() {

  const mainDiv = document.getElementById("mainDiv");

  const eventSource = new EventSource(
    "http://localhost:3000/home"
  );

  eventSource.onmessage = (event) => {

    const data = JSON.parse(event.data);

    mainDiv.innerText = `

========== SYSTEM INFORMATION ==========

USERNAME: ${data.user.username}
HOSTNAME: ${data.server.hostname}
HOME DIRECTORY: ${data.server.homeDirectory}

========== OPERATING SYSTEM ==========

OS: ${data.server.currentOS}
PLATFORM: ${data.server.platform}
ARCHITECTURE: ${data.server.architecture}

========== SERVER TIME ==========

DATE: ${data.server.serverDate}
TIME: ${data.server.serverTime}

========== SYSTEM UPTIME ==========

UPTIME: ${data.server.uptimeHours} Hours

========== CPU INFORMATION ==========

TOTAL CPU CORES: ${data.cpu.totalCores}
CPU MODEL: ${data.cpu.model}
CPU SPEED: ${data.cpu.speed} MHz

========== RAM INFORMATION ==========

TOTAL RAM: ${data.memory.totalRam.toFixed(2)} GB
FREE RAM: ${data.memory.freeRam.toFixed(2)} GB
USED RAM: ${data.memory.usedRam.toFixed(2)} GB
RAM USAGE: ${data.memory.usedPercentage.toFixed(2)} %

========== NETWORK INFORMATION ==========

${JSON.stringify(data.network, null, 2)}

========================================

`;

  };

  eventSource.onerror = (error) => {
    console.error("SSE Connection Error:", error);
  };
}

GetServerSideData();
