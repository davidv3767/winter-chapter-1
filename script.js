const titleElement = document.getElementById("scene-title");
const textElement = document.getElementById("scene-text");
const choicesElement = document.getElementById("scene-choices");
const timeElement = document.getElementById("scene-time");
let scene_data = {}
let scene_state = "menu";
let ingame_time = [];


async function translateJSON() {
    try {
        const response = await fetch('scenes.json');
        if (!response.ok) {
            throw new Error(`Error for JSON scene data! Status: ${response.status}`);
        } else {
            scene_data = await response.json();
        }
    } catch (error) {
        console.error('Failed to load JSON scene data', error);
    }
}

function setScene(newState) {
    scene_state = newState;
    renderScene();
}

async function init() {
    await translateJSON();
    renderScene();
}

async function renderScene() {
    const current_scene_data = scene_data[scene_state];
    if (!current_scene_data) {
        return;
    }
    titleElement.textContent = current_scene_data["title"];
    textElement.textContent = current_scene_data["text"];
    document.body.className = current_scene_data["theme"];
    choicesElement.innerHTML = "";
    if (current_scene_data["time"]) {
        const [day, month, date,clock, ampm] = current_scene_data["time"];
        timeElement.textContent = `${day}, ${month} ${date} - ${clock} ${ampm}`;
    }
    current_scene_data.choices.forEach(function(choice) {
        const button = document.createElement("button");
        button.className = "button";
        button.type = "button";
        button.textContent = choice.label;
        button.addEventListener("click", function() {
            setScene(choice.nextState);
        });
        choicesElement.appendChild(button);
    });
}

init();