# Random React App

A React application built with Vite, React Bootstrap for UI components, and JSON Server for the backend.

## Getting Started

### Prerequisites
- Node.js (version 20 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository (if not already done)
2. Install dependencies:
```bash
npm install
```

### Running the Application

#### Frontend (Vite React App)
To start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or another port if 5173 is busy).

#### Backend (JSON Server)
To start the JSON server for the database:
```bash
npm run db
```

The JSON server will be available at `http://localhost:3001`.

**Note:** Make sure to create a `db.json` file in your project root if it doesn't exist. This file should contain your JSON data structure.

### Available Scripts

- `npm run dev` - Starts the Vite development server
- `npm run db` - Starts the JSON server for the database
- `npm run build` - Builds the app for production
- `npm run preview` - Previews the production build locally
- `npm run lint` - Runs ESLint to check code quality

### Development Workflow

1. Start the JSON server in one terminal: `npm run db`
2. Start the Vite app in another terminal: `npm run dev`
3. Both servers will run simultaneously, with the frontend communicating with the backend API

### Project Structure

```
random/
├── src/           # React source code
├── public/        # Static assets
├── db.json        # JSON database file (create if needed)
├── package.json   # Dependencies and scripts
└── README.md      # This file
```

### Using React Bootstrap

The project includes React Bootstrap for pre-built UI components. You can import and use components like this:

```jsx
import { Button, Card, Container } from 'react-bootstrap';

function MyComponent() {
  return (
    <Container>
      <Card>
        <Card.Body>
          <Card.Title>Hello World</Card.Title>
          <Card.Text>This is a Bootstrap card component!</Card.Text>
          <Button variant="primary">Click me</Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
```

Bootstrap CSS is automatically imported in `src/index.css`.

## 📚 Documentation & Resources

### Official Documentation
- **[React Bootstrap](https://react-bootstrap.github.io/)** - UI component library for React
- **[Vite](https://vitejs.dev/)** - Fast build tool and development server
- **[JSON Server](https://github.com/typicode/json-server)** - Fake REST API for development
- **[React](https://react.dev/)** - JavaScript library for building user interfaces

### Useful Resources
- **[Bootstrap Components](https://react-bootstrap.github.io/components/alerts/)** - Complete list of available components
- **[Vite Configuration](https://vitejs.dev/config/)** - Configuration options for Vite
- **[JSON Server Routes](https://github.com/typicode/json-server#routes)** - Available API endpoints
