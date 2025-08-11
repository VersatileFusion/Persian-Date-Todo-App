# 📋 Persian Date Todo App / برنامه کارها با تقویم فارسی

[![Persian Date](https://img.shields.io/badge/Persian-Date%20Support-brightgreen)](https://github.com/babakhani/PersianDate)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.0-blue)](https://getbootstrap.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![RTL](https://img.shields.io/badge/RTL-Support-orange)](https://en.wikipedia.org/wiki/Right-to-left)

A modern, feature-rich todo application with comprehensive Persian date support, built with vanilla JavaScript, Bootstrap 5, and the PersianDate library.

برنامه مدرن و پیشرفته کارها با پشتیبانی کامل از تقویم فارسی، ساخته شده با JavaScript خالص، Bootstrap 5 و کتابخانه PersianDate.

---

## 🌟 Features / ویژگی‌ها

### ✨ Core Features / ویژگی‌های اصلی
- **Persian Date Support**: Full Persian calendar integration
- **RTL Layout**: Right-to-left design for Persian text
- **Responsive Design**: Works on all devices
- **Modern UI**: Beautiful gradients and animations
- **Real-time Updates**: Live Persian date display

- **پشتیبانی از تاریخ فارسی**: ادغام کامل تقویم فارسی
- **طرح RTL**: طراحی راست به چپ برای متن فارسی
- **طراحی واکنش‌گرا**: کارکرد روی تمام دستگاه‌ها
- **رابط کاربری مدرن**: گرادیانت‌ها و انیمیشن‌های زیبا
- **به‌روزرسانی‌های زنده**: نمایش زنده تاریخ فارسی

### 📅 Calendar Features / ویژگی‌های تقویم
- **Monthly View**: Navigate between months with Persian names
- **Todo Indicators**: Visual indicators for days with tasks
- **Interactive Days**: Click any day to view todos
- **Persian Numbers**: Display dates in Persian numerals

- **نمایش ماهانه**: حرکت بین ماه‌ها با نام‌های فارسی
- **نشانگرهای کار**: نشانگرهای بصری برای روزهایی که کار دارند
- **روزهای تعاملی**: کلیک روی هر روز برای مشاهده کارها
- **اعداد فارسی**: نمایش تاریخ‌ها با اعداد فارسی

---

## 🚀 Getting Started / شروع کار

### Installation / نصب

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/persian-todo-app.git
   cd persian-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - Enjoy your Persian date todo app!

---

## 🏗️ Project Structure / ساختار پروژه

```
persian-todo-app/
├── public/                 # Frontend assets
│   ├── index.html         # Main HTML file
│   ├── script.js          # JavaScript application logic
│   ├── styles.css         # CSS styling
│   └── favicon.ico        # App icon
├── server.js              # Express.js server
├── package.json           # Dependencies and scripts
├── README.md              # This file
├── SETUP.md               # Setup instructions
├── MONGODB_ATLAS_SETUP.md # MongoDB setup guide
└── seedDatabase.js        # Database seeding script
```

---

## 🎨 UI Components / اجزای رابط کاربری

### Header Section / بخش سرصفحه
- **Persian Title**: "برنامه هفتگی کارها" with English subtitle
- **Current Persian Date**: Real-time display of current Persian date
- **Add Todo Button**: Quick access to create new todos

### Statistics Cards / کارت‌های آمار
- **Total Todos**: Count of today's tasks
- **Pending Tasks**: Number of incomplete tasks
- **Completed Tasks**: Number of finished tasks
- **High Priority**: Count of high-priority items

### Calendar Interface / رابط تقویم
- **Month Navigation**: Previous/Next month buttons
- **Weekday Headers**: Persian day names
- **Interactive Days**: Clickable calendar days
- **Visual States**: Different colors for different states

---

## 🔧 Technical Implementation / پیاده‌سازی فنی

### Frontend Technologies / فناوری‌های فرانت‌اند
- **HTML5**: Semantic markup with RTL support
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript ES6+**: Class-based architecture
- **Bootstrap 5**: Responsive framework

### Persian Date Integration / ادغام تاریخ فارسی
```javascript
// Example of Persian date formatting
formatPersianDate(date, format = 'full') {
  const persianDate = this.getPersianDate(date);
  if (!persianDate) {
    return this.formatFallbackDate(date);
  }
  
  switch (format) {
    case 'full': return persianDate.format('dddd DD MMMM YYYY');
    case 'relative': return this.getRelativePersianDate(date);
    case 'medium': return persianDate.format('DD MMMM');
  }
}
```

---

## 📱 Responsive Design / طراحی واکنش‌گرا

### Mobile Optimization / بهینه‌سازی موبایل
- **Touch-friendly Interface**: Optimized for touch interactions
- **Adaptive Layout**: Calendar adapts to smaller screens
- **Responsive Typography**: Persian text scales appropriately

### Breakpoint Strategy / استراتژی نقاط شکست
- **Desktop**: Full calendar view with enhanced features
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Stacked layout with touch-optimized interactions

---

## 🌐 Internationalization / بین‌المللی‌سازی

### RTL Support / پشتیبانی RTL
- **Right-to-Left Layout**: Natural reading direction for Persian
- **Mirrored Navigation**: Navigation elements properly mirrored
- **Persian Typography**: Optimized font choices
- **Cultural Considerations**: Respects Persian culture

### Language Support / پشتیبانی زبان
- **Persian Primary**: Main interface in Persian
- **Mixed Content**: Seamless Persian and English integration
- **Accessibility**: Screen reader support for both languages

---

## 🚀 Performance Features / ویژگی‌های عملکرد

### Optimization Strategies / استراتژی‌های بهینه‌سازی
- **Lazy Loading**: Calendar data loads when needed
- **Efficient DOM Updates**: Minimal DOM manipulation
- **Caching**: Smart caching of Persian date calculations
- **Debounced Updates**: Prevents excessive updates

### Browser Compatibility / سازگاری مرورگر
- **Modern Browsers**: Chrome, Firefox, Safari, Edge
- **ES6+ Support**: Requires modern JavaScript
- **CSS Grid**: Modern CSS layout support
- **Progressive Enhancement**: Graceful degradation

---

## 🧪 Testing / آزمایش

### Testing Strategy / استراتژی آزمایش
- **Manual Testing**: Comprehensive testing across devices
- **Cross-browser Testing**: Ensures compatibility
- **Responsive Testing**: Validates mobile experiences
- **Persian Date Testing**: Verifies Persian date functionality

### Quality Assurance / تضمین کیفیت
- **Code Review**: Regular code review
- **Performance Monitoring**: Track performance metrics
- **User Feedback**: Incorporate user suggestions
- **Continuous Improvement**: Regular updates

---

## 🔒 Security Considerations / ملاحظات امنیتی

### Data Protection / محافظت از داده
- **Input Validation**: Server-side validation
- **XSS Prevention**: Protection against attacks
- **CSRF Protection**: Request forgery prevention
- **Secure Headers**: Security headers implementation

### Privacy / حریم خصوصی
- **Local Storage**: Sensitive data stored locally
- **Minimal Data Collection**: Only necessary data
- **User Consent**: Clear data usage information
- **Data Retention**: Clear retention policies

---

## 📈 Future Enhancements / بهبودهای آینده

### Planned Features / ویژگی‌های برنامه‌ریزی شده
- **Offline Support**: PWA capabilities
- **Data Export**: Export to various formats
- **Calendar Sync**: External calendar integration
- **Multi-language**: Additional language support
- **Advanced Analytics**: Task completion analytics

### Technical Improvements / بهبودهای فنی
- **TypeScript Migration**: Better type safety
- **State Management**: Modern state management
- **Testing Framework**: Comprehensive testing
- **CI/CD Pipeline**: Automated deployment
- **Performance Monitoring**: Real-time tracking

---

## 🤝 Contributing / مشارکت

### How to Contribute / چگونه مشارکت کنیم
1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Contribution Guidelines / دستورالعمل‌های مشارکت
- **Code Style**: Follow existing conventions
- **Documentation**: Update documentation
- **Testing**: Ensure proper testing
- **Persian Support**: Maintain Persian language support

---

## 📄 License / مجوز

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

این پروژه تحت مجوز MIT مجوز دارد - برای جزئیات فایل [LICENSE](LICENSE) را ببینید.

---

## 🙏 Acknowledgments / قدردانی

### Libraries and Tools / کتابخانه‌ها و ابزارها
- **[PersianDate.js](https://github.com/babakhani/PersianDate)**: Persian calendar library
- **[Bootstrap 5](https://getbootstrap.com/)**: CSS framework
- **[Font Awesome](https://fontawesome.com/)**: Icon library
- **[Vazirmatn Font](https://github.com/aminabedi68/Vazirmatn)**: Persian font

### Community / جامعه
- **Persian Developer Community**: For feedback and suggestions
- **Open Source Contributors**: For inspiration and best practices
- **Users**: For valuable feedback and feature requests

---

## 📞 Support / پشتیبانی

### Getting Help / دریافت کمک
- **Issues**: Report bugs via GitHub Issues
- **Discussions**: Join community discussions
- **Documentation**: Check project documentation
- **Contributing**: Help improve the project

### Contact Information / اطلاعات تماس
- **GitHub**: [Project Repository](https://github.com/yourusername/persian-todo-app)
- **Issues**: [GitHub Issues](https://github.com/yourusername/persian-todo-app/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/persian-todo-app/discussions)

---

## 🎉 Conclusion / نتیجه‌گیری

This Persian Date Todo App represents a modern approach to task management with deep cultural integration. By combining cutting-edge web technologies with Persian cultural elements, it provides a unique and engaging user experience.

برنامه کارها با تاریخ فارسی نمایانگر رویکرد مدرن به مدیریت وظایف با ادغام فرهنگی عمیق است. با ترکیب فناوری‌های وب پیشرفته با عناصر فرهنگی فارسی، تجربه کاربری منحصر به فرد و جذابی ارائه می‌دهد.

---

**Made with ❤️ for the Persian-speaking community**

**ساخته شده با ❤️ برای جامعه فارسی‌زبان** 