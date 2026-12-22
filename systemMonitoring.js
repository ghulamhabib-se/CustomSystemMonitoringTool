import * as fs from "node:fs/promises";
import os from "node:os";
import { Readline } from "node:readline/promises";
import { GetMemInGB } from "./MemoryConvert.js";

export async function GetUserName() {
  const userInfo = os.userInfo();
  return userInfo; // is object
}
export async function GetServerTimeDateAtServer() {
  let timeDate = new Date().toLocaleDateString();
  return timeDate;
}
export async function GetServerTime() {
  let now = new Date();
  return now.toLocaleTimeString();
}
// import os from "node:os";

export async function GetCpuInformation() {
  const cpus = os.cpus();

  // Destructure properties for every single core
  const cores = cpus.map(({ model, speed, times }, index) => ({
    core: index + 1,
    model: model.trim(),
    speedMHz: speed,
    times: {
      user: times.user,
      nice: times.nice,
      sys: times.sys,
      idle: times.idle,
      irq: times.irq,
    },
  }));

  return {
    totalCores: cpus.length,
    architecture: os.arch(),
    cores,
  };
}

export async function GetRamUsage() {
  const totalRam = os.totalmem();
  const freeRam = os.freemem();

  const totalInGB = GetMemInGB(totalRam);
  const totalFreeInGb = GetMemInGB(freeRam);
  const usedMem = Number((totalInGB - totalFreeInGb).toFixed(2));

  console.log("Total RAM (GB):", totalInGB);

  return {
    totalInGB,
    totalFreeInGb,
    usedMem,
  };
}
export async function GetSystemArchintecture() {
  const sysArchintect = os.arch();
  return sysArchintect;
}
export async function GetSystemUptime() {
  const uptime = os.uptime();
}
export async function GetHostName() {
  return os.hostname();
}
export async function GetHomeDir() {
  return os.homedir();
}
export async function GetNetwork() {
  const interfaces = os.networkInterfaces();

  // Flatten all interfaces and find the active external IPv4 connection
  const activeIPv4 = Object.values(interfaces)
    .flat()
    .find((details) => details.family === "IPv4" && !details.internal);

  return activeIPv4 || {};
}
export async function GetNameOfCurrentOs() {
  return os.type();
}
