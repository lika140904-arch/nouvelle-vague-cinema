const database = {
    godard: {
        name: "Жан-Люк Годар",
        bio: "Один из основоположников Новой волны. Известен экспериментами с формой и рваным монтажом.",
        movies: [
            {
                title: "На последнем дыхании",
                year: 1960,
                genre: "Криминальная драма",
                poster: "https://picsum.photos/id/10/400/600",
                description: "История молодого гангстера и его девушки. Манифест Французской новой волны."
            },
            {
                title: "Безумный Пьеро",
                year: 1965,
                genre: "Криминальная драма",
                poster: "https://picsum.photos/id/20/400/600",
                description: "Криминальная драма с элементами абсурда, рассказывающая о бегстве пары от гангстеров."
            },
            {
                title: "Презрение",
                year: 1963,
                genre: "Драма",
                poster: "https://picsum.photos/id/30/400/600",
                description: "История разрушения брака на фоне съемок фильма. Один из самых красивых фильмов Годара."
            }
        ]
    },
    truffaut: {
        name: "Франсуа Трюффо",
        bio: "Кинокритик и режиссер, чьи фильмы отличаются глубоким психологизмом.",
        movies: [
            {
                title: "400 ударов",
                year: 1959,
                genre: "Драма",
                poster: "https://picsum.photos/id/40/400/600",
                description: "Автобиографичная история подростка Антуана Дуанеля. Пронзительный взгляд на детство."
            },
            {
                title: "Жюль и Джим",
                year: 1962,
                genre: "Романтическая драма",
                poster: "https://picsum.photos/id/50/400/600",
                description: "История любовного треугольника, охватывающая несколько десятилетий."
            }
        ]
    },
    varda: {
        name: "Аньес Варда",
        bio: "Пионер французского кино. Ее стиль сочетает документалистику и поэтичность.",
        movies: [
            {
                title: "Клео от 5 до 7",
                year: 1962,
                genre: "Драма",
                poster: "https://picsum.photos/id/60/400/600",
                description: "Два часа из жизни певицы, ожидающей результаты медицинского анализа."
            },
            {
                title: "Счастье",
                year: 1965,
                genre: "Драма",
                poster: "https://picsum.photos/id/70/400/600",
                description: "Идиллия семейной жизни, которая разрушается в один миг."
            }
        ]
    },
    rene: {
        name: "Ален Рене",
        bio: "Режиссер, известный своим интеллектуальным подходом и работой с памятью.",
        movies: [
            {
                title: "Хиросима, моя любовь",
                year: 1959,
                genre: "Романтическая драма",
                poster: "https://picsum.photos/id/80/400/600",
                description: "История любви французской актрисы и японского архитектора на фоне трагедии Хиросимы."
            }
        ]
    },
    rohmer: {
        name: "Эрик Ромер",
        bio: "Мастер диалогов и тонких психологических наблюдений.",
        movies: [
            {
                title: "Моя ночь у Мод",
                year: 1969,
                genre: "Драма",
                poster: "https://picsum.photos/id/90/400/600",
                description: "Интеллектуальная беседа двух мужчин о женщинах и любви."
            }
        ]
    },
    tati: {
        name: "Жак Тати",
        bio: "Мастер визуальной комедии, где звук и диалоги играют второстепенную роль, а главное — пластика и ритм.",
        movies: [
            {
                title: "Мой дядя",
                year: 1958,
                genre: "Комедия",
                poster: "https://picsum.photos/id/100/400/600",
                description: "Оскароносная комедия о столкновении мира ультрасовременного дома и уютного старомодного квартала."
            },
            {
                title: "Игра в время",
                year: 1967,
                genre: "Комедия",
                poster: "https://picsum.photos/id/110/400/600",
                description: "Футуристическая комедия о том, как люди не умеют ценить простые радости жизни."
            }
        ]
    },
    rivette: {
        name: "Жак Риветт",
        bio: "Режиссер, известный своими длинными фильмами, импровизацией и исследованием театра и реальности.",
        movies: [
            {
                title: "Париж принадлежит нам",
                year: 1961,
                genre: "Детектив",
                poster: "https://picsum.photos/id/120/400/600",
                description: "История о молодой женщине, которая ищет в Париже таинственную картину."
            },
            {
                title: "Селин и Жюли вообще-то плавают",
                year: 1974,
                genre: "Драма",
                poster: "https://picsum.photos/id/130/400/600",
                description: "Долгая и завораживающая история о двух женщинах, их дружбе и магии старого дома."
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
            <p>Фильмов в базе: ${director.movies.length}</p>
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
    title.style.marginBottom = "10px";
    title.style.fontSize = "2rem";
    title.textContent = director.name;
    container.appendChild(title);

    const bio = document.createElement("p");
    bio.style.gridColumn = "1 / -1";
    bio.style.textAlign = "center";
    bio.style.marginBottom = "30px";
    bio.style.color = "#aaa";
    bio.textContent = director.bio;
    container.appendChild(bio);

    director.movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");
        
        card.innerHTML = `
            <img src="${movie.poster}" alt="Постер фильма ${movie.title}" class="movie-poster">
            <div class="movie-meta">
                <span class="genre">${movie.genre}</span>
                <span class="year">${movie.year}</span>
            </div>
            <h2>${movie.title}</h2>
            <p>${movie.description}</p>
        `;
        container.appendChild(card);
    });
}

backBtn.onclick = renderDirectors;
renderDirectors();
