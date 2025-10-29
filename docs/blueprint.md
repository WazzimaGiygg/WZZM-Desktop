# **App Name**: WZZM Desktop

## Core Features:

- Dynamic Menu Loading: Fetch and display menu items from Firestore, allowing for dynamic updates to the application's navigation.
- Google Authentication: Secure user login using Google's authentication services to grant access to the desktop environment.
- Window Management: Enable users to open, close, minimize, maximize, and drag windows within the desktop environment.
- IP Geolocation: Detect the user's IP address and location to display relevant information and check for regional restrictions using the external https://ipinfo.io/json service.
- Sanction Check: Compare the user's location against a JSON list of sanctioned cities to display a notification if the user is located in a restricted area. Uses external resource at https://wazzimagiygg.com/cidades_sancionadas.json.
- Clock Display: Show a real-time clock with the current time and date in the taskbar.
- Personalized Menu Suggestions: Use a tool based on user location, browsing habits, and Firebase data to suggest relevant menu items and tools within the WZZM Desktop environment. Display as notifications.

## Style Guidelines:

- Primary color: Dark blue (#0078D7) to maintain the classic Windows aesthetic, symbolizing reliability and trust.
- Background color: Dark gray (#333333) for the taskbar and menus to provide contrast and a modern feel (dark scheme).
- Accent color: Light blue (#ADD8E6) for highlights and interactive elements, complementing the primary blue.
- Font: 'Segoe UI', sans-serif (as requested in HTML) for a clean, modern, and readable interface. Note: currently only Google Fonts are supported.
- Use flat, modern icons for menu items and taskbar actions to enhance visual appeal and clarity.
- Maintain a structured layout with a taskbar at the bottom, a start menu, and floating windows for a familiar desktop experience.
- Implement subtle animations for window transitions and menu openings to provide a smooth user experience.