let urges = JSON.parse(
    localStorage.getItem("urges")
) || [];

function showForm() {
    document.getElementById("logForm").hidden = false;
}

function closeForm() {
    document.getElementById("logForm").hidden = true;
}

//Intensity Slider
document.getElementById("intensity")
    .addEventListener("input", function() {

    let value = this.value;

    document.getElementById("intensityValue")
        .textContent = value + "/10";

});

//Save an urge
function saveUrge() {

    let habit = document.getElementById("habit").value;

    let intensity = Number(
        document.getElementById("intensity").value
    );

    let trigger = document.getElementById("trigger").value;

    let outcome = document.getElementById("outcome").value;

    if (habit.trim() === "") {
        alert("Please enter a habit.");
        return;
    }

    let entry = {
        date: new Date().toLocaleString(),
        habit: habit,
        intensity: intensity,
        trigger: trigger,
        outcome: outcome
    };

    urges.push(entry);

    localStorage.setItem(
        "urges",
        JSON.stringify(urges)
    );

    document.getElementById("habit").value = "";

    closeForm();
    updateDashboard();

}

//Dashboard Stats
function updateDashboard() {

    let total = urges.length;

    let resisted = 0;

    for (let entry of urges) {

        if (entry.outcome === "Resisted") {
            resisted++;
        }

    }

    let rate = 0;

    if (total > 0) {
        rate = Math.round(
            resisted / total * 100
        );
    }

    document.getElementById("total")
        .textContent = total;

    document.getElementById("resisted")
        .textContent = resisted;

    document.getElementById("rate")
        .textContent = rate + "%";

    updateHistory();

}

//History
function updateHistory() {

    let history = document.getElementById("history");

    history.textContent = "";

    if (urges.length === 0) {
        history.textContent = "No entries yet.";
        return;
    }

    for (let i = urges.length - 1; i >= 0; i--) {

        let entry = urges[i];

        let card = document.createElement("div");

        card.className = "entry";

        let details = document.createElement("p");

        details.textContent =
            entry.date + " | " +
            entry.habit + " | " +
            entry.intensity + "/10 | " +
            entry.trigger + " | " +
            entry.outcome;

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteEntry(i);
        };

        card.appendChild(details);
        card.appendChild(deleteButton);

        history.appendChild(card);

    }

}

//Timer
let timerInterval;

function startTimer() {

    clearInterval(timerInterval);

    document.getElementById("timerSection")
        .hidden = false;

    let endTime = Date.now() + 600000;

    function tick() {

        let seconds = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        let minutes = Math.floor(seconds / 60);

        let remaining = seconds % 60;

        document.getElementById("timer").textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(remaining).padStart(2, "0");

        if (seconds === 0) {
            clearInterval(timerInterval);
            alert("Pause complete. Check in with yourself.");
        }

    }

    tick();

    timerInterval = setInterval(tick, 1000);

}

function stopTimer() {

    clearInterval(timerInterval);

    document.getElementById("timerSection")
        .hidden = true;

}

updateDashboard();

//Delete an entry
function deleteEntry(index) {

    let confirmed = confirm(
        "Are you sure you want to delete this entry?"
    );

    if (confirmed) {

        urges.splice(index, 1);

        localStorage.setItem(
            "urges",
            JSON.stringify(urges)
        );

        updateDashboard();

    }

}
