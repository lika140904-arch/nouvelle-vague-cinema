const database = {
    godard: {
        name: "Жан-Люк Годар",
        bio: "Один из основоположников Новой волны. Известен экспериментами с формой и рваным монтажом.",
        movies: [
            {
                title: "На последнем дыхании",
                year: 1960,
                genre: "Криминальная драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e6/Breathless_poster.jpg/220px-Breathless_poster.jpg",
                description: "История молодого гангстера и его девушки. Манифест Французской новой волны."
            },
            {
                title: "Безумный Пьеро",
                year: 1965,
                genre: "Криминальная драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9c/Pierrot_le_Fou_poster.jpg/220px-Pierrot_le_Fou_poster.jpg",
                description: "Криминальная драма с элементами абсурда, рассказывающая о бегстве пары от гангстеров."
            },
            {
                title: "Презрение",
                year: 1963,
                genre: "Драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1a/Contempt_poster.jpg/220px-Contempt_poster.jpg",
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
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1b/The_400_Blows_poster.jpg/220px-The_400_Blows_poster.jpg",
                description: "Автобиографичная история подростка Антуана Дуанеля. Пронзительный взгляд на детство."
            },
            {
                title: "Жюль и Джим",
                year: 1962,
                genre: "Романтическая драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Jules_and_Jim_poster.jpg/220px-Jules_and_Jim_poster.jpg",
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
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Cleo_from_5_to_7_poster.jpg/220px-Cleo_from_5_to_7_poster.jpg",
                description: "Два часа из жизни певицы, ожидающей результаты медицинского анализа."
            },
            {
                title: "Счастье",
                year: 1965,
                genre: "Драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Le_Bonheur_poster.jpg/220px-Le_Bonheur_poster.jpg",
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
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/4f/Hiroshima_mon_amour.jpg/220px-Hiroshima_mon_amour.jpg",
                description: "История любви французской актрисы и японского архитектора на фоне трагедии Хиросимы."
            }
        ]
    },
    rohmer: {
        name: "Эрик Ромер",
        bio: "Мастер диалогов и тонких психологических наблюдений.",
        movies: [
            {
                title: "Моямночь у Мод",
                year: 1969,
                genre: "Драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1c/My_Night_at_Maud%27s_poster.jpg/220px-My_Night_at_Maud%27s_poster.jpg",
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
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/Mon_oncle_poster.jpg/220px-Mon_oncle_poster.jpg",
                description: "Оскароносная комедия о столкновении мира ультрасовременного дома и уютного старомодного квартала."
            },
            {
                title: "Игра в время",
                year: 1967,
                genre: "Комедия",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/91/Playtime_poster.jpg/220px-Playtime_poster.jpg",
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
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/2/27/Paris_nous_appartient.jpg/220px-Paris_nous_appartient.jpg",
                description: "История о молодой женщине, которая ищет в Париже таинственную картину."
            },
            {
                title: "Селин и Жюли вообще-то плавают",
                year: 1974,
                genre: "Драма",
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5e/Celine_and_Julie_Go_Boating_poster.jpg/220px-Celine_and_Julie_Go_Boating_poster.jpg",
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
        
        // Добавили плашку с жанром и годом в одном блоке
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
