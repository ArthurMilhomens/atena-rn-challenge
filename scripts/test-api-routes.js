/**
 * Script to discover API routes structure
 */

const baseUrls = [
  'http://localhost:3000',
  'http://localhost:3000/api',
];

const routesToTest = [
  '/',
  '/transactions',
  '/api/transactions',
  '/budgets',
  '/api/budgets',
  '/summary',
  '/api/summary',
  '/health',
  '/api/health',
];

async function testRoutes() {
  console.log('🔍 Testing API routes...\n');

  for (const baseUrl of baseUrls) {
    console.log(`\n📡 Base URL: ${baseUrl}`);
    console.log('─'.repeat(50));

    for (const route of routesToTest) {
      const fullUrl = `${baseUrl}${route}`;
      try {
        const response = await fetch(fullUrl, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        const status = response.status;
        const statusText = response.statusText;

        if (status === 200 || status === 201) {
          let data;
          try {
            data = await response.json();
          } catch {
            data = await response.text();
          }
          console.log(`  ✅ ${route.padEnd(20)} → ${status} ${statusText}`);
          if (typeof data === 'object') {
            console.log(`     Response: ${JSON.stringify(data).substring(0, 100)}...`);
          } else {
            console.log(`     Response: ${data.substring(0, 100)}...`);
          }
        } else if (status === 404) {
          console.log(`  ❌ ${route.padEnd(20)} → ${status} ${statusText}`);
        } else {
          const text = await response.text().catch(() => '');
          console.log(`  ⚠️  ${route.padEnd(20)} → ${status} ${statusText}`);
          if (text) console.log(`     ${text.substring(0, 80)}...`);
        }
      } catch (error) {
        console.log(`  ❌ ${route.padEnd(20)} → Error: ${error.message}`);
      }
    }
  }

  console.log('\n\n💡 If all routes return 404, the API might:');
  console.log('   1. Not have these routes implemented yet');
  console.log('   2. Use a different route structure');
  console.log('   3. Require authentication');
  console.log('   4. Need the API to be initialized with data');
}

testRoutes();

