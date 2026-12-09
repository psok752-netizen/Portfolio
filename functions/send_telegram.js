export async function onRequestPost(context) {
    try {
        const { request, env } = context;

        // ១. ទាញយក Token និង Chat ID ពី Cloudflare Environment Variables
        const BOT_TOKEN = env.TELEGRAM_BOT_TOKEN;
        const CHAT_ID = env.TELEGRAM_CHAT_ID;

        if (!BOT_TOKEN || !CHAT_ID) {
            return new Response(JSON.stringify({ 
                success: false, 
                message: 'មិនទាន់បានកំណត់ BOT_TOKEN ឬ CHAT_ID នៅលើ Cloudflare ទេ' 
            }), { status: 500, headers: { 'Content-Type': 'application/json' } });
        }

        // ២. ទទួលទិន្នន័យពី Form
        const data = await request.json();
        const name = data.name || 'មិនបញ្ជាក់';
        const contact = data.contact || 'មិនបញ្ជាក់';
        const subject = data.subject || 'គ្មានប្រធានបទ';
        const message = data.message || 'គ្មានខ្លឹមសារ';

        // ៣. រៀបចំទម្រង់សារ
        const escapeHtml = (value) => String(value)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;');

        const text = `📩 <b>មានសារថ្មីពីគេហទំព័រ Portfolio!</b>\n\n` +
                     `👤 <b>ឈ្មោះ៖</b> ${escapeHtml(name)}\n` +
                     `📞 <b>ទំនាក់ទំនង៖</b> ${escapeHtml(contact)}\n` +
                     `📌 <b>ប្រធានបទ៖</b> ${escapeHtml(subject)}\n` +
                     `💬 <b>ខ្លឹមសារ៖</b>\n${escapeHtml(message)}`;

        // ៤. ផ្ញើទៅកាន់ Telegram API
        const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
        const response = await fetch(telegramUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: 'HTML'
            })
        });

        if (response.ok) {
            return new Response(JSON.stringify({ success: true }), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json',
                    'Cache-Control': 'no-store'
                }
            });
        } else {
            const telegramResult = await response.text();
            return new Response(JSON.stringify({
                success: false,
                message: `Telegram API Error (${response.status})`,
                details: telegramResult
            }), {
                status: 500,
                headers: {
                    'Content-Type': 'application/json',
                    'Cache-Control': 'no-store'
                }
            });
        }
    } catch (err) {
        return new Response(JSON.stringify({ success: false, message: err.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
