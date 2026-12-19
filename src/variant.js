/**
 * Represents a single variant of an entity in a specific universe
 */
export class Variant {
  /**
   * @param {Object} data
   * @param {string} data.name
   * @param {string} data.universe
   * @param {Object} [data.attributes={}]
   */
  constructor({ name, universe, attributes = {} }) {
    this.id = `${universe}::${name}::${Math.random().toString(36).slice(2, 9)}`;
    this.name = name;
    this.universe = universe;
    this.attributes = { ...attributes };
    this.createdAt = new Date().toISOString();
  }

  /**
   * Get a summary of this variant
   */
  describe() {
    return `${this.name} from ${this.universe} [${Object.keys(this.attributes).length} attributes]`;
  }

  /**
   * Clone this variant into another universe (creates a new Variant)
   * @param {string} targetUniverse
   */
  cloneTo(targetUniverse) {
    return new Variant({
      name: this.name,
      universe: targetUniverse,
      attributes: { ...this.attributes }
    });
  }
}
