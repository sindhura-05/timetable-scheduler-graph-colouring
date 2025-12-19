# Timetable Scheduler using Graph Colouring

## 📌 Project Overview
This project implements a **Timetable Scheduling System** using the **Graph Colouring algorithm**.  
It efficiently assigns time slots to subjects/exams such that **no conflicting subjects occur at the same time**.

Graph colouring is a classic problem in **Discrete Mathematics** and **Data Structures**, widely used in real-world scheduling applications.

---

## 🧠 Concept Used – Graph Colouring
- Each **subject/exam** is represented as a **vertex**
- An **edge** is added between two vertices if the subjects conflict
- **Colours** represent different **time slots**
- No two adjacent vertices share the same colour
- The goal is to use the **minimum number of colours (time slots)**

---

## 🛠️ Technologies Used
- **HTML** – Structure of the application  
- **CSS** – Styling and layout  
- **JavaScript** – Graph colouring logic and scheduling algorithm  

---

## 📁 Project Structure
timetable-scheduler-graph-colouring/
│
├── index.html # Main UI and structure
├── style.css # Styling of the application
├── script.js # Graph colouring algorithm logic
└── README.md # Project documentation

---

## ⚙️ How the Algorithm Works
1. Create a graph where each node represents a subject
2. Add edges between subjects that cannot be scheduled together
3. Apply a greedy graph colouring algorithm
4. Assign different colours (time slots) to adjacent nodes
5. Generate a conflict-free timetable

---

## ▶️ How to Run the Project
1. Clone or download this repository  
2. Open `index.html` in any modern web browser  
3. Enter subject and conflict details (if applicable)  
4. View the generated timetable  

---

## 🎯 Applications
- College timetable scheduling  
- Exam scheduling systems  
- Meeting room allocation  
- Resource allocation problems  

---

## 📚 Learning Outcomes
- Understanding of graph representation
- Practical implementation of graph colouring
- Real-world application of DSA concepts
- Improved problem-solving and algorithmic thinking

---

## 👩‍💻 Author
**Sindhura**

---

## 📜 License
This project is for educational purposes.
