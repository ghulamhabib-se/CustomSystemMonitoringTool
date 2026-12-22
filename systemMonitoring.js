import * as fs from "node:fs/promises";
import os from "node:os";
import { Readline } from "node:readline/promises";
import {GetMemInGB } from "./MemoryConvert.js";

export async function GetUserName() {
  const userInfo = os.userInfo();
  return userInfo; // is object
}
export async function GetServerTimeDateAtServer()
{
    let timeDate=new Date().toLocaleDateString();
    return timeDate;
}   
export async function GetServerTime()
{
    let now=new Date();
    return now.toLocaleTimeString();
}
export async function GetNumberOfCpus() {
  const numOfCpus = os.cpus;
  return numOfCpus; // object;
}
export async function GetRamUsage() {
  const totalRam = os.totalmem();
  const freeRam = os.freemem();
  const totalInGB = GetMemInGB(totalRam);
  const totalFreeInGb = GetMemInGB(freeRam);
  return totalInGB - totalFreeInGb;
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
  const netWorkInfo = os.networkInterfaces();
}
export async function GetNameOfCurrentOs() {
  return os.type();
}
