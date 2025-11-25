# 🎯 React Controlled & Uncontrolled Components

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A comprehensive React project demonstrating controlled and uncontrolled components with asynchronous data fetching**

[🚀 Live Demo](#) • [📖 Documentation](#-project-structure) • [🐛 Report Bug](#) • [✨ Request Feature](#)

</div>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
- [Project Structure](#-project-structure)
- [Key Concepts](#-key-concepts)
- [Components Overview](#-components-overview)
- [Build & Deployment](#-build--deployment)
- [Code Quality](#-code-quality)
- [Screenshots](#-screenshots)
- [Learning Resources](#-learning-resources)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎨 About The Project

This project is a comprehensive demonstration of React fundamentals, focusing on the differences between **Controlled** and **Uncontrolled** components. It showcases modern React patterns, hooks usage, and best practices for handling forms and asynchronous data fetching.

### Why This Project?

- 🎓 **Educational**: Perfect for learning React component patterns
- 💡 **Practical**: Real-world examples of form handling
- 🔄 **Comprehensive**: Covers state management, refs, and async operations
- 🎯 **Well-Documented**: Clear code comments and documentation
- 🎨 **Modern UI**: Beautiful, responsive design with animations

---

## ✨ Features

- ✅ **Controlled Components** - Forms with React state management
- ✅ **Uncontrolled Components** - Forms using refs for DOM access
- ✅ **Asynchronous Data Fetching** - API calls with loading states
- ✅ **Error Handling** - Proper error states and user feedback
- ✅ **Real-time State Display** - Visual representation of form state
- ✅ **Form Validation** - Built-in HTML5 validation
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Modern UI/UX** - Smooth animations and transitions
- ✅ **Clean Code** - Well-structured and documented

---

## 🛠 Technologies Used

<div align="center">

| Technology | Version | Purpose |
|------------|---------|---------|
| ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=white) | 18.2.0 | UI Library |
| ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | 5.0.8 | Build Tool |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | ES6+ | Programming Language |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | 3 | Styling |
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | 5 | Markup |
| ![ESLint](https://img.shields.io/badge/-ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) | 8.55.0 | Code Linting |

</div>

### Additional Tools

- **JSONPlaceholder API** - Mock REST API for testing
- **Fetch API** - Native browser API for HTTP requests
- **React Hooks** - useState, useEffect, useRef

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** (v9.0.0 or higher) or **yarn**

```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/homework-40.git
cd homework-40
```

2. **Install dependencies**

```bash
npm install
```

Or using yarn:

```bash
yarn install
```

### Running the Project

1. **Start the development server**

```bash
npm run dev
```

2. **Open your browser and navigate to:**

```
http://localhost:5173
```

3. **You should see the application running!** 🎉

---

## 📁 Project Structure

```
my-react-app/
│
├── src/
│   ├── components/
│   │   ├── ControlledForm.jsx       # Controlled component with useState
│   │   ├── UncontrolledForm.jsx     # Uncontrolled component with useRef
│   │   └── ServerDataDisplay.jsx    # Async data fetching component
│   │
│   ├── App.jsx                       # Main application component
│   ├── main.jsx                      # Application entry point
│   └── index.css                     # Global styles and animations
│
├── public/
│   ├── react.svg                     # React logo
│   └── vite.svg                      # Vite logo
│
├── index.html                        # HTML template
├── package.json                      # Project dependencies
├── vite.config.js                    # Vite configuration
├── .gitignore                        # Git ignore rules
└── README.md                         # Project documentation
```

---

## 🎯 Key Concepts

### 1. Controlled Components

**Controlled components** store their data in React state. React controls the form element's value through state.

```javascript
const [value, setValue] = useState('');

<input 
  value={value} 
  onChange={(e) => setValue(e.target.value)} 
/>
```

**Advantages:**
- ✅ Single source of truth (React state)
- ✅ Easy validation and formatting
- ✅ Real-time updates
- ✅ Better for complex forms

### 2. Uncontrolled Components

**Uncontrolled components** store their data in the DOM. React accesses values via refs when needed.

```javascript
const inputRef = useRef(null);

<input ref={inputRef} defaultValue="" />

// Access value when needed
const value = inputRef.current.value;
```

**Advantages:**
- ✅ Simpler code for basic forms
- ✅ Less re-renders
- ✅ Easier integration with non-React code
- ✅ Better performance for simple cases

### 3. Asynchronous Data Fetching

Using **useEffect** hook for side effects and data fetching:

```javascript
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('API_URL');
      const data = await response.json();
      setData(data);
    } catch (error) {
      setError(error.message);
    }
  };
  
  fetchData();
}, []); // Empty array = run once on mount
```

---

## 🧩 Components Overview

### 1. ControlledForm Component

**Location:** `src/components/ControlledForm.jsx`

**Purpose:** Demonstrates controlled form inputs using React state

**Features:**
- Text inputs (name, email)
- Select dropdown (category)
- Textarea (message)
- Checkbox (terms agreement)
- Real-time state display
- Form submission handling

**Hooks Used:**
- `useState` - Managing form data
- `useState` - Submission status

---

### 2. UncontrolledForm Component

**Location:** `src/components/UncontrolledForm.jsx`

**Purpose:** Demonstrates uncontrolled form inputs using refs

**Features:**
- Same form fields as controlled version
- Uses `useRef` for DOM access
- Values retrieved on submission only
- Display submitted data

**Hooks Used:**
- `useRef` - Accessing DOM elements
- `useState` - Submission status and display

---

### 3. ServerDataDisplay Component

**Location:** `src/components/ServerDataDisplay.jsx`

**Purpose:** Fetches and displays data from external API

**Features:**
- Async data fetching on component mount
- Loading state with spinner
- Error state handling
- Success state with data display
- Responsive grid layout

**Hooks Used:**
- `useEffect` - Fetching data on mount
- `useState` - Data, loading, and error states

**API Used:**
- JSONPlaceholder (https://jsonplaceholder.typicode.com/users)

---

## 🏗 Build & Deployment

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

## 📊 Code Quality

### Best Practices Implemented

- ✅ **ES6+ Syntax** - Modern JavaScript features
- ✅ **Const over Let** - Immutable variable declarations
- ✅ **Component Separation** - Each component in its own file
- ✅ **Clear Naming** - Descriptive variable and function names
- ✅ **Code Comments** - Detailed documentation in code
- ✅ **Error Handling** - Try-catch blocks for async operations
- ✅ **PropTypes** - Type checking (can be added)
- ✅ **DRY Principle** - Don't Repeat Yourself
- ✅ **Responsive Design** - Mobile-first approach

### Code Linting

Run ESLint to check code quality:

```bash
npm run lint
```

---

## 📚 Learning Resources

### React Documentation
- [React Official Docs](https://react.dev)
- [React Hooks Reference](https://react.dev/reference/react)
- [Thinking in React](https://react.dev/learn/thinking-in-react)

### Controlled vs Uncontrolled
- [Forms in React](https://react.dev/reference/react-dom/components/input)
- [Controlled Components Guide](https://react.dev/learn/sharing-state-between-components)
- [useRef Hook](https://react.dev/reference/react/useRef)

### Vite
- [Vite Documentation](https://vitejs.dev)
- [Vite React Plugin](https://github.com/vitejs/vite-plugin-react)

### JavaScript
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript.info](https://javascript.info)

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgments

- [React Team](https://react.dev) - For the amazing library
- [Vite Team](https://vitejs.dev) - For the blazing fast build tool
- [JSONPlaceholder](https://jsonplaceholder.typicode.com) - For the free fake API
- [Shields.io](https://shields.io) - For the awesome badges

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

Made with ❤️ and React

![React](https://img.shields.io/badge/-React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>