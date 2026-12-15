# mtm6302-final-shar0963
Final Project

# Classcompass

A class schedule application for students, built as the final project for MTM6302.

Developer: Meet
Client: George Dowd

## Project documents
- [Client brief](docs/01-client-brief-classcompass.pdf.pdf)
- [Wireframes narrow](docs/wireframe-narrow-screen.png)
- [Wireframes wide](docs/wireframe-wide-screen.png)
- [communication](docs/02-communication-log.md)
- [plan-architecture](docs/02-Application-Plan-and-Architecture-Classcompass.pdf)
- [milestone3-progress-note](docs/03-milestone-progress-note.pdf)
- [Testing Record](docs/testing-record.md)
- [Client feedback](docs/client-feedback.md)
- [Technical Summary](docs/technical-summary.md)
- [Final Project Reflection](docs/reflection.md)

## About This Project

ClassCompass is the application I was **assigned to build as the developer**, based on George Dowd's client brief.

It is not my own original project idea. The idea I submitted as a **client** in Milestone 1 was a separate project called Workout Log with Weekly Goal, which was developed by another student.

This repository contains only the ClassCompass project.

## Purpose

ClassCompass helps students manage their weekly class schedules in one place. Students can see their upcoming classes, organize their weekly timetable, and receive reminders before their classes start.

The application is built using HTML, CSS and vanilla JavaScript. It does not require a server, user account or external API.

## Features

- **Add a Class:** Add a class with a name and room number. Subject and teacher information are optional. Users can select multiple days and choose start and end times.
- **Form Validation:** Checks for missing information, invalid times, overlapping classes and the maximum limit of 10 classes. Back-to-back classes are allowed.
- **Remove a Class:** Remove an individual class from the schedule. Removing a class deletes it from all selected days.
- **Clear All Classes:** Remove all saved classes and reset saved settings after confirmation.
- **Notifications:** Enable reminders and choose how many minutes before a class to receive them. The allowed reminder range is 1 to 1440 minutes.
- **Next Class Banner:** Shows information about the closest upcoming class.
- **Schedule Views:** Switch between Daily, Weekly and Monthly views.
- **Customization:** Choose from nine different themes. White is the default theme.
- **Status Messages:** Displays success, error and empty-state messages to help users understand what is happening.

## How to Use ClassCompass

1. Open the published website: https://imdsem3.github.io/mtm6302-final-shar0963
2. Click **+ Add Class** to open the class form.
3. Enter the class name and room number. Subject and teacher are optional.
4. Select one or more days and choose the start and end times.
5. Click **Save Class** to add the class to your schedule.
6. Use the Daily, Weekly and Monthly buttons to change the schedule view.
7. In Daily view, use the Day menu to select a different day.
8. Open **Alerts** to manage reminder settings.
9. Open **Settings** to change the application theme.
10. Use the **Remove** button to delete an individual class or **Clear All Classes** to remove the complete schedule.

## Technologies Used

- **HTML5:** Used to create the application structure.
- **CSS3:** Used for styling and responsive layouts.
- **JavaScript:** Used for application functionality, form validation and schedule management.
- **Local Storage:** Used to save classes and user settings in the browser.
- **GitHub Pages:** Used to publish and host the application.

## Running the Project Locally

To run ClassCompass on your computer:

1. Download or clone this repository.
2. Open the project folder.
3. Find and open `index.html` in a web browser.

No additional installation, frameworks or build tools are required.

## Data Sources

The application does not use any external APIs or outside data sources. All class information is entered manually by the user.

## Local Storage Behaviour

ClassCompass uses browser Local Storage to save the user's schedule and settings.

- The application uses one storage key: `classcompass-state`.
- This key stores classes and settings, including the selected theme, schedule view, reminder status and reminder time.
- When the application loads, it checks whether saved data exists.
- Saved JSON data is parsed using a `try/catch` block.
- The application validates saved classes and settings before using them.
- If the saved data is missing or damaged, the application returns to its default state.
- Data is saved whenever a class is added or removed, or when settings and views are changed.
- Clear All Classes removes only `classcompass-state` from Local Storage. Other website data is not affected.

## Known Limitations

- Reminders only work while the application page is open in a browser tab.
- Browser notifications require permission from the user. If notifications are blocked, the in-page reminder banner can still appear.
- The Monthly view displays the current month only.
- Editing an existing class is not included. To change class information, users need to remove the class and add it again.
- Removing a class deletes it from all selected days.
- In Weekly view, a class appears in the row of the hour when it starts.
- Saved schedule information is stored in the browser, so it does not automatically transfer between different devices or browsers.

## Testing

The application was tested during development to check its main features and functionality.

Testing included:

- Adding and removing classes.
- Checking form validation and error messages.
- Testing overlapping class schedules.
- Switching between Daily, Weekly and Monthly views.
- Changing themes and reminder settings.
- Refreshing the page to check saved information.
- Testing the Clear All Classes confirmation.
- Checking keyboard navigation and mobile responsiveness.
- Testing the published GitHub Pages version.

See the [Testing Record](./docs/testing-record.md) for the testing details and results.

## Credits

- **Client:** George Dowd – Provided the ClassCompass client brief.
- **Developer:** Meet – Developed the ClassCompass application.
- **Wireframes:** The low-fidelity wireframes included in the Milestone 2 plan were AI-generated and used with instructor approval.
- **Libraries and Frameworks:** No external frameworks or libraries were used.
- **Fonts:** System font stack.