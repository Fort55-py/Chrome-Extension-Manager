
const inspectButton = document.getElementById("inspectButton");

const extensionName = document.getElementById("extensionName");
const extensionId = document.getElementById("extensionId");
const extensionStatus = document.getElementById("extensionStatus");
const mayDisable = document.getElementById("mayDisable");
const mayEnable = document.getElementById("mayEnable");
const message = document.getElementById("message");

// Convert true/false values into readable text.
function formatPermission(value) {
  return value ? "Yes" : "No";
}

// Ask the background script to inspect the extension.
function inspectExtension() {
  inspectButton.disabled = true;
  inspectButton.textContent = "Inspecting...";
  message.textContent = "Checking extension information...";

  chrome.runtime.sendMessage(
    { action: "inspect" },
    (response) => {
      inspectButton.disabled = false;
      inspectButton.textContent = "Inspect Extension";

      if (chrome.runtime.lastError) {
        message.textContent =
          "Error: " + chrome.runtime.lastError.message;
        return;
      }

      if (!response || !response.success) {
        message.textContent =
          "Inspection failed: " +
          (response?.error || "Unknown error");
        return;
      }

      // Display the extension information.
      extensionName.textContent = response.name;
      extensionId.textContent = response.id;
      extensionStatus.textContent =
        response.enabled ? "Enabled" : "Disabled";

      mayDisable.textContent =
        formatPermission(response.mayDisable);

      mayEnable.textContent =
        formatPermission(response.mayEnable);

      message.textContent =
        "Inspection completed successfully.";
    }
  );
}

// Run inspection when the button is clicked.
inspectButton.addEventListener("click", inspectExtension);

