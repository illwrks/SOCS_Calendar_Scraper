// A generic prompt template to prepend to the copied HTML.
// You can modify this prompt to instruct the AI on what to do with the HTML content.
const promptTemplate = `Please convert the below HTML into a format needed for a Calendar ICS file. Follow this example structure:

BEGIN:VCALENDAR

VERSION:2.0
PRODID:-//Gemini//HTML to ICS Converter v1.0//EN
CALSCALE:GREGORIAN
X-WR-CALNAME:Academic Schedule 
X-WR-TIMEZONE:Europe/London

BEGIN:VEVENT
UID:20251103T083000Z-Mon-Tutor
DTSTAMP:20251101T110815Z
DTSTART:20251103T083000
DTEND:20251103T083500
SUMMARY:Tutor (AM Register)
LOCATION:LS05 - Main
DESCRIPTION:Academic Timetable
END:VEVENT

END:VCALENDAR

This is my source data:`;

// Configure the target URL and XPath here.
// You must replace these with the URL of the specific webpage and the XPath of the element you want to copy.
const targetUrl = 'https://www.socscms.com/SOCS/parent/week.asp';
const targetXpath = '/html/body/div[1]/div[2]/div[4]';


// This function will be executed within the context of the webpage.
function copyHtmlToClipboard(xpath, prompt) {
  try {
    // Evaluate the XPath to find the element.
    const result = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null);
    const element = result.singleNodeValue;

    if (element) {
      // Prepend the prompt to the HTML content before copying.
      const contentToCopy = `${prompt}\n\n${element.innerHTML}`;

      // Create a temporary textarea to hold the combined content.
      const textarea = document.createElement('textarea');
      textarea.value = contentToCopy;
      document.body.appendChild(textarea);
      textarea.select();

      // Use the deprecated but reliable execCommand for clipboard access in many environments.
      document.execCommand('copy');
      document.body.removeChild(textarea);

      // Create a small, temporary message to show success.
      const messageDiv = document.createElement('div');
      messageDiv.textContent = 'Prompt and HTML copied to clipboard!';
      messageDiv.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-family: sans-serif;
        font-size: 14px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: opacity 0.3s ease-in-out;
      `;
      document.body.appendChild(messageDiv);

      // Fade out and remove the message after 3 seconds.
      setTimeout(() => {
        messageDiv.style.opacity = '0';
        setTimeout(() => messageDiv.remove(), 300);
      }, 3000);
    } else {
      // Display an error message if the element is not found.
      const errorMessage = document.createElement('div');
      errorMessage.textContent = `Error: Element with XPath "${xpath}" not found.`;
      errorMessage.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #f44336;
        color: white;
        padding: 10px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-family: sans-serif;
        font-size: 14px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: opacity 0.3s ease-in-out;
      `;
      document.body.appendChild(errorMessage);
      setTimeout(() => {
        errorMessage.style.opacity = '0';
        setTimeout(() => errorMessage.remove(), 300);
      }, 3000);
    }
  } catch (error) {
    console.error('An error occurred while copying HTML:', error);
  }
}

// Listen for a click on the extension's icon.
chrome.action.onClicked.addListener(async (tab) => {
  // Check if the current tab's URL matches our target.
  if (tab.url.startsWith(targetUrl)) {
    // If it matches, inject the script to perform the copy action.
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: copyHtmlToClipboard,
      args: [targetXpath, promptTemplate]
    });
  } else {
    // If the URL doesn't match, display a temporary message.
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const errorMessage = document.createElement('div');
        errorMessage.textContent = 'This extension only works on the specified target page.';
        errorMessage.style.cssText = `
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #ff9800;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          z-index: 10000;
          font-family: sans-serif;
          font-size: 14px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: opacity 0.3s ease-in-out;
        `;
        document.body.appendChild(errorMessage);
        setTimeout(() => {
          errorMessage.style.opacity = '0';
          setTimeout(() => errorMessage.remove(), 300);
        }, 3000);
      }
    });
  }
});
