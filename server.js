const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
require("dotenv").config({ path: "./config.env" });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Todo Schema
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    enum: ["work", "personal", "health", "learning", "other"],
    default: "other",
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  },
  dueDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Todo = mongoose.model("Todo", todoSchema);

// API Routes
app.get("/api/todos", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    // Transform _id to id for frontend compatibility
    const transformedTodos = todos.map(todo => {
      const todoObj = todo.toObject();
      todoObj.id = todoObj._id;
      delete todoObj._id;
      return todoObj;
    });
    res.json(transformedTodos);
  } catch (error) {
    res.status(500).json({ message: "خطا در بارگذاری کارها" });
  }
});

app.get("/api/todos/today", async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const todos = await Todo.find({
      $or: [
        { dueDate: { $gte: today, $lt: tomorrow } },
        { dueDate: { $exists: false } }
      ]
    }).sort({ createdAt: -1 });
    
    // Transform _id to id for frontend compatibility
    const transformedTodos = todos.map(todo => {
      const todoObj = todo.toObject();
      todoObj.id = todoObj._id;
      delete todoObj._id;
      return todoObj;
    });
    
    res.json(transformedTodos);
  } catch (error) {
    res.status(500).json({ message: "خطا در بارگذاری کارهای امروز" });
  }
});

app.get("/api/todos/date/:date", async (req, res) => {
  try {
    const { date } = req.params;
    console.log('API: Requested todos for date:', date);
    
    // Ensure the date is properly formatted
    const startOfDay = new Date(date + 'T00:00:00.000Z');
    const endOfDay = new Date(date + 'T23:59:59.999Z');
    
    console.log('API: Date range:', { startOfDay, endOfDay });
    
    const todos = await Todo.find({
      dueDate: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    }).sort({ createdAt: -1 });
    
    console.log('API: Found todos:', todos.length);
    
    // Transform _id to id for frontend compatibility
    const transformedTodos = todos.map(todo => {
      const todoObj = todo.toObject();
      todoObj.id = todoObj._id;
      delete todoObj._id;
      return todoObj;
    });
    
    res.json(transformedTodos);
  } catch (error) {
    console.error('API: Error in date endpoint:', error);
    res.status(500).json({ message: "خطا در بارگذاری کارهای تاریخ انتخاب شده" });
  }
});

app.post("/api/todos", async (req, res) => {
  try {
    const todo = new Todo(req.body);
    const savedTodo = await todo.save();
    
    // Transform _id to id for frontend compatibility
    const todoObj = savedTodo.toObject();
    todoObj.id = todoObj._id;
    delete todoObj._id;
    
    res.status(201).json(todoObj);
  } catch (error) {
    res.status(400).json({ message: "خطا در افزودن کار: " + error.message });
  }
});

app.put("/api/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!todo) {
      return res.status(404).json({ message: "کار یافت نشد" });
    }
    
    // Transform _id to id for frontend compatibility
    const todoObj = todo.toObject();
    todoObj.id = todoObj._id;
    delete todoObj._id;
    
    res.json(todoObj);
  } catch (error) {
    res.status(400).json({ message: "خطا در به‌روزرسانی کار: " + error.message });
  }
});

app.patch("/api/todos/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "completed"].includes(status)) {
      return res.status(400).json({ message: "وضعیت نامعتبر" });
    }
    
    const todo = await Todo.findByIdAndUpdate(
      req.params.id, 
      { status }, 
      { new: true, runValidators: true }
    );
    
    if (!todo) {
      return res.status(404).json({ message: "کار یافت نشد" });
    }
    
    // Transform _id to id for frontend compatibility
    const todoObj = todo.toObject();
    todoObj.id = todoObj._id;
    delete todoObj._id;
    
    res.json(todoObj);
  } catch (error) {
    res.status(400).json({ message: "خطا در تغییر وضعیت کار: " + error.message });
  }
});

app.delete("/api/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: "کار یافت نشد" });
    }
    res.json({ message: "کار با موفقیت حذف شد" });
  } catch (error) {
    res.status(500).json({ message: "خطا در حذف کار: " + error.message });
  }
});

// Serve the main HTML file
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
