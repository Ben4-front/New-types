// src/ts/domain/Movie.ts

import { Buyable } from './Buyable';

export default class Movie implements Buyable {
    readonly id: number;
    readonly name: string;
    readonly originalName: string;
    readonly price: number;
    readonly year: number;
    readonly country: string;
    readonly slogan: string;
    readonly genre: string[];
    readonly durationInMinutes: number;
    readonly director: string;

    constructor(
        id: number,
        name: string,
        originalName: string,
        price: number,
        year: number,
        country: string,
        slogan: string,
        genre: string[],
        durationInMinutes: number,
        director: string,
    ) {
        this.id = id;
        this.name = name;
        this.originalName = originalName;
        this.price = price;
        this.year = year;
        this.country = country;
        this.slogan = slogan;
        this.genre = genre;
        this.durationInMinutes = durationInMinutes;
        this.director = director;
    }
}