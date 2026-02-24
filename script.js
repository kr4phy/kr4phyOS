setInterval(() => {
    document.querySelector("#timeElement").innerHTML = new Date().toLocaleString();
}, 100);