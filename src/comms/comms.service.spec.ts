import { CommsService } from './comms.service';
import { User } from '../types/user';

describe('CommsService', () => {
  let service: CommsService;

  beforeEach(() => {
    service = new CommsService();
  });

  const makeUser = (
    cats: { name: string; subscriptionActive: boolean; pouchSize: string }[],
  ): User => ({
    id: 'test-id',
    firstName: 'Jake',
    lastName: 'Lambert',
    email: 'jake@test.com',
    cats: cats.map((cat) => ({
      ...cat,
      breed: 'Tabby',
      pouchSize: cat.pouchSize as any,
    })),
  });

  describe('generateDeliveryMessage', () => {
    describe('title and message formatting', () => {
      it('should format title and message for a single active cat', () => {
        const user = makeUser([
          { name: 'Betsy', subscriptionActive: true, pouchSize: 'A' },
        ]);
        const result = service.generateDeliveryMessage(user);

        expect(result.title).toBe('Your next delivery for Betsy');
        expect(result.message).toBe(
          "Hey Jake! In two days' time, we'll be charging you for your next order for Betsy's fresh food.",
        );
      });

      it('should format title and message for two active cats', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'C' },
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'F' },
        ]);
        const result = service.generateDeliveryMessage(user);

        expect(result.title).toBe('Your next delivery for Dorian and Ocie');
        expect(result.message).toBe(
          "Hey Jake! In two days' time, we'll be charging you for your next order for Dorian and Ocie's fresh food.",
        );
      });

      it('should format title and message for three or more active cats', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'A' },
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'A' },
          { name: 'Betsy', subscriptionActive: true, pouchSize: 'A' },
        ]);
        const result = service.generateDeliveryMessage(user);

        expect(result.title).toBe(
          'Your next delivery for Dorian, Ocie and Betsy',
        );
        expect(result.message).toBe(
          "Hey Jake! In two days' time, we'll be charging you for your next order for Dorian, Ocie and Betsy's fresh food.",
        );
      });

      it('should only include active cats in the title and message', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'C' },
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'F' },
          { name: 'Eldridge', subscriptionActive: false, pouchSize: 'A' },
        ]);
        const result = service.generateDeliveryMessage(user);

        expect(result.title).toBe('Your next delivery for Dorian and Ocie');
        expect(result.title).not.toContain('Eldridge');
      });
    });

    describe('price calculation', () => {
      it('should calculate the correct total price for active cats', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'C' }, // 62.75
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'F' }, // 71.25
        ]);
        expect(service.generateDeliveryMessage(user).totalPrice).toBe(134);
      });

      it('should exclude inactive cats from the price', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'A' }, // 55.50
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'B' }, // 59.50
          { name: 'Eldridge', subscriptionActive: false, pouchSize: 'F' }, // 71.25 - excluded
        ]);
        expect(service.generateDeliveryMessage(user).totalPrice).toBe(115);
      });

      it('should use the correct price for each pouch size', () => {
        const pouchPrices: Record<string, number> = {
          A: 55.5,
          B: 59.5,
          C: 62.75,
          D: 66.0,
          E: 69.0,
          F: 71.25,
        };

        for (const [pouchSize, expectedPrice] of Object.entries(pouchPrices)) {
          const user = makeUser([
            { name: 'Cat', subscriptionActive: true, pouchSize },
          ]);
          expect(service.generateDeliveryMessage(user).totalPrice).toBe(
            expectedPrice,
          );
        }
      });
    });

    describe('free gift eligibility', () => {
      it('should set freeGift to true when total price exceeds £120', () => {
        const user = makeUser([
          { name: 'Dorian', subscriptionActive: true, pouchSize: 'C' }, // 62.75
          { name: 'Ocie', subscriptionActive: true, pouchSize: 'F' }, // 71.25 → total 134
        ]);
        expect(service.generateDeliveryMessage(user).freeGift).toBe(true);
      });

      it('should set freeGift to false when total price is below £120', () => {
        const user = makeUser([
          { name: 'Cat', subscriptionActive: true, pouchSize: 'A' }, // 55.50
        ]);
        expect(service.generateDeliveryMessage(user).freeGift).toBe(false);
      });
    });
  });
});
