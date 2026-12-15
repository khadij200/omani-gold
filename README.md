# Omani Gold - Gold Price Tracker

## Project Overview

Omani Gold is a responsive web application
designed to display current and historical
gold prices in the Sultanate of Oman.

The application is built with Angular and
integrated with an ASP.NET Core REST API.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- Tailwind CSS
- Chart.js
- ng2-charts
- Angular HttpClient
- ASP.NET Core Web API
- Git and GitHub

## Features

- Current gold prices in Omani Rials (OMR).
- Support for 18K, 21K, 22K, and 24K gold.
- Gold price calculator.
- Historical prices for the last 30 days.
- Interactive gold price trend chart.
- Filtering by gold karat.
- Pagination for historical records.
- Arabic and English language support.
- RTL and LTR layout support.
- Dark and light modes.
- Responsive design.
- Loading states and error handling.
- REST API integration.

## Prerequisites

- Node.js compatible with the Angular version.
- npm
- Angular CLI
- .NET 10 SDK for the backend API.

## How to Run

### 1. Start the Backend

Open the GoldPriceTrackerAPI project directory.

```bash
dotnet restore
dotnet run
```

Backend API URL:

http://localhost:5295/api/goldprices

### 2. Start the Frontend

Open the omani-gold project directory.

Install dependencies:

```bash
npm ci
```

Run the application:

```bash
ng serve
```

Open the following URL in your browser:

http://localhost:4200

## Build

To build the Angular application:

```bash
ng build
```

The generated build files are located in
the dist/omani-gold directory.

## Project Structure

- components: User interface components.
- services: API integration and language management.
- public: Static assets.
- app.config.ts: Application configuration.
- app.ts: Root application component.

## API Integration

The frontend communicates with the backend
using Angular HttpClient.

API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/goldprices | Current gold prices |
| GET | /api/goldprices/history | Historical prices |

## Testing

- Frontend build: Successful.
- Backend integration: Verified.
- Gold calculator: Verified.
- Input validation: Verified.
- Historical price filtering: Verified.
- Pagination: Verified.
- Price trend chart: Verified.
- Arabic and English languages: Verified.
- Dark and light modes: Verified.
- Responsive layouts: Tested.
- API failure handling: Verified.
- Service recovery after page refresh: Verified.

## Security and Code Quality

- Input validation.
- Separation of frontend and backend.
- Restricted CORS configuration on the backend.
- User-friendly error messages.
- Reusable Angular components and services.
- No API keys required by the application.

## Data Disclaimer

All gold prices are demonstration data.

Historical prices are generated programmatically
and do not represent actual market prices.

This project is intended for educational
and demonstration purposes.