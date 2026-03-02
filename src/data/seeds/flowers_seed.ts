import type { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // DELETES ALL existing entries first.
  await knex('flowers').del();

  await knex('flowers').insert([
    { id: 1, name: 'Hibiscus' },
    { id: 2, name: 'Rose' },
    { id: 3, name: 'Sunflower' },
    { id: 4, name: 'Orchid' },
    { id: 5, name: 'Dandelion' },
    { id: 6, name: 'Morning Glory' },
    { id: 7, name: 'Rafflesia' },
    { id: 8, name: 'Tulip' },
    { id: 9, name: 'Peony' },
    { id: 10, name: 'Lavender' },
    { id: 11, name: 'Petunia' },
    { id: 12, name: 'Marigold' },
    { id: 13, name: 'Jasmine' },
    { id: 14, name: 'Primrose' },
    { id: 15, name: 'Violet' },
    { id: 16, name: 'Cherry Blossom' },
    { id: 17, name: 'Hydrangea' },
    { id: 18, name: 'Bougainvillea' },
    { id: 19, name: 'Camellia' },
    { id: 20, name: 'Daffodil' },
    { id: 21, name: 'Chamomile' },
    { id: 22, name: 'Daisy' },
    { id: 23, name: 'Rosemary' },
    { id: 24, name: 'Lilac' },
    { id: 25, name: 'Bluebell' },
    { id: 26, name: 'Dahlia' },
  ]);
}
