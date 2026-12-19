import { MultiverseConnector } from '../src/index.js';

async function main() {
  console.log('🌌 Multiverse Variant Connector - Demo\n');

  const connector = new MultiverseConnector({
    originUniverse: 'Prime',
    safetyLevel: 'balanced'
  });

  // Discover variants of Kakashi
  console.log('🔍 Discovering variants of "Kakashi"...');
  const variants = await connector.discover('Kakashi');

  console.log(`Found ${variants.length} variant(s):\n`);
  variants.forEach((v, i) => {
    console.log(`  ${i + 1}. ${v.describe()}`);
    console.log(`     Attributes:`, v.attributes);
  });

  if (variants.length >= 2) {
    console.log('\n🔗 Connecting first two variants...');
    const link = await connector.connect(variants[0], variants[1]);
    console.log(`Link created: ${link.id}`);

    console.log('\n🔄 Syncing chakraLevel...');
    await link.sync('chakraLevel');
  }

  console.log('\n✅ Done.');
}

main().catch(console.error);
