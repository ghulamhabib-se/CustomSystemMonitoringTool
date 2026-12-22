
import os from "node:os";
import { GetMemInGB } from "./MemoryConvert.js";

export async function GetUserName() {
  return os.userInfo();
}

export async function GetServerTimeDateAtServer() {
  return new Date().toLocaleDateString();
}

export async function GetServerTime() {
  return new Date().toLocaleTimeString();
}

export async function GetNumberOfCpus() {
  return os.cpus();
}

export async function GetRamUsage() {
  const totalRam = GetMemInGB(os.totalmem());
  const freeRam = GetMemInGB(os.freemem());

  return {
    totalRam,
    freeRam,
    usedRam: totalRam - freeRam,
    usedPercentage: ((totalRam - freeRam) / totalRam) * 100
  };
}

export async function GetSystemArchintecture() {
  return os.arch();
}

export async function GetSystemUptime() {
  return os.uptime();
}

export async function GetHostName() {
  return os.hostname();
}

export async function GetHomeDir() {
  return os.homedir();
}

export async function GetNetwork() {
  return os.networkInterfaces();
}

export async function GetNameOfCurrentOs() {
  return os.type();
}

export async function GetPlatform() {
  return os.platform();
}
