This is a Google Chrome plugin, you can load it as an unpacked extension in your instance of Google Chrome. 

Purpose:
To allow me, on a weekly basis, to add my child's school calendar to my personal Google Calendar.

Overview:
When you are logged into your SOCS account, naviagte to the week calendar view, then trigger the Chrome Plugin.

The plugin reads HTML data from the school calendar (based on a hardcoded XPATH).
The then prepares an LLM statement to "convert this into a calendar ICS text".
And copies it to your clipboard.

You can then open Google Gemini and paste from your clipboard.
Gemini will generate correctly formatted ICS text.
You can copy this text into a txt file, and import the text file into your Google Calendar.
