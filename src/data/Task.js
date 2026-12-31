// import * as combinaisons from "/json/combinaisons.json" with { type: "json" }
import '../style.css';

export class Task {
    constructor() {
        this.tasks = {
            "task1": {
                "ingredients": ["oeuf", "lait"],
                id: 1
            },
            "task2": {
                "ingredients": [],
                "zoneApeindre": ["peindre6", "peindre2"],
                "zonesPeintes": [],
                id: 2
            },
            "task3": {
                "ingredients": ["lait", "sucre"],
                id: 3
            },
            "task4": {
                "ingredients": [],
                "zoneApeindre": ["peindre1", "peindre3", "peindre4", "peindre5"],
                "zonesPeintes": [],
                id: 4
            },
            "task5": {
                id: 5,
                time : 60,
                temperature : 180,
            }
        }
        this.currentTask = this.tasks.task1;
        this.lookTask();
        this.setCurrenttask();
    }

    lookTask(){
        const taskDiv = document.createElement("div");
        const taskDivTitle = document.createElement("h2");
        taskDivTitle.textContent = "MISSIONS DU JOUR :";
        taskDiv.appendChild(taskDivTitle);
        this.task1Text = document.createElement("p");
        console.log(this.currentTask.id);
        this.task1Text.textContent = "1. Ajouter les ingrédients :" + this.tasks.task1.ingredients[0] + " et " + this.tasks.task1.ingredients[1];
        taskDiv.appendChild(this.task1Text);

        this.task2Text = document.createElement("p");
        this.task2Text.textContent = "2. Peindre la toile avec la couleur obtenue dans le pot";
        taskDiv.appendChild(this.task2Text);

        this.task3Text = document.createElement("p");
        this.task3Text.textContent = "3. Ajouter les ingrédients :" + this.tasks.task3.ingredients[0] + " et " + this.tasks.task3.ingredients[1];
        taskDiv.appendChild(this.task3Text);

        this.task4Text = document.createElement("p");
        this.task4Text.textContent = "4. Peindre la toile avec la couleur obtenue dans le pot";
        taskDiv.appendChild(this.task4Text);

        this.task5Text = document.createElement("p");
        const hours = Math.floor(this.tasks.task5.time / 3600);
        const minutes = Math.floor(this.tasks.task5.time % 3600 / 60);
        this.task5Text.textContent = "5. Cuire le gâteau au four à " + this.tasks.task5.temperature + "°C pendant " + hours + " h " + minutes + " min";
        taskDiv.appendChild(this.task5Text);

        // taskDiv.textContent = "MISSIONS DU JOUR :";
        taskDiv.id = "taskDiv";
        taskDiv.classList.add("taskDiv");
        document.body.appendChild(taskDiv);
    }

    setCurrenttask(task = this.currentTask) {
        this.currentTask = task;
        console.log("La tâche actuelle est :", this.currentTask);
        this.task1Text.classList.toggle("currentTask", this.currentTask.id === 1); // toggle pour ajouter ou supprimer la classe CSS "currentTask" en fonction de l'état de la tâche actuelle
        this.task2Text.classList.toggle("currentTask", this.currentTask.id === 2);
        this.task3Text.classList.toggle("currentTask", this.currentTask.id === 3);
        this.task4Text.classList.toggle("currentTask", this.currentTask.id === 4);
        this.task5Text.classList.toggle("currentTask", this.currentTask.id === 5);
    }

    getCurrentTask() {
        return this.currentTask;
    }
}