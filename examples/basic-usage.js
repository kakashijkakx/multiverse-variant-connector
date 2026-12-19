import { MultiverseConnector } from '../src/index.js';

async function main() {
  console.log('🌌 מחבר וריאנטים רב-יקומי - הדגמה\n');

  const connector = new MultiverseConnector({
    originUniverse: 'Prime',
    safetyLevel: 'balanced'
  });

  // גילוי וריאנטים של Kakashi
  console.log('🔍 מגלה וריאנטים של "Kakashi"...');
  const variants = await connector.discover('Kakashi');

  console.log(`נמצאו ${variants.length} וריאנטים:\n`);
  variants.forEach((v, i) => {
    console.log(`  ${i + 1}. ${v.describe()}`);
    console.log(`     מאפיינים:`, v.attributes);
  });

  if (variants.length >= 2) {
    console.log('\n🔗 מחבר בין שני הווריאנטים הראשונים...');
    const link = await connector.connect(variants[0], variants[1]);
    console.log(`נוצר קישור: ${link.id}`);

    console.log('\n🔄 מסנכרן chakraLevel...');
    await link.sync('chakraLevel');
  }

  console.log('\n✅ הושלם.');
}

main().catch(console.error);
