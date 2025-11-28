/**
 * Simple script to test API connection
 * Run with: node scripts/test-api.js
 */

const API_URLS = [
  'http://localhost:3000/api',
  'http://localhost:3000',
];

async function testApi() {
  console.log('Testing API connection...\n');

  for (const baseUrl of API_URLS) {
    console.log(`\n🔍 Testing base URL: ${baseUrl}`);
    
    // Test 1: GET /transactions
    try {
      console.log(`  Test: GET ${baseUrl}/transactions`);
      const response = await fetch(`${baseUrl}/transactions`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log(`  ✅ Success! Status: ${response.status}`);
        console.log(`  Response:`, JSON.stringify(data, null, 2).substring(0, 200) + '...');
        console.log(`\n  ✨ Working URL found: ${baseUrl}`);
        return baseUrl;
      } else {
        console.log(`  ⚠️  HTTP ${response.status} - ${response.statusText}`);
        const text = await response.text();
        if (text) console.log(`  Response: ${text.substring(0, 100)}`);
      }
    } catch (error) {
      console.log(`  ❌ Connection failed: ${error.message}`);
    }

    // Test 2: GET root
    try {
      console.log(`  Test: GET ${baseUrl}/`);
      const response = await fetch(`${baseUrl}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      console.log(`  Status: ${response.status} - ${response.statusText}`);
    } catch (error) {
      console.log(`  Root endpoint failed: ${error.message}`);
    }
  }

  console.log('\n\n💡 Troubleshooting:');
  console.log('  1. Make sure the API Docker container is running');
  console.log('  2. Check if the port 3000 is correctly mapped');
  console.log('  3. Verify the API is accessible: docker ps');
  console.log('  4. Check API logs: docker logs <container-name>');
  console.log('  5. Ensure CORS is enabled for localhost');
}

testApi();

