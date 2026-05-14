const postgres = require('postgres');
const sql = postgres('postgresql://postgres.ksuihnccvjokjifbcbfj:oir8k5JbYWETvKtE@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres');

async function test() {
  try {
    console.log("Testing connection...");
    const result = await sql`SELECT 1 as result`;
    console.log("Success:", result);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

test();
