
import http from "node:http";
import {
  GetUserName,
  GetServerTime,
  GetServerTimeDateAtServer,
  GetNumberOfCpus,
  GetRamUsage,
  GetSystemArchintecture,
  GetSystemUptime,
  GetHostName,
  GetHomeDir,
  GetNetwork,
  GetNameOfCurrentOs,
  GetPlatform
} from "./systemMonitoring.js";

const port = 3000;

// Gather all system information
async function getSystemInfo() {

  const [
    user,
    serverTime,
    serverDate,
    cpu,
    ram,
    architecture,
    uptime,
    hostname,
    homeDirectory,
    network,
    currentOS,
    platform
  ] = await Promise.all([
    GetUserName(),
    GetServerTime(),
    GetServerTimeDateAtServer(),
    GetNumberOfCpus(),
    GetRamUsage(),
    GetSystemArchintecture(),
    GetSystemUptime(),
    GetHostName(),
    GetHomeDir(),
    GetNetwork(),
    GetNameOfCurrentOs(),
    GetPlatform()
  ]);

  return {
    timestamp: Date.now(),

    user: {
      username: user.username,
      homedir: user.homedir
    },

    server: {
      hostname,
      homeDirectory,
      serverDate,
      serverTime,
      currentOS,
      platform,
      architecture,
      uptimeSeconds: uptime,
      uptimeHours: (uptime / 3600).toFixed(2)
    },

    cpu: {
      totalCores: cpu.length,
      model: cpu[0]?.model,
      speed: cpu[0]?.speed,
      details: cpu
    },

    memory: ram,

    network
  };
}

const server = http.createServer(async (req, res) => {

  if (req.url === "/home") {

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*"
    });

    const sendStats = async () => {
      try {
        const info = await getSystemInfo();

        res.write(`data: ${JSON.stringify(info)}\n\n`);

      } catch (error) {
        console.error(error);
      }
    };

    await sendStats();

    const job = setInterval(sendStats, 1000);

    res.on("close", () => {
      clearInterval(job);
    });

  } else if (req.url === "/about") {

    res.writeHead(200, {
      "Content-Type": "text/plain"
    });

    res.end("System Monitor SSE Server v1.0");

  } else {

    res.writeHead(404);
    res.end("404 Not Found");
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
