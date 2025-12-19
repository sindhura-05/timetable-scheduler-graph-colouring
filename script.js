// Subjects
const subjects = ["Math", "Physics", "Chemistry", "Biology", "CS"];

// Adjacency list (conflicts)
// Example: Math shares students with Physics & CS
const graph = {
    "Math": ["Physics", "CS"],
    "Physics": ["Math", "Chemistry"],
    "Chemistry": ["Physics", "Biology"],
    "Biology": ["Chemistry", "CS"],
    "CS": ["Math", "Biology"]
};

// Greedy Graph Coloring Algorithm
function graphColoring() {
    let color = {};
    let available = {};

    subjects.forEach(subject => {
        available[subject] = true;
    });

    subjects.forEach(subject => {
        let usedColors = new Set();

        graph[subject].forEach(neighbor => {
            if (color[neighbor] !== undefined) {
                usedColors.add(color[neighbor]);
            }
        });

        let c = 0;
        while (usedColors.has(c)) {
            c++;
        }
        color[subject] = c;
    });

    return color;
}

function generateTimetable() {
    const timetable = graphColoring();
    let output = "<h3>Generated Timetable</h3>";

    for (let subject in timetable) {
        output += `<p><strong>${subject}</strong> → Slot ${timetable[subject]}</p>`;
    }

    document.getElementById("output").innerHTML = output;
}
