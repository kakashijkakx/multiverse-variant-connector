import { Variant } from './variant.js';

/**
 * Represents a single universe in the multiverse
 */
export class Universe {
  /**
   * @param {string} name
   */
  constructor(name) {
    this.name = name;
    this.variants = new Map();
    this.stability = Math.random() * 0.4 + 0.6; // 0.6 - 1.0
  }

  /**
   * Find or generate a variant of the given entity in this universe
   * @param {string} entityName
   * @returns {Promise<Variant|null>}
   */
  async findVariant(entityName) {
    if (this.variants.has(entityName)) {
      return this.variants.get(entityName);
    }

    // Simulate discovery delay
    await new Promise((r) => setTimeout(r, 10 + Math.random() * 40));

    // Random chance of existing in this universe
    if (Math.random() > 0.25) {
      const variant = new Variant({
        name: entityName,
        universe: this.name,
        attributes: this.#generateAttributes(entityName)
      });
      this.variants.set(entityName, variant);
      return variant;
    }

    return null;
  }

  /**
   * Generate plausible attributes for a variant
   * @private
   */
  #generateAttributes(name) {
    const base = {
      powerLevel: Math.floor(Math.random() * 100) + 1,
      alignment: ['light', 'dark', 'neutral', 'chaotic'][Math.floor(Math.random() * 4)],
      timelineDrift: Number((Math.random() * 2 - 1).toFixed(3))
    };

    // Fun Easter egg for the creator
    if (name.toLowerCase().includes('kakashi')) {
      base.chakraLevel = Math.floor(Math.random() * 10000) + 5000;
      base.sharingans = Math.random() > 0.5 ? 1 : 2;
    }

    return base;
  }

  toString() {
    return `Universe(${this.name}, stability=${this.stability.toFixed(2)})`;
  }
}
