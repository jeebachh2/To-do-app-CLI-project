import fs from 'fs';
import readline from 'readline';


const FILE = 'task.json';

if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const loadTask = () => {
    try{
        const data = fs.readFileSync(FILE, 'utf-8');
        const parsed = JSON.parse(data);
    
    return Array.isArray(parsed) ? parsed : [];

    }
    catch(err) {
        return [];

    }
};

const saveTask = (tasks) => {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

const showMenu = () => {
    console.log('\n===== Todo applications =======\n');
    console.log('1. Add Task');
    console.log('2. View Tasks');
    console.log('3. Delete Tasks');
    console.log('4. Exit\n');
    rl.question('choose an options: ', handleMenu);
}


function handleMenu(options) {
    switch (options) {
        case '1':
            rl.question('Enter Task: ', (task) => {
                const Tasks = loadTask();
                Tasks.push({ task, done: false });
                saveTask(Tasks);
                console.log("Tasks added successfully!");
                showMenu();
            });
            break;
        case '2':
            const tasks = loadTask();
            if (tasks.length === 0) {
                console.log('No task found.');
            } else {
                tasks.forEach((e, index) => {
                    console.log(`${index + 1} ${e.task}`);
                })
            }
            showMenu();
            break;
        case '3':
            const allTasks = loadTask();
            if (allTasks.length === 0) {
                console.log("No task to delete.");
                showMenu();
                return;
            }
            console.log("Tasks: ");
            allTasks.forEach((t, index) => {
                console.log(`${index + 1}, ${t.task}`);
            });
            rl.question("Enter task number to detail: ", (num) => {
                const index = parseInt(num) - 1;
                if (index >= 0 && index < allTasks.length) {
                    allTasks.splice(index, 1);
                    saveTask(allTasks);
                    console.log("Task deleted successfully");
                }
                else {
                    console.log("Invalid task number.");
                }
                showMenu();
            })
            
            break;
            case '4' :
                console.log("Exsting...");
                console.log("File exit successfully.");
                rl.close();
                break;
        default: 
        console.log("Invalid option. please try again.");
        showMenu();
    }
}
showMenu();





// this code take from chatgpg


// import fs from 'fs';
// import readline from 'readline';

// const FILE = 'task.json';

// // create file if not exists
// if (!fs.existsSync(FILE)) {
//     fs.writeFileSync(FILE, JSON.stringify([]));
// }

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// // load all tasks
// const loadTask = () => {
//     const data = fs.readFileSync(FILE, 'utf-8');
//     return JSON.parse(data);
// }

// // save tasks
// const saveTask = (tasks) => {
//     fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
// }

// // show menu
// const showMenu = () => {
//     console.log('\n===== Todo Application =======\n');
//     console.log('1. Add Task');
//     console.log('2. View Tasks');
//     console.log('3. Delete Task');
//     console.log('4. Exit\n');
//     rl.question('Choose an option: ', handleMenu);
// }

// // handle menu choices
// function handleMenu(option) {
//     switch (option) {
//         case '1':
//             rl.question('Enter Task: ', (task) => {
//                 const tasks = loadTask();
//                 tasks.push({ task, done: false });
//                 saveTask(tasks);
//                 console.log("✅ Task added successfully!");
//                 showMenu();
//             });
//             break;

//         case '2':
//             const tasks = loadTask();
//             if (tasks.length === 0) {
//                 console.log('No tasks found.');
//             } else {
//                 console.log('\nYour Tasks:');
//                 tasks.forEach((t, index) => {
//                     console.log(`${index + 1}. ${t.task}`);
//                 });
//             }
//             showMenu();
//             break;

//         case '3':
//             const allTasks = loadTask();
//             if (allTasks.length === 0) {
//                 console.log("No tasks to delete.");
//                 showMenu();
//                 return;
//             }
//             console.log("\nTasks:");
//             allTasks.forEach((t, index) => {
//                 console.log(`${index + 1}. ${t.task}`);
//             });
//             rl.question("Enter task number to delete: ", (num) => {
//                 const index = parseInt(num) - 1;
//                 if (index >= 0 && index < allTasks.length) {
//                     allTasks.splice(index, 1);
//                     saveTask(allTasks);
//                     console.log("🗑️ Task deleted successfully!");
//                 } else {
//                     console.log("Invalid task number.");
//                 }
//                 showMenu();
//             });
//             break;

//         case '4':
//             console.log("👋 Exiting...");
//             rl.close();
//             break;

//         default:
//             console.log("❌ Invalid option. Please try again.");
//             showMenu();
//     }
// }

// showMenu();
