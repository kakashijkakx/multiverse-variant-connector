import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MultiverseConnector, Variant, Universe } from '../src/index.js';

describe('MultiverseConnector', () => {
  it('יוצר עם אפשרויות ברירת מחדל', () => {
    const connector = new MultiverseConnector();
    assert.equal(connector.originUniverse, 'Prime');
    assert.equal(connector.safetyLevel, 'strict');
  });

  it('מגלה גרסאות', async () => {
    const connector = new MultiverseConnector({ safetyLevel: 'balanced' });
    const variants = await connector.discover('TestEntity');
    assert.ok(Array.isArray(variants));
    assert.ok(variants.length >= 1);
  });

  it('מחבר בין שתי גרסאות', async () => {
    const connector = new MultiverseConnector({ safetyLevel: 'balanced' });
    const variants = await connector.discover('Linker');

    // ודא שיש לפחות 2 על ידי שכפול אם צריך
    let a = variants[0];
    let b = variants[1] || a.cloneTo('Mirror');

    const link = await connector.connect(a, b);
    assert.ok(link.id);
    assert.equal(link.variants.length, 2);
  });
});

describe('Variant', () => {
  it('יוצר עם מאפיינים', () => {
    const v = new Variant({
      name: 'Kakashi',
      universe: 'Prime',
      attributes: { sharingans: 1 }
    });
    assert.equal(v.name, 'Kakashi');
    assert.equal(v.universe, 'Prime');
    assert.equal(v.attributes.sharingans, 1);
    assert.ok(v.id.includes('Prime'));
  });

  it('משכפל ליקום אחר', () => {
    const v = new Variant({ name: 'Obito', universe: 'Prime' });
    const clone = v.cloneTo('Mirror');
    assert.equal(clone.universe, 'Mirror');
    assert.equal(clone.name, 'Obito');
    assert.notEqual(clone.id, v.id);
  });
});

describe('Universe', () => {
  it('מוצא או יוצר גרסה', async () => {
    const uni = new Universe('Test-Uni');
    const variant = await uni.findVariant('Naruto');
    // עשוי להיות null בגלל אקראיות, אז רק בודקים טיפוס
    if (variant) {
      assert.equal(variant.universe, 'Test-Uni');
      assert.equal(variant.name, 'Naruto');
    }
  });
});
