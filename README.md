# CivicVoice

A React dashboard for reporting public infrastructure issues.

## Run the project

```bash
npm install
npm run dev
```

## Implemented concepts

### Dashboard development
- React components are separated into Navbar, Sidebar, TaskCard, Layout and page components.
- Tailwind CSS is used for the responsive layout and styling.
- Shadcn-style Button and Card UI components are used in the dashboard.
- React Router keeps navigation inside the single-page application without full-page reloads.
- JSX displays text values as text by default, so values rendered through JSX are automatically escaped rather than treated as HTML.
- `useState` controls the mobile sidebar and form success message.
- `useEffect` updates the browser tab title when the Dashboard page loads.

### Form validation and navigation
- React Hook Form handles the report form.
- Zod validates the title, category, location and description before submission.
- Validation errors are displayed beside the related fields and invalid data is not submitted.
- A success message is shown after a valid submission.
- React Router provides five pages: Dashboard, Report an Issue, Complaints, Map View and Settings.
- NavLink highlights the active sidebar item.
- The shared Layout keeps the Navbar and Sidebar consistent across pages.

Note: The report form currently demonstrates client-side validation and submission only. It does not save reports to a backend or database.
