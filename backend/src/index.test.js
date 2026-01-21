import { describe, it } from 'node:test';
import assert from 'node:assert';
import { watches } from './data/watches.js';

describe('Backend Data', () => {
  it('should have watches data', () => {
    assert.ok(Array.isArray(watches));
    assert.ok(watches.length > 0);
  });

  it('each watch should have required fields', () => {
    const requiredFields = ['id', 'title', 'brand', 'description', 'image', 'price', 'category', 'specs', 'inStock'];
    
    watches.forEach(watch => {
      requiredFields.forEach(field => {
        assert.ok(watch[field] !== undefined, `Watch ${watch.id} missing field: ${field}`);
      });
    });
  });

  it('should have valid categories', () => {
    const validCategories = ['diving', 'dress', 'sport', 'pilot', 'chronograph'];
    
    watches.forEach(watch => {
      assert.ok(
        validCategories.includes(watch.category),
        `Watch ${watch.id} has invalid category: ${watch.category}`
      );
    });
  });

  it('specs should have required properties', () => {
    const requiredSpecs = ['caseDiameter', 'caseMaterial', 'movement', 'waterResistance', 'strapMaterial'];
    
    watches.forEach(watch => {
      requiredSpecs.forEach(spec => {
        assert.ok(
          watch.specs[spec] !== undefined,
          `Watch ${watch.id} missing spec: ${spec}`
        );
      });
    });
  });

  it('prices should be positive numbers', () => {
    watches.forEach(watch => {
      assert.ok(typeof watch.price === 'number', `Watch ${watch.id} price is not a number`);
      assert.ok(watch.price > 0, `Watch ${watch.id} has invalid price: ${watch.price}`);
    });
  });
});
