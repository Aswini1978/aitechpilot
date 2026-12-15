export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Bot is running!");
    }

    const update = await request.json();

    if (update.message) {
      const chatId = update.message.chat.id;
      const text = update.message.text || "";

      let message = "Welcome to AI Tools and Digital Tips!";

      if (text === "/start") {
        await fetch(
          `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
              reply_markup: {
                inline_keyboard: [[
                  {
                    text: "Visit Sponsor",
                    url: "https://uplcm.com/4/12495303"
                  }
                ]]
              }
            })
          }
        );
      }
    }

    return new Response("OK");
  }
};
