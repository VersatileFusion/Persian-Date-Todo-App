# Todo App Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** (v4.4 or higher)
3. **npm** or **yarn**

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. MongoDB Setup

#### Option A: Local MongoDB Installation
1. Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string and update `config.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
   ```

### 3. Environment Configuration
The `config.env` file is already created with default settings:
- MongoDB: `mongodb://localhost:27017/todo-app`
- Port: `3000`

### 4. Seed the Database
```bash
npm run seed
```
This will populate the database with a comprehensive weekly schedule.

### 5. Start the Application
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

### 6. Access the Application
Open your browser and navigate to: `http://localhost:3000`

## Features

- ✅ **Persian/Farsi Language Support**
- 📅 **Weekly Schedule Management**
- 🎯 **Priority-based Task Organization**
- 🏷️ **Category Filtering**
- 📊 **Statistics Dashboard**
- 📱 **Responsive Design**
- 🌍 **Iran Timezone Support**

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check if the connection string in `config.env` is correct
- Verify MongoDB port (default: 27017) is not blocked

### Port Already in Use
- Change the PORT in `config.env`
- Or kill the process using the current port

### Database Seeding Issues
- Ensure MongoDB is accessible
- Check console for error messages
- Verify network connectivity

## Development

### Project Structure
```
todo-app/
├── server.js          # Express server
├── seedDatabase.js    # Database seeding script
├── public/            # Frontend files
│   ├── index.html     # Main HTML
│   ├── script.js      # Frontend logic
│   └── styles.css     # Styling
├── config.env         # Environment variables
└── package.json       # Dependencies
```

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data
- `npm test` - Run tests (not implemented yet)

## API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/today` - Get today's todos
- `GET /api/todos/date/:date` - Get todos for specific date
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `PATCH /api/todos/:id/status` - Toggle todo status
- `DELETE /api/todos/:id` - Delete todo

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License 