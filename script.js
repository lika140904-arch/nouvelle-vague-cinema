const database = {
    godard: {
        name: "Жан-Люк Годар",
        bio: "Один из основоположников Новой волны.",
        movies: [
            {
                title: "На последнем дыхании",
                year: 1960,
                description: "История молодого гангстера и его девушки. Манифест Французской новой волны."
            },
            {
                title: "Безумный Пьеро",
                year: 1965,
                description: "Криминальная драма с элементами абсурда."
            }
        ]
    },
    truffaut: {
        name: "Франсуа Трюффо",
        bio: "Кинокритик и режиссер.",
        movies: [
            {
                title: "400 ударов",
                year: 1959,
                description: "Автобиографичная история подростка Антуана Дуанеля."
            }
        ]
    }
};

const container = document.getElementById("movie-container");
const backBtn = document.getElementById("back-btn");

function renderDirectors() {
    container.innerHTML = "";
    backBtn.style.display = "none";
    
    for (const key in database) {
        const director = database[key];
        const card = document.createElement("div");
        card.classList.add("director-card");
        card.onclick = () => renderMovies(key);
        card.innerHTML = `
            <h2>${director.name}</h2>
            <p>${director.movies.length} фильм(а/ов)</p>
        `;
        container.appendChild(card);
    }
}

function renderMovies(directorId) {
    container.innerHTML = "";
    backBtn.style.display = "block";
    
    const director = database[directorId];
    
    const title = document.createElement("h2");
    title.style.gridColumn = "1 / -1";
    title.style.textAlign = "center";
    title.style.marginBottom = "20px";
    title.textContent = `Фильмы: ${director.name}`;
    container.appendChild(title);

    director.movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");
        card.innerHTML = `
            <span class="year">${movie.year}</span>
            <h2>${movie.title}</h2>
            <p>${movie.description}</p>
        `;
        container.appendChild(card);
    });
}

backBtn.onclick = renderDirectors;
renderDirectors();
