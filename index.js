
function GetServerSideData() {

    const eventSource = new EventSource("http://localhost:3000/home");

    const getElement = (id) => document.getElementById(id);

    // Safely format numeric values
    function FormatNumber(value) {
        const number = Number(value);

        return Number.isFinite(number)
            ? number.toFixed(2)
            : "0.00";
    }

    // Safely display text
    function SetText(id, value) {
        getElement(id).textContent = value ?? "N/A";
    }

    // CPU table
    function RenderCpuTable(cores) {

        const tableBody = getElement("cpuTableBody");

        tableBody.replaceChildren();

        if (!Array.isArray(cores) || cores.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = "CPU information unavailable";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }

        cores.forEach((cpu, index) => {

            const row = document.createElement("tr");

            const times = cpu.times ?? {};

            const values = [
                cpu.core ?? index + 1,
                cpu.model ?? "Unknown",
                `${cpu.speedMHz ?? 0} MHz`,
                `${times.user ?? 0} ms`,
                `${times.sys ?? 0} ms`,
                `${times.idle ?? 0} ms`
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);
            });

            tableBody.appendChild(row);
        });
    }

    eventSource.onmessage = (event) => {

        const serverData = JSON.parse(event.data);

        console.log("Live Server Data:", serverData);

        // 1. Network Information

        SetText("ipAddress", serverData.ipAddress);
        SetText("macAddress", serverData.macAddress);
        SetText("subNetMask", serverData.subNetMask);

        // 2. Server Information

        SetText("hostName", serverData.hostName);
        SetText("userName", serverData.userName);
        SetText("currOs", serverData.currOs);
        SetText("homeDir", serverData.homeDir);

        // 3. Server Time

        SetText("serverTime", serverData.serverTime);
        SetText("serverDate", serverData.serverDt);

        // 4. Server Uptime

        const uptime = Number(serverData.uptimeSeconds);

        SetText(
            "uptime",
            Number.isFinite(uptime)
                ? `${(uptime / 3600).toFixed(2)} Hours`
                : "N/A"
        );

        // 5. RAM Information

        const totalRam = Number(serverData.totalRam ?? 0);
        const freeRam = Number(serverData.freeRam ?? 0);
        const usedRam = Number(serverData.usedRam ?? 0);

        const ramPercentage = totalRam > 0
            ? (usedRam / totalRam) * 100
            : 0;

        SetText("totalRam", `${FormatNumber(totalRam)} GB`);
        SetText("freeRam", `${FormatNumber(freeRam)} GB`);
        SetText("usedRam", `${FormatNumber(usedRam)} GB`);

        SetText(
            "ramPercentage",
            `${FormatNumber(ramPercentage)}%`
        );

        // Update RAM progress bar

        const ramProgress = getElement("ramProgress");

        ramProgress.style.width =
            `${Math.min(100, Math.max(0, ramPercentage))}%`;

        // RAM warning condition

        const usedRamCard = getElement("usedRamCard");
        const memoryPanel = getElement("memoryPanel");
        const ramStatus = getElement("ramStatus");
        const memoryMessage = getElement("memoryMessage");

        if (usedRam > 12) {

            usedRamCard.classList.add("memory-warning");
            memoryPanel.classList.add("memory-warning");

            ramStatus.textContent = "HIGH MEMORY USAGE!";
            memoryMessage.textContent =
                "Warning: Server RAM consumption has exceeded 12 GB.";

        } else {

            usedRamCard.classList.remove("memory-warning");
            memoryPanel.classList.remove("memory-warning");

            ramStatus.textContent = "Memory usage normal";
            memoryMessage.textContent =
                "Server memory consumption is within the configured threshold.";
        }

        // 6. CPU Information (at the end)

        const cpuInformation = serverData.cpuInformation ?? {};

        SetText(
            "totalCores",
            cpuInformation.totalCores ?? 0
        );

        SetText(
            "cpuArchitecture",
            cpuInformation.architecture ?? "N/A"
        );

        RenderCpuTable(cpuInformation.cores);
    };

    eventSource.onerror = (error) => {
        console.error("SSE connection error:", error);
    };
}

GetServerSideData();
