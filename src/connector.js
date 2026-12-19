import { Variant } from './variant.js';
import { Universe } from './universe.js';

/**
 * המחלקה המרכזית לחיבור גרסאות בין יקומים
 */
export class MultiverseConnector {
  /**
   * @param {Object} options
   * @param {string} [options.originUniverse='Prime'] - יקום המוצא
   * @param {'strict'|'balanced'|'chaos'} [options.safetyLevel='strict']
   */
  constructor(options = {}) {
    this.originUniverse = options.originUniverse || 'Prime';
    this.safetyLevel = options.safetyLevel || 'strict';
    this.links = new Map();
    this.universes = new Map();

    // רישום יקום המוצא
    this.universes.set(this.originUniverse, new Universe(this.originUniverse));
  }

  /**
   * גלה גרסאות של ישות ביקומים הידועים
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

    // סימולציה של גילוי יקומים חדשים במצב לא-מחמיר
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
   * צור חיבור בין שתי גרסאות
   * @param {Variant} a
   * @param {Variant} b
   * @returns {Promise<Object>}
   */
  async connect(a, b) {
    if (this.safetyLevel === 'strict' && a.universe === b.universe) {
      throw new Error('לא ניתן לחבר גרסאות מאותו יקום במצב מחמיר');
    }

    const linkId = `${a.id}<->${b.id}`;
    const link = {
      id: linkId,
      variants: [a, b],
      createdAt: new Date().toISOString(),
      sync: async (attribute) => {
        console.log(`מסנכרן "${attribute}" בין ${a.name} (${a.universe}) לבין ${b.name} (${b.universe})`);
        // סנכרון מדומה
        b.attributes[attribute] = a.attributes[attribute];
        return true;
      }
    };

    this.links.set(linkId, link);
    return link;
  }

  /**
   * הצג את כל הקישורים הפעילים
   */
  listLinks() {
    return Array.from(this.links.values());
  }
}
