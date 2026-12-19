import { Variant } from './variant.js';
import { Universe } from './universe.js';

/**
 * Core class for connecting variants across universes
 */
export class MultiverseConnector {
  /**
   * @param {Object} options
   * @param {string} [options.originUniverse='Prime'] - Starting universe
   * @param {'strict'|'balanced'|'chaos'} [options.safetyLevel='strict']
   */
  constructor(options = {}) {
    this.originUniverse = options.originUniverse || 'Prime';
    this.safetyLevel = options.safetyLevel || 'strict';
    this.links = new Map();
    this.universes = new Map();

    // Register origin universe
    this.universes.set(this.originUniverse, new Universe(this.originUniverse));
  }

  /**
   * Discover variants of an entity across known universes
   * @param {string} entityName
   * @returns {Promise<Variant[]>}
   */
  async discover(entityName) {
    const variants = [];

    for (const [name, universe] of this.universes) {
      const variant = await universe.findVariant(entityName);
      if (variant) {
        variants.push(variant);
      }
    }

    // Simulate discovering new universes in non-strict mode
    if (this.safetyLevel !== 'strict' && variants.length < 3) {
      const newUniverseName = `Universe-${Math.random().toString(36).slice(2, 7)}`;
      const newUniverse = new Universe(newUniverseName);
      this.universes.set(newUniverseName, newUniverse);
      const extra = await newUniverse.findVariant(entityName);
      if (extra) variants.push(extra);
    }

    return variants;
  }

  /**
   * Create a connection between two variants
   * @param {Variant} a
   * @param {Variant} b
   * @returns {Promise<Object>}
   */
  async connect(a, b) {
    if (this.safetyLevel === 'strict' && a.universe === b.universe) {
      throw new Error('Cannot connect variants from the same universe in strict mode');
    }

    const linkId = `${a.id}<->${b.id}`;
    const link = {
      id: linkId,
      variants: [a, b],
      createdAt: new Date().toISOString(),
      sync: async (attribute) => {
        console.log(`Syncing "${attribute}" between ${a.name} (${a.universe}) and ${b.name} (${b.universe})`);
        // Simulated sync
        b.attributes[attribute] = a.attributes[attribute];
        return true;
      }
    };

    this.links.set(linkId, link);
    return link;
  }

  /**
   * List all active links
   */
  listLinks() {
    return Array.from(this.links.values());
  }
}
