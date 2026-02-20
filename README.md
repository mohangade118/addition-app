# Addition Calculator App 🧮

A full-stack web application that performs addition operations with a FastAPI backend and React frontend, containerized with Docker Compose.

## Project Overview

The Addition Calculator is a simple yet complete demonstration of a modern full-stack application architecture. It showcases how a Python FastAPI backend communicates with a React frontend through REST APIs, all containerized and orchestrated with Docker Compose.

### Features
- ✨ Clean, intuitive user interface
- 🔢 Real-time addition calculations
- 🐳 Fully containerized with Docker
- 🚀 Easy local and Docker deployment
- 🔄 RESTful API architecture
- 🛡️ CORS-enabled for cross-origin requests

## Project Structure

```
addition-app/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── Dockerfile           # Backend container configuration
├── frontend/
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── App.css         # Application styling
│   │   ├── index.js        # Entry point
│   │   └── ...             # Other React files
│   ├── package.json        # Node.js dependencies
│   ├── Dockerfile          # Frontend container configuration
│   └── README.md           # Frontend-specific docs
├── docker-compose.yml      # Docker Compose orchestration
└── README.md              # This file
```

## Prerequisites

- **Docker 20.10+**
- **Docker Compose 1.29+**

## Installation & Setup

### Docker Compose Deployment

1. Ensure Docker and Docker Compose are installed and running

2. From the project root, start all services:
   ```bash
   docker-compose up --build
   ```

3. Access the application:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8000`

4. To stop the services:
   ```bash
   docker-compose down
   ```

## API Documentation

### Add Numbers Endpoint

**Request:**
```
POST /add
Content-Type: application/json

{
  "num1": 5,
  "num2": 3
}
```

**Response (Success):**
```json
{
  "result": 18
}
```

**Details:**
- **Endpoint**: `/add`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Parameters**:
  - `num1` (float): First number to add
  - `num2` (float): Second number to add
- **Response**: Returns the sum of `num1 + num2 + 10`

**Example cURL Request:**
```bash
curl -X POST http://localhost:8000/add \
  -H "Content-Type: application/json" \
  -d '{"num1": 5, "num2": 3}'
```

**Example Response:**
```json
{
  "result": 18
}
```

## Usage

### Through the Web Interface

1. Enter the first number in the input field
2. Enter the second number in the input field
3. Click the "Add Numbers" button
4. The result will be displayed below

### Programmatically

**JavaScript/Fetch:**
```javascript
const response = await fetch("http://localhost:8000/add", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    num1: 5,
    num2: 3,
  }),
});

const data = await response.json();
console.log(data.result); // Output: 18
```

**Python/Requests:**
```python
import requests

response = requests.post(
    "http://localhost:8000/add",
    json={"num1": 5, "num2": 3}
)

print(response.json()["result"])  # Output: 18
```

## Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI web server
- **Pydantic** - Data validation
- **CORS Middleware** - Cross-Origin Resource Sharing

### Frontend
- **React** - JavaScript library for building UIs
- **JavaScript (ES6+)** - Core language
- **CSS** - Styling

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Troubleshooting

### Backend won't start locally
- Ensure Python 3.10+ is installed: `python --version`
- Check that port 8000 is not in use: `lsof -i :8000` (macOS/Linux) or `netstat -ano | findstr :8000` (Windows)
- Verify all dependencies installed: `pip list`

### Frontend won't start locally
- Ensure Node.js 14+ is installed: `node --version`
- Check that port 3000 is not in use
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Try `npm start` with `SKIP_PREFLIGHT_CHECK=true npm start`

### Docker containers won't start
- Ensure Docker daemon is running
- Check Docker logs: `docker-compose logs`
- Try rebuilding: `docker-compose up --build --force-recreate`
- Ensure ports 3000 and 8000 are available

### Frontend can't connect to backend
- Verify backend is running on `http://localhost:8000`
- Check browser console for CORS errors
- Ensure `docker-compose.yml` has `depends_on: - backend` for the frontend service

## Development Tips

- **Hot Reload**: Both the backend (with `--reload`) and frontend support hot reloading during local development
- **API Documentation**: Visit `http://localhost:8000/docs` for interactive Swagger UI documentation
- **Alternative API Docs**: Visit `http://localhost:8000/redoc` for ReDoc API documentation

## Future Enhancements

- Add more mathematical operations (subtraction, multiplication, division)
- Implement calculation history
- Add input validation and error handling
- Create unit and integration tests
- Deploy to cloud platforms (AWS, Heroku, DigitalOcean)
- Add authentication and authorization
- Implement a database for storing calculation history

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## Support

For questions or issues, please refer to the troubleshooting section or open an issue in the repository.

---

**Created**: February 2026

