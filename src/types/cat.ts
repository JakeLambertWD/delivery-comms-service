export type PouchSize = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface Cat {
  name: string;
  subscriptionActive: boolean;
  breed: string;
  pouchSize: PouchSize;
}
