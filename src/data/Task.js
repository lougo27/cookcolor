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
                id: 2
            },
            "task3": {
                "ingredients": ["lait", "sucre"],
                id: 3
            },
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
        // taskDiv.textContent = "MISSIONS DU JOUR :";
        taskDiv.id = "taskDiv";
        taskDiv.classList.add("taskDiv");
        document.body.appendChild(taskDiv);
    }

    setCurrenttask() {
        // this.currentTask.classList.add("currentTask");
        console.log("La tâche actuelle est :", this.currentTask);
        if (this.currentTask.id === 1) {
            this.task1Text.classList.add("currentTask");
        }
        if (this.currentTask.id === 2) {
            this.task1Text.classList.remove("currentTask");
            this.task2Text.classList.add("currentTask");
        }
    }

    getCurrentTask() {
        return this.currentTask;
    }
}