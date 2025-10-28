// src/ts/service/Cart.ts

import { Buyable } from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    // Добавляет товар в корзину с проверкой на дубликаты
    add(item: Buyable): void {
        if (!this._items.find(cartItem => cartItem.id === item.id)) {
            this._items.push(item);
        }
    }

    // Возвращает копию массива товаров
    get items(): Buyable[] {
        return [...this._items];
    }

    // Считает общую стоимость товаров без скидки
    totalCost(): number {
        return this._items.reduce((sum, item) => sum + item.price, 0);
    }

    // Считает стоимость со скидкой
    totalCostWithDiscount(discount: number): number {
        const total = this.totalCost();
        return total - (total * discount / 100);
    }

    // Удаляет товар из корзины по ID
    removeItem(id: number): void {
        this._items = this._items.filter(item => item.id !== id);
    }
}