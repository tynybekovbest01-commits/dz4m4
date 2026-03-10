const films = document.getElementById('films');

const getFilms = async () => {
  try {
    const response = await fetch('http://localhost:5000/films');
    const filmsData = await response.json();
    renderFilm(filmsData);
  } catch (error) {
    console.log(error);
  }
};

const renderFilm = (allFilms) => {
  films.innerHTML = '';

  allFilms.forEach(film => {
    const cont = document.createElement('div');
    const img = document.createElement('img');
    const p = document.createElement('p');
    const year = document.createElement('p');
    const btnDelete = document.createElement('button');

    cont.className = 'kinoCont';
    btnDelete.textContent = 'Удалить';

    img.src = film.img_preview;
    p.textContent = film.name;
    year.textContent = film.year;

    cont.append(img, p, year, btnDelete);
    films.appendChild(cont);
  });
};

getFilms();

const createFilm = document.getElementById('createFilm');

createFilm.onsubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(createFilm);

  const name = formData.get('name');
  const year = Number(formData.get('year'));
  const img_preview = formData.get('img_preview');
  const description = formData.get('description');
  if (name.length <= 10) {
    alert('Имя фильма должно быть больше 10 символов');
    return;
  }

  if (year < 1900 || year > 2026) {
    alert('Год должен быть от 1900 до 2026');
    return;
  }

  const imageRegex = /(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))/i;

  if (!imageRegex.test(img_preview)) {
    alert('Введите правильную ссылку на изображение');
    return;
  }

  const data = {
    name,
    year,
    img_preview,
    description
  };

  try {
    await fetch('http://localhost:5000/films', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    alert('Ваш фильм создан!');
    createFilm.reset();
    getFilms();

  } catch (error) {
    console.log(error);
  }
};