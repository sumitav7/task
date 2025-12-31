const fs = require("fs");
const path = require("path");

const notesDir = path.join(__dirname, "notes");

// Create a new note
function createNote(title, content) {
    const filePath = path.join(notesDir, `${title}.txt`);

    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.error("Error creating note:", err);
        } else {
            console.log(`Note "${title}" created successfully`);
        }
    });
}

// Read a note
function readNote(title) {
    const filePath = path.join(notesDir, `${title}.txt`);

    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            console.error("Note not found");
        } else {
            console.log(`\n--- ${title} ---`);
            console.log(data);
        }
    });
}

// List all notes
function listNotes() {
    fs.readdir(notesDir, (err, files) => {
        if (err) {
            console.error("Unable to read notes directory");
        } else {
            console.log("\nYour Notes:");
            files.forEach(file => {
                console.log("- " + file.replace(".txt", ""));
            });
        }
    });
}

// Command Line Handling
const command = process.argv[2];
const title = process.argv[3];
const content = process.argv.slice(4).join(" ");

switch (command) {
    case "add":
        createNote(title, content);
        break;

    case "read":
        readNote(title);
        break;

    case "list":
        listNotes();
        break;

    default:
        console.log(`
Usage:
node notes.js add <title> <content>
node notes.js read <title>
node notes.js list
        `);
}
