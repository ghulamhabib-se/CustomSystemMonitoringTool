// alert("hell");
function GetServerSideData() {
  const mainDiv = document.getElementById("mainDiv");
  const eventSource = new EventSource("http://localhost:3000/home");

  // Use "=" to assign the handler, not "()"
  eventSource.onmessage = (event) => {
    const serverData = JSON.parse(event.data);
    const { userName, cpuInformation } = serverData;
    const { totalCores, architecture, cores } = cpuInformation;

    // 2. Convert the cores array into a single formatted string
    const coresText = cores
      .map(
        ({ core, model, speedMHz, times: { user, sys, idle } }) =>
          `Core ${core}: ${model} | Speed: ${speedMHz} MHz | User: ${user}ms, Sys: ${sys}ms, Idle: ${idle}ms`,
      )
      .join("\n"); // Use '<br>' instead of '\n' if rendering inside HTML tags like <div> or <p>

    // 3. Combine into your final template string
    const displayString = `
User Name : ${userName}
Total Cores : ${totalCores} (${architecture})
${coresText}
`;
    // Close with a matching backtick `
    mainDiv.innerText = `${serverData.now / (60 * 60)} \n
     system Uptime ${serverData.uptimeSeconds} Hours\n Current Install Os : ${serverData.currOs}
     Server Date Time : ${serverData.serverDt}
     \n Server Time : ${serverData.serverTime}
     \nHostName : ${serverData.hostName}
     working Dir ${serverData.homeDir}
     User Name : ${serverData.userName}\n
     displayStrin${displayString}`;
  };

  eventSource.onerror = (err) => {
    console.error("SSE connection error:", err);
  };
}

// Don't forget to call the function!
GetServerSideData();
