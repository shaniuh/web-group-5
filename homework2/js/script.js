const container = document.getElementById("scards");
const summary = document.getElementById("summary");
const currentYear = new Date().getFullYear();

function createCard(singer) {
    const article = document.createElement("article");
    article.className = "gbox";

    const h2 = document.createElement("h2");
    h2.textContent = singer.name;

    const age = currentYear - singer.year;
    const genderText = singer.gender === "female" ? "זמרת" : "זמר";

    const info = document.createElement("p");
    info.className = "singer-meta";
    info.textContent = `${genderText} | שנת לידה: ${singer.year} | גיל: ${age}`;

    const p = document.createElement("p");
    p.textContent = singer.description;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.append(h2, info, p, img);
    return article;
}

function showSingers(list, label = "כל הזמרים והזמרות") {
    container.innerHTML = "";
    summary.textContent = `${label} (${list.length})`;

    list.forEach(function (singer) {
        container.appendChild(createCard(singer));
    });
}

// סינונים
const Fgender = singers.filter((singer) => singer.gender === "female");
const Mgender = singers.filter((singer) => singer.gender === "male");
const under30 = singers.filter((singer) => currentYear - singer.year < 30);
const MOver30 = singers.filter((singer) => currentYear - singer.year > 30 && singer.gender === "male");
const FOver28 = singers.filter((singer) => currentYear - singer.year > 28 && singer.gender === "female");

// ניהול עיצוב הכפתור הפעיל
const allButtons = document.querySelectorAll("#buttons button");
function setActiveButton(clickedBtn) {
    allButtons.forEach((btn) => btn.classList.remove("active"));
    clickedBtn.classList.add("active");
}

// האזנה ללחיצות
document.getElementById("1").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(singers, "כל הזמרים והזמרות");
});

document.getElementById("2").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(Fgender, "זמרות");
});

document.getElementById("3").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(Mgender, "זמרים");
});

document.getElementById("4").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(under30, "מתחת לגיל 30");
});

document.getElementById("5").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(MOver30, "זמרים מעל גיל 30");
});

document.getElementById("6").addEventListener("click", function () {
    setActiveButton(this);
    showSingers(FOver28, "זמרות מעל גיל 28");
});

// תצוגה ראשונית בטעינת הדף
showSingers(singers);