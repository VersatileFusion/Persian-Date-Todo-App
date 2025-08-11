const mongoose = require("mongoose");
require("dotenv").config({ path: "./config.env" });

// Todo Schema (same as in server.js)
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

// Function to get Iran timezone date
function getIranTime() {
  const now = new Date();
  const iranOffset = 3.5 * 60 * 60 * 1000; // UTC+3:30 in milliseconds
  return new Date(now.getTime() + iranOffset);
}

// Function to create a date for a specific day of the week (0 = Sunday, 1 = Monday, etc.)
function getDateForDayOfWeek(dayOfWeek) {
  const today = getIranTime();
  const currentDayOfWeek = today.getDay();
  
  // Create dates for past week, current week, and future week
  const dates = [];
  
  // Past week (7 days ago)
  for (let i = 0; i < 7; i++) {
    const pastDate = new Date(today);
    pastDate.setDate(today.getDate() - 7 + i);
    if (pastDate.getDay() === dayOfWeek) {
      const targetDate = new Date(pastDate);
      targetDate.setHours(8, 0, 0, 0); // Set to 8 AM Iran time
      dates.push(targetDate);
    }
  }
  
  // Current week
  for (let i = 0; i < 7; i++) {
    const currentDate = new Date(today);
    currentDate.setDate(today.getDate() - currentDayOfWeek + i);
    if (currentDate.getDay() === dayOfWeek) {
      const targetDate = new Date(currentDate);
      targetDate.setHours(8, 0, 0, 0); // Set to 8 AM Iran time
      dates.push(targetDate);
    }
  }
  
  // Future week (7 days from now)
  for (let i = 0; i < 7; i++) {
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + 7 + i);
    if (futureDate.getDay() === dayOfWeek) {
      const targetDate = new Date(futureDate);
      targetDate.setHours(8, 0, 0, 0); // Set to 8 AM Iran time
      dates.push(targetDate);
    }
  }
  
  // Return the first date found (prioritize current week, then past, then future)
  if (dates.length > 0) {
    return dates[0];
  }
  
  // Fallback: find next occurrence
  let daysToAdd = (dayOfWeek - currentDayOfWeek + 7) % 7;
  const targetDate = new Date(today);
  targetDate.setDate(today.getDate() + daysToAdd);
  targetDate.setHours(8, 0, 0, 0); // Set to 8 AM Iran time
  return targetDate;
}

