
const TEST_EXTENSION_ID = "haldlgldplgnggkjaafhelgiaglafanh";

// Find one extension by its ID.
function getExtension(extensionId) {
  return new Promise((resolve, reject) => {
    chrome.management.get(extensionId, (extension) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError.message);
        return;
      }

      resolve(extension);
    });
  });
}

// Get information about our test extension.
async function inspectExtension(extensionId) {
  try {
    const extension = await getExtension(extensionId);

    return {
      success: true,
      id: extension.id,
      name: extension.name,
      enabled: extension.enabled,
      mayDisable: extension.mayDisable,
      mayEnable: extension.mayEnable,
      type: extension.type
    };
  } catch (error) {
    return {
      success: false,
      error: String(error)
    };
  }
}

// Receive requests from the popup.
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "inspect") {
    inspectExtension(TEST_EXTENSION_ID).then(sendResponse);
    return true;
  }
});

