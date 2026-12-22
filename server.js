import http from "node:http";
import os from "node:os";
import { LogMonitor } from "./SystemLogMonitor.js";
import {
  GetNameOfCurrentOs,
  GetServerTime,
  GetServerTimeDateAtServer,
  GetHostName,
  GetHomeDir,
  GetUserName,
  GetCpuInformation,
  GetRamUsage,
  GetNetwork,
} from "./systemMonitoring.js";

const myLogger = new LogMonitor();
const port = 3000;

// Helper to gather live system stats
async function getSystemInfo() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();
  const installedOs = await GetNameOfCurrentOs();
  const serverDt = await GetServerTimeDateAtServer();
  //   console.log('Installed OS:', installedOs);
  const sTime = await GetServerTime();
  const hName = await GetHostName();
  const hDir = await GetHomeDir();
  const uName = (await GetUserName()).username;
  const cpuInfo = await GetCpuInformation();
  const { totalInGB, totalFreeInGb, usedMem } = await GetRamUsage();
  const { address, netmask, mac } = await GetNetwork();
  console.log({ address, netmask, mac });

  return {
    now: Date.now(),
    platform: os.platform(),
    uptimeSeconds: Math.floor(os.uptime() / (60 * 60)),
    freeMemMB: Math.round(freeMem / 1024 / 1024),
    totalMemMB: Math.round(totalMem / 1024 / 1024),
    usedMemPercent: (((totalMem - freeMem) / totalMem) * 100).toFixed(1),
    loadAvg: os.loadavg()[0].toFixed(2), // 1-minute load average
    currOs: installedOs,
    serverDt: serverDt,
    serverTime: sTime,
    hostName: hName,
    homeDir: hDir,
    userName: uName,
    cpuInformation: cpuInfo,
    totalRam: totalInGB,
    freeRam: totalFreeInGb,
    usedRam: usedMem,
    // net work
    ipAddress: address,
    macAddress: mac,
    subNetMask: netmask,
  };
}

const server = http.createServer(async (req, res) => {
  if (req.url === "/home") {
    // console.log("log");
    // 1. Send SSE headers (required for live streaming)
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });

    // Helper to safely send data
    const sendStats = async () => {
      try {
        const info = await getSystemInfo();
        res.write(`data: ${JSON.stringify(info)}\n\n`);
      } catch (err) {
        console.error("Error fetching system info:", err);
      }
    };

    // 2. Send an initial payload immediately
    await sendStats();

    // 3. Push updates every second
    const job = setInterval(sendStats, 1000);

    // 4. Clean up the interval when the client disconnects
    res.on("close", () => {
      clearInterval(job);
      res.end();
    });
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("System Monitor SSE Server v1.0\n");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found. Try /home or /about\n");
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