// Weekly Schedule Data
const weeklySchedule = [
  // Saturday (Work at Company) - Day 6
  {
    title: "بیدار شدن، برنامه صبحگاهی (شستشو، لباس پوشیدن، صبحانه سبک)",
    description: "برنامه روز شنبه",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "سفر به شرکت",
    description: "سفر روز شنبه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "شنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت) یا وظایف کم‌اولویت شرکت",
    description: "شنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "استراحت ناهار",
    description: "شنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت)",
    description: "شنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / وظایف پیگیری",
    description: "شنبه: ۱۵:۰۰ - ۱۶:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "پایان کار شرکت و آماده‌سازی برای روز بعد",
    description: "شنبه: ۱۶:۳۰ - ۱۷:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "سفر به خانه",
    description: "شنبه: ۱۷:۰۰ - ۱۸:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "استراحت کوتاه/تنقلات",
    description: "شنبه: ۱۸:۳۰ - ۱۹:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "کار فریلنسری (تمرکز اصلی توسعه)",
    description: "شنبه: ۱۹:۰۰ - ۲۱:۰۰ - تمرکز اصلی توسعه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "شام",
    description: "شنبه: ۲۱:۰۰ - ۲۱:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "فراغت، زمان شخصی، یادگیری سبک",
    description: "شنبه: ۲۱:۳۰ - ۲۲:۳۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "آرامش (بدون صفحه نمایش در ۳۰ دقیقه آخر)",
    description: "شنبه: ۲۲:۳۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },
  {
    title: "خواب",
    description: "شنبه: ۲۳:۰۰ - ۰۶:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(6),
    status: "pending",
  },

  // Sunday (Work at Company) - Day 0
  {
    title: "بیدار شدن، برنامه صبحگاهی (شستشو، لباس پوشیدن، صبحانه سبک)",
    description: "برنامه روز یکشنبه",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "سفر به شرکت",
    description: "سفر روز یکشنبه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "یکشنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت) یا وظایف کم‌اولویت شرکت",
    description: "یکشنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "استراحت ناهار",
    description: "یکشنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت)",
    description: "یکشنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / وظایف پیگیری",
    description: "یکشنبه: ۱۵:۰۰ - ۱۶:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "پایان کار شرکت و آماده‌سازی برای روز بعد",
    description: "یکشنبه: ۱۶:۳۰ - ۱۷:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "سفر به خانه",
    description: "یکشنبه: ۱۷:۰۰ - ۱۸:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "استراحت کوتاه/تنقلات",
    description: "یکشنبه: ۱۸:۳۰ - ۱۹:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "کار فریلنسری (تمرکز اصلی توسعه)",
    description: "یکشنبه: ۱۹:۰۰ - ۲۱:۰۰ - تمرکز اصلی توسعه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "شام",
    description: "یکشنبه: ۲۱:۰۰ - ۲۱:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "فراغت، زمان شخصی، یادگیری سبک",
    description: "یکشنبه: ۲۱:۳۰ - ۲۲:۳۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "آرامش (بدون صفحه نمایش در ۳۰ دقیقه آخر)",
    description: "یکشنبه: ۲۲:۳۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },
  {
    title: "خواب",
    description: "یکشنبه: ۲۳:۰۰ - ۰۶:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(0),
    status: "pending",
  },

  // Monday (Work at Company) - Day 1
  {
    title: "بیدار شدن، برنامه صبحگاهی (شستشو، لباس پوشیدن، صبحانه سبک)",
    description: "برنامه روز دوشنبه",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "سفر به شرکت",
    description: "سفر روز دوشنبه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "دوشنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت) یا وظایف کم‌اولویت شرکت",
    description: "دوشنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "استراحت ناهار",
    description: "دوشنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت)",
    description: "دوشنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / وظایف پیگیری",
    description: "دوشنبه: ۱۵:۰۰ - ۱۶:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "پایان کار شرکت و آماده‌سازی برای روز بعد",
    description: "دوشنبه: ۱۶:۳۰ - ۱۷:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "سفر به خانه",
    description: "دوشنبه: ۱۷:۰۰ - ۱۸:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "استراحت کوتاه/تنقلات",
    description: "دوشنبه: ۱۸:۳۰ - ۱۹:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "کار فریلنسری (تمرکز اصلی توسعه)",
    description: "دوشنبه: ۱۹:۰۰ - ۲۱:۰۰ - تمرکز اصلی توسعه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "شام",
    description: "دوشنبه: ۲۱:۰۰ - ۲۱:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "فراغت، زمان شخصی، یادگیری سبک",
    description: "دوشنبه: ۲۱:۳۰ - ۲۲:۳۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "آرامش (بدون صفحه نمایش در ۳۰ دقیقه آخر)",
    description: "دوشنبه: ۲۲:۳۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },
  {
    title: "خواب",
    description: "دوشنبه: ۲۳:۰۰ - ۰۶:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(1),
    status: "pending",
  },

  // Tuesday (Work at Company) - Day 2
  {
    title: "بیدار شدن، برنامه صبحگاهی (شستشو، لباس پوشیدن، صبحانه سبک)",
    description: "برنامه روز سه‌شنبه",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "سفر به شرکت",
    description: "سفر روز سه‌شنبه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "سه‌شنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت) یا وظایف کم‌اولویت شرکت",
    description: "سه‌شنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "استراحت ناهار",
    description: "سه‌شنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت)",
    description: "سه‌شنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / وظایف پیگیری",
    description: "سه‌شنبه: ۱۵:۰۰ - ۱۶:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "پایان کار شرکت و آماده‌سازی برای روز بعد",
    description: "سه‌شنبه: ۱۶:۳۰ - ۱۷:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "سفر به خانه",
    description: "سه‌شنبه: ۱۷:۰۰ - ۱۸:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "استراحت کوتاه/تنقلات",
    description: "سه‌شنبه: ۱۸:۳۰ - ۱۹:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "کار فریلنسری (تمرکز اصلی توسعه)",
    description: "سه‌شنبه: ۱۹:۰۰ - ۲۱:۰۰ - تمرکز اصلی توسعه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "شام",
    description: "سه‌شنبه: ۲۱:۰۰ - ۲۱:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "فراغت، زمان شخصی، یادگیری سبک",
    description: "سه‌شنبه: ۲۱:۳۰ - ۲۲:۳۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "آرامش (بدون صفحه نمایش در ۳۰ دقیقه آخر)",
    description: "سه‌شنبه: ۲۲:۳۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },
  {
    title: "خواب",
    description: "سه‌شنبه: ۲۳:۰۰ - ۰۶:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(2),
    status: "pending",
  },

  // Wednesday (Work at Company) - Day 3
  {
    title: "بیدار شدن، برنامه صبحگاهی (شستشو، لباس پوشیدن، صبحانه سبک)",
    description: "برنامه روز چهارشنبه",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "سفر به شرکت",
    description: "سفر روز چهارشنبه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "چهارشنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت) یا وظایف کم‌اولویت شرکت",
    description: "چهارشنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "استراحت ناهار",
    description: "چهارشنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "کار فریلنسری (در شرکت)",
    description: "چهارشنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / وظایف پیگیری",
    description: "چهارشنبه: ۱۵:۰۰ - ۱۶:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "پایان کار شرکت و آماده‌سازی برای روز بعد",
    description: "چهارشنبه: ۱۶:۳۰ - ۱۷:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "سفر به خانه",
    description: "چهارشنبه: ۱۷:۰۰ - ۱۸:۳۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "استراحت کوتاه/تنقلات",
    description: "چهارشنبه: ۱۸:۳۰ - ۱۹:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "کار فریلنسری (تمرکز اصلی توسعه)",
    description: "چهارشنبه: ۱۹:۰۰ - ۲۱:۰۰ - تمرکز اصلی توسعه",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "شام",
    description: "چهارشنبه: ۲۱:۰۰ - ۲۱:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "فراغت، زمان شخصی، یادگیری سبک",
    description: "چهارشنبه: ۲۱:۳۰ - ۲۲:۳۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "آرامش (بدون صفحه نمایش در ۳۰ دقیقه آخر)",
    description: "چهارشنبه: ۲۲:۳۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },
  {
    title: "خواب",
    description: "چهارشنبه: ۲۳:۰۰ - ۰۶:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(3),
    status: "pending",
  },

  // Thursday (Work from Home) - Day 4
  {
    title: "بیدار شدن، برنامه صبحگاهی، صبحانه",
    description: "پنجشنبه: ۰۷:۳۰ - ۰۸:۰۰",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "پنجشنبه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "کار فریلنسری",
    description: "پنجشنبه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "ناهار",
    description: "پنجشنبه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "کار فریلنسری",
    description: "پنجشنبه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / پایان وظایف",
    description: "پنجشنبه: ۱۵:۰۰ - ۱۶:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "یادگیری / تحقیق برای هر دو شغل",
    description: "پنجشنبه: ۱۶:۰۰ - ۱۷:۰۰",
    category: "learning",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "ورزش سبک / پیاده‌روی / کشش",
    description: "پنجشنبه: ۱۷:۰۰ - ۱۸:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "کار فریلنسری یا پروژه‌های شخصی",
    description: "پنجشنبه: ۱۸:۰۰ - ۲۰:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "شام",
    description: "پنجشنبه: ۲۰:۰۰ - ۲۰:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "زمان فراغت (بازی، خانواده، سرگرمی‌ها)",
    description: "پنجشنبه: ۲۰:۳۰ - ۲۲:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "آرامش",
    description: "پنجشنبه: ۲۲:۰۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },
  {
    title: "خواب",
    description: "پنجشنبه: ۲۳:۰۰ - ۰۷:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(4),
    status: "pending",
  },

  // Friday (Work from Home) - Day 5
  {
    title: "بیدار شدن، برنامه صبحگاهی، صبحانه",
    description: "جمعه: ۰۷:۳۰ - ۰۸:۰۰",
    category: "personal",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "کار شرکت – تمرکز عمیق روی ۳ ساعت اصلی",
    description: "جمعه: ۰۸:۰۰ - ۱۱:۰۰ - دوره تمرکز عمیق",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "کار فریلنسری",
    description: "جمعه: ۱۱:۰۰ - ۱۲:۳۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "ناهار",
    description: "جمعه: ۱۲:۳۰ - ۱۳:۰۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "کار فریلنسری",
    description: "جمعه: ۱۳:۰۰ - ۱۵:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "اداری شرکت / جلسات / پایان وظایف",
    description: "جمعه: ۱۵:۰۰ - ۱۶:۰۰",
    category: "work",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "یادگیری / تحقیق برای هر دو شغل",
    description: "جمعه: ۱۶:۰۰ - ۱۷:۰۰",
    category: "learning",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "ورزش سبک / پیاده‌روی / کشش",
    description: "جمعه: ۱۷:۰۰ - ۱۸:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "کار فریلنسری یا پروژه‌های شخصی",
    description: "جمعه: ۱۸:۰۰ - ۲۰:۰۰",
    category: "work",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "شام",
    description: "جمعه: ۲۰:۰۰ - ۲۰:۳۰",
    category: "personal",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "زمان فراغت (بازی، خانواده، سرگرمی‌ها)",
    description: "جمعه: ۲۰:۳۰ - ۲۲:۰۰",
    category: "personal",
    priority: "low",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "آرامش",
    description: "جمعه: ۲۲:۰۰ - ۲۳:۰۰",
    category: "health",
    priority: "medium",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
  {
    title: "خواب",
    description: "جمعه: ۲۳:۰۰ - ۰۷:۳۰",
    category: "health",
    priority: "high",
    dueDate: getDateForDayOfWeek(5),
    status: "pending",
  },
];

// Function to seed the database
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    // Clear existing todos
    await Todo.deleteMany({});
    console.log("🗑️  Cleared existing todos");

    // Create todos for multiple weeks
    const allTodos = [];
    const today = getIranTime();
    
    // Create todos for past week, current week, and future week
    for (let weekOffset = -1; weekOffset <= 1; weekOffset++) {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() + (weekOffset * 7));
      
      // For each day of the week
      for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const currentDate = new Date(weekStart);
        currentDate.setDate(weekStart.getDate() - weekStart.getDay() + dayOffset);
        
        // Get the day number (0 = Sunday, 1 = Monday, etc.)
        const dayOfWeek = currentDate.getDay();
        
        // Find todos for this day of the week from weeklySchedule
        const dayTodos = weeklySchedule.filter(todo => {
          const todoDate = new Date(todo.dueDate);
          return todoDate.getDay() === dayOfWeek;
        });
        
        // Create new todos for this specific date
        dayTodos.forEach(todo => {
          const newTodo = {
            ...todo,
            dueDate: new Date(currentDate),
            _id: undefined // Let MongoDB generate new _id
          };
          // Set the time to 8 AM Iran time
          newTodo.dueDate.setHours(8, 0, 0, 0);
          allTodos.push(newTodo);
        });
      }
    }

    // Insert all todos
    const result = await Todo.insertMany(allTodos);
    console.log(`✅ Successfully inserted ${result.length} default todos`);

    // Display some sample todos
    console.log("\n📋 Sample of inserted todos:");
    result.slice(0, 5).forEach((todo) => {
      const dateStr = new Date(todo.dueDate).toLocaleDateString('fa-IR');
      console.log(`- ${todo.title} (${dateStr}, ${todo.category}, ${todo.priority})`);
    });

    console.log("\n🎉 Database seeding completed successfully!");
    console.log("🚀 You can now start your todo app with: npm start");
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log("🔌 MongoDB connection closed");
  }
}

// Run the seeder
seedDatabase();
