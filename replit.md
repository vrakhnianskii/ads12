# Facebook Ads Analytics Module

## Overview

This project is a single-page application (SPA) designed for comprehensive analytics and reporting of Facebook Ads. It enables users to manage and analyze advertising campaigns across various ad accounts, campaigns, ad sets, ads, and creative assets within a project-based structure. The platform aims to be a user-friendly tool for optimizing Facebook advertising spend and performance through robust dashboards and reporting capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

The frontend is built with React 18, TypeScript 5, and Vite 5. It uses Wouter for routing, Redux Toolkit 2 for state management with localStorage sync, and TanStack React Query for server state. UI components leverage Shadcn UI (Radix UI) and Tailwind CSS, adhering to Material Design 3 with custom theming. Features include project management with status tracking, multi-level asset selection, hierarchical navigation, report creation/management (pinning, tagging, cloning), and analytics dashboards with data visualization via Recharts and ECharts. Advanced data tables are handled by MUI X DataGrid Pro. Dashboard layout is persistent across the application.

### Backend

The backend utilizes Express.js with TypeScript on Node.js, providing a RESTful API. It follows a controller-based architecture for CRUD operations (User, Project, Report, Note, AdAccount) using TypeORM. Input validation for all POST/PUT endpoints is enforced via Zod schemas and `validateRequest` middleware. Centralized error handling provides clean responses for business logic errors, maps database constraints to appropriate HTTP statuses, and sanitizes SQL details. All API routes consistently apply validation and error handling middleware.

### Data Storage

The application uses TypeORM as the ORM for PostgreSQL 15, hosted externally. Core entities include users, projects, reports, notes, metric presets, and calculated metrics. Facebook Ads specific entities comprise ad accounts, permissions, pixels, and audiences. All entity definitions reside in `server/entities/`, and migrations are managed through TypeORM in `server/migrations/`. Client-side state persistence is managed by Redux with localStorage.

### Redux State Management

Redux Toolkit 2 manages the application's state across 10 slices, all persisted to localStorage. Key slices include: `projectsSlice` (project management with status tracking), `reportsSlice` (report configuration and management), `metricPresetsSlice` (saved metric configurations), `calculatedMetricsSlice` (custom metrics), `notesSlice` (user/AI-generated notes), `accountsSlice` (Facebook Ad Accounts), `permissionsSlice` (permission groups), `pixelsSlice` (Facebook Pixels), `audiencesSlice` (custom/lookalike audiences), and `userSlice` (user profile and preferences).

### UI/UX Decisions

The UI follows Material Design 3 principles, optimized for data-heavy interfaces with a responsive layout, icon sidebar, main sidebar, and content area. Design elements include a comprehensive color palette with dark mode, custom CSS variables, inline editing, and modern dialog UIs. The report creation workflow is streamlined, supporting date-based analytics tables with expandable rows and cascading selection. 

Dashboards feature 6 metric cards with trend indicators and a flexible chart grid system. Charts can be configured to show 1-3 visible slots that dynamically stretch to fill available width (1 chart = full width, 2 charts = half width each, 3 charts = third width each). Three default charts are configured: Performance Trends (Line), Traffic Volume (Area), and Conversions & Cost (Mixed). Each chart slot offers 8 chart types (Line, Bar, Area, Pie, Mixed, Scatter, Radar, Funnel) with comparison data visualization for relevant types. Charts include internal zoom/pan controls (75%-200%) powered by react-zoom-pan-pinch library, keeping container size fixed while allowing chart content to be zoomed and panned within. Chart visibility is managed through the Configure Cards dialog. A chart metric validation system ensures logical compatibility of metrics displayed together, categorized by type and category, with a `ChartWarning` component for filtered metrics. Over 40 metric presets are available for various chart types, automatically applying metric combinations and titles.

The Notes & Recommendations page features a full-width layout with status cards for filtering notes. The table supports row selection, draggable columns, inline editing for the title column, and an individual actions menu for each note. Related items are managed through a hierarchical selection dialog. The note editor, built with Tiptap, provides rich text editing, voice recording with an integrated audio player, and file attachments.

The Actives & Permissions page features redesigned full-width tables for Ad Accounts, Pixels, Events, Audiences, and Tokens. These tables include sticky headers, column-level filtering and sorting UI, and drag-and-drop reordering.

## External Dependencies

-   **PostgreSQL 15**: Primary database, hosted externally at 92.113.151.229.
-   **TypeORM**: ORM for database management.
-   **Wouter**: Client-side routing.
-   **Shadcn UI / Radix UI**: Core UI component library.
-   **Redux Toolkit 2**: State management.
-   **Tailwind CSS**: Utility-first CSS framework.
-   **React Hook Form**: Form handling.
-   **@dnd-kit**: Drag & drop functionality.
-   **Meta/Facebook Graph API**: For fetching ad data.
-   **Redis 7**: Planned for caching and job queues.
-   **Recharts / ECharts**: Data visualization.
-   **MUI X DataGrid Pro**: Advanced data tables.
-   **react-zoom-pan-pinch**: Chart zoom and pan functionality.