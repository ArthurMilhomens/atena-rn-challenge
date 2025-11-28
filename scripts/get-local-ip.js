/**
 * Script to help find your local IP address for device testing
 * Run with: node scripts/get-local-ip.js
 */

const os = require('os');

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  const ips = [];

  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip internal (loopback) and non-IPv4 addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push({
          interface: name,
          address: iface.address,
        });
      }
    }
  }

  return ips;
}

console.log('🔍 Local IP Addresses:\n');
const ips = getLocalIP();

if (ips.length === 0) {
  console.log('❌ No local IP addresses found');
} else {
  ips.forEach((ip, index) => {
    console.log(`${index + 1}. ${ip.interface}: ${ip.address}`);
  });

  // Suggest the most likely one (usually WiFi)
  const wifiIP = ips.find(ip => 
    ip.interface.toLowerCase().includes('wi-fi') || 
    ip.interface.toLowerCase().includes('wlan') ||
    ip.interface.toLowerCase().includes('wireless')
  ) || ips[0];

  console.log(`\n💡 Suggested IP for device testing: ${wifiIP.address}`);
  console.log(`\n📝 Add this to your .env file:`);
  console.log(`   EXPO_PUBLIC_API_HOST=${wifiIP.address}`);
  console.log(`\n🧪 Test the API connection:`);
  console.log(`   curl http://${wifiIP.address}:3000/api/api/transactions`);
}

