alert("hell");
function GetServerSideData() {
  const mainDiv = document.getElementById("mainDiv");
  const eventSource = new EventSource("http://localhost:3000/home");

  // Use "=" to assign the handler, not "()"
  eventSource.onmessage = (event) => {
    const serverData = JSON.parse(event.data);
    // Close with a matching backtick `
    mainDiv.innerText = `${serverData.now/(60*60)} \n
     system Uptime ${serverData.uptimeSeconds} Hours\n Current Install Os : ${serverData.currOs}
     Server Date Time : ${serverData.serverDt}
     \n Server Time : ${serverData.serverTime}`;
  };

  eventSource.onerror = (err) => {
    console.error("SSE connection error:", err);
  };
}

// Don't forget to call the function!
GetServerSideData();
