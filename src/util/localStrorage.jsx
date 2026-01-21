const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "rahul@email.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Login Page",
        description: "Design and develop login page UI",
        date: "2025-01-10",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Resolve responsive issue in navbar",
        date: "2025-01-08",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "API Integration",
        description: "Integrate authentication API",
        date: "2025-01-05",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Amit",
    email: "amit@email.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Dashboard UI",
        description: "Build employee dashboard layout",
        date: "2025-01-12",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress and optimize images",
        date: "2025-01-09",
        category: "Performance",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix CSS Issues",
        description: "Resolve CSS overlap problems",
        date: "2025-01-07",
        category: "UI",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Add Animations",
        description: "Add smooth animations using Tailwind",
        date: "2025-01-11",
        category: "UI",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 3,
    firstName: "Neha",
    email: "neha@email.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Database Design",
        description: "Create ER diagram and tables",
        date: "2025-01-06",
        category: "Database",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Write SQL Queries",
        description: "Write optimized SQL queries",
        date: "2025-01-04",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Debug Stored Procedures",
        description: "Fix errors in stored procedures",
        date: "2025-01-03",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Priya",
    email: "priya@email.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Task Cards",
        description: "Design task cards UI",
        date: "2025-01-11",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Dark Mode Support",
        description: "Implement dark mode styling",
        date: "2025-01-08",
        category: "UI",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Button Alignment",
        description: "Align buttons correctly",
        date: "2025-01-07",
        category: "UI",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikas",
    email: "vikas@email.com.com",
    password: "123",
    taskNumber: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Write Documentation",
        description: "Prepare project documentation",
        date: "2025-01-12",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code Review",
        description: "Review teammate code",
        date: "2025-01-09",
        category: "Review",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Deployment Issue",
        description: "Resolve Vite build error",
        date: "2025-01-06",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Refactor Components",
        description: "Clean and refactor React components",
        date: "2025-01-10",
        category: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 101,
    firstName: "Suresh",
    email: "admin@example.com",
    password: "123"
  }
];



export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))

}

export const getLocalStorage = () => {
const employees =JSON.parse( localStorage.getItem('employees'))
const admin =JSON.parse( localStorage.getItem('admin'))
return {employees,admin}
}
