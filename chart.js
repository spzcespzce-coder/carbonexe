<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

const ctx = document.getElementById('chart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
        datasets: [{
            label: 'Usage',
            data: [12, 19, 8, 15, 22, 18],
            borderColor: '#00ffcc',
            tension: 0.4
        }]
    }
});

function log(msg){
    const box = document.getElementById("console");
    box.innerHTML += "> " + msg + "<br>";
    box.scrollTop = box.scrollHeight;
}

function runCommand(e){
    if(e.key === "Enter"){
        log(e.target.value);
        e.target.value = "";
    }
}

function fakeRun(){
    log("Executing script...");
    setTimeout(()=>log("Success ✔"), 800);
}


let notifications = 2;

function addNotif(){
    notifications++;
    document.getElementById("notifCount").innerText = notifications;
    alert("New notification added");
}

function openNotifications(){
    alert("Notifications:\n- Script updated\n- New login detected");
}