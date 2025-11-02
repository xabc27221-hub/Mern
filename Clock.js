function updateClock(){

    const now = new Date();
    let hrs = now.getHours().toString().padStart(2,0);
    const med = hrs >= 12 ? "PM" : "AM";
    hrs = hrs % 12 || 12;
    hrs = hrs.toString().padStart(2,0);
    const min = now.getMinutes().toString().padStart(2,0);
    const sec = now.getSeconds().toString().padStart(2,0);

    const timeStr = `${hrs}:${min}:${sec} ${med}`;
    document.getElementById("clock").textContent = timeStr;
}
updateClock();
// to call updateClock() every 1 sec use setInterval().
setInterval(updateClock,1000); 