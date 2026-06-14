/**
 * Generic repository contract. Every concrete repository (Mongo, in-memory, etc.)
 * implements this, so services depend on the abstraction — not on Mongoose.
 * This is the "D" in SOLID: depend on interfaces, not implementations.
 */
export interface IRepository<TEntity, TCreate> {
  findAll(): Promise<TEntity[]>;
  findById(id: string): Promise<TEntity | null>;
  create(data: TCreate): Promise<TEntity>;
}

/**
 * In-memory base implementation — handy for the scaffold and for unit tests
 * before the real datastore is wired in. Concrete repos can extend this or
 * implement IRepository directly against Mongoose.
 */
export abstract class InMemoryRepository<TEntity extends { id: string }, TCreate>
  implements IRepository<TEntity, TCreate>
{
  protected readonly store = new Map<string, TEntity>();

  async findAll(): Promise<TEntity[]> {
    return [...this.store.values()];
  }

  async findById(id: string): Promise<TEntity | null> {
    return this.store.get(id) ?? null;
  }

  abstract create(data: TCreate): Promise<TEntity>;
}
