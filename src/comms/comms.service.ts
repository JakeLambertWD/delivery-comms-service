import { Injectable } from '@nestjs/common';
import { Cat, PouchSize } from '../types/cat';
import { User } from '../types/user';
import { DeliveryResponse } from '../types/delivery';

// this is a service
@Injectable()
export class CommsService {
  // define pouch prices for each size
  private readonly pouchPrices: Record<PouchSize, number> = {
    A: 55.5,
    B: 59.5,
    C: 62.75,
    D: 66.0,
    E: 69.0,
    F: 71.25,
  };

  // format cat names for the grammatically correct message
  private formatCatNames(cats: Cat[]): string {
    const names = cats.map((cat) => cat.name);

    if (names.length === 0) return '';
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} and ${names[1]}`;
    return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  }

  // Calculate total price for active subscriptions
  private calculateTotalPrice(cats: Cat[]): number {
    return (
      cats
        // filter only active subscriptions
        .filter((cat) => cat.subscriptionActive)
        // sum the prices based on pouch size starting from 0
        .reduce((sum, cat) => sum + this.pouchPrices[cat.pouchSize], 0)
    );
  }

  // Generate the delivery response for a user
  generateDeliveryMessage(user: User): DeliveryResponse {
    // filter only active cats for the message
    const activeCats = user.cats.filter((cat) => cat.subscriptionActive);
    // format the cat names for the message
    const catNames = this.formatCatNames(activeCats);
    // calculate the total price for the active subscriptions
    const totalPrice = this.calculateTotalPrice(user.cats);
    const freeGift = totalPrice > 120;

    return {
      title: `Your next delivery for ${catNames}`,
      message: `Hey ${user.firstName}! In two days' time, we'll be charging you for your next order for ${catNames}'s fresh food.`,
      totalPrice: Math.round(totalPrice * 100) / 100, // Round to 2 decimal places
      freeGift,
    };
  }
}
