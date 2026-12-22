function Print(...args) {
  console.log(...args);
}

export class LogMonitor {
  printSystemLogs(arr) {
    // date time and info
    Print("===============================================");
    Print(new Date().toLocaleTimeString());
    arr.forEach((currVal) => {
      Print(currVal.type, " ", currVal.val);
    });
    Print("===============================================");
  }
}
