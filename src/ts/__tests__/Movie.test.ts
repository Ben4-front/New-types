// __tests__/Movie.test.ts

import Movie from '../domain/Movie'; 
test('should create a Movie object correctly', () => {
    const movie = new Movie(
        1010,
        'Мстители',
        'The Avengers',
        999,
        2012,
        'США',
        'Avengers Assemble!',
        ['фантастика', 'боевик', 'фэнтези', 'приключения'],
        137,
        'Joss Whedon'
    );

    const expected = {
        id: 1010,
        name: 'Мстители',
        originalName: 'The Avengers',
        price: 999,
        year: 2012,
        country: 'США',
        slogan: 'Avengers Assemble!',
        genre: ['фантастика', 'боевик', 'фэнтези', 'приключения'],
        durationInMinutes: 137,
        director: 'Joss Whedon',
    };

    expect(movie).toEqual(expected);
});