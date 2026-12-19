/**
 * מייצג גרסה בודדת של ישות ביקום ספציפי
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
   * קבל תיאור קצר של הגרסה הזו
   */
  describe() {
    return `${this.name} מתוך ${this.universe} [${Object.keys(this.attributes).length} מאפיינים]`;
  }

  /**
   * שכפל את הגרסה הזו ליקום אחר (יוצר Variant חדש)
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
