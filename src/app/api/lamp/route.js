import { getConnection } from '../../../lib/db';

const ESP_IP = 'http://192.168.0.120'; // ganti IP ESP kamu

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const lamp = searchParams.get('lamp');
  const action = searchParams.get('action');

  try {
    await fetch(`${ESP_IP}/${action}${lamp}`);
    const conn = await getConnection();
    await conn.execute('INSERT INTO lamp_logs (lamp_number, action) VALUES (?, ?)', [lamp, action]);
    conn.end();
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ success: false }), { status: 500 });
  }
}
