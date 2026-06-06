const percentText = document.getElementById('percent');
let count = 0;

const updateLoader = setInterval(() => {
    count++;
    percentText.innerText = count;

    if (count === 100) {
        clearInterval(updateLoader);
        document.querySelector('.loading-text').innerHTML = "Finished!";
        document.querySelector('.loading-text').style.color = "#00ff0a";
    }
}, 30); // Tezlikni shu yerdan o'zgartirsa bo'ladi