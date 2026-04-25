const moduleData = [
    {
        title: "AC Generator",
        text: "Observe how rotation creates AC.",
        url: ""
    }
];

function loadSim(index) {
    document.getElementById('theory-title').innerText = moduleData[index].title;
    document.getElementById('theory-text').innerText = moduleData[index].text;
    document.getElementById('sim-frame').src = moduleData[index].url;
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('collapsed');
}
