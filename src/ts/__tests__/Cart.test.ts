// src/ts/__tests__/Cart.test.ts

import Cart from '../service/Cart';
import Movie from '../domain/Movie';

describe('Cart', () => {
    let cart: Cart;
    let avengers: Movie;
    let interstellar: Movie;

    beforeEach(() => {
        cart = new Cart();
        avengers = new Movie(
            1010, 'Мстители', 'The Avengers', 999, 2012, 'США',
            'Avengers Assemble!', ['фантастика', 'боевик'], 137, 'Joss Whedon'
        );
        interstellar = new Movie(
            1011, 'Интерстеллар', 'Interstellar', 899, 2014, 'США',
            'Mankind was born on Earth. It was never meant to die here.', ['фантастика', 'драма'], 169, 'Christopher Nolan'
        );
    });

    test('should add a new item to the cart', () => {
        cart.add(avengers);
        expect(cart.items).toEqual([avengers]);
    });

    test('should not add a duplicate item to the cart', () => {
        cart.add(avengers);
        cart.add(avengers);
        expect(cart.items.length).toBe(1);
    });

    test('should return a list of items', () => {
        cart.add(avengers);
        cart.add(interstellar);
        expect(cart.items).toEqual([avengers, interstellar]);
    });

    test('should calculate the total cost correctly', () => {
        cart.add(avengers);
        cart.add(interstellar);
        expect(cart.totalCost()).toBe(1898);
    });
    
    test('should calculate the total cost with discount', () => {
        cart.add(avengers);
        cart.add(interstellar);
        expect(cart.totalCostWithDiscount(10)).toBeCloseTo(1708.2);
    });

    test('should remove an item by id', () => {
        cart.add(avengers);
        cart.add(interstellar);
        cart.removeItem(1010);
        expect(cart.items).toEqual([interstellar]);
    });

    test('should not change cart if removing non-existent item', () => {
        cart.add(avengers);
        cart.removeItem(9999);
        expect(cart.items).toEqual([avengers]);
    });

    test('should have an empty items array on creation', () => {
        expect(cart.items).toEqual([]);
    });
});