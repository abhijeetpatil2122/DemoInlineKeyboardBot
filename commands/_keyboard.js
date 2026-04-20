/*CMD
  command: /keyboard
  help: show inline keyboard
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: /keyboard */

// Bot Method Keyboard
Bot.sendInlineKeyboard(
  defaultKeyboard,
  "👇 This keyboard is created using <b>Bot.sendInlineKeyboard</b>",
  { on_result: "/onKeyboardSended" }
);


// Api Method Keyboard (Styled + Advanced Buttons)
Api.sendMessage({
  chat_id: chat.chatid,
  text:
    "🎨 <b>Telegram API Inline Buttons Demo</b>\n\n" +
    "Below are examples of modern inline button types.",
  parse_mode: "HTML",
  reply_markup: {
    inline_keyboard: [

      // Styled buttons
      [
        { text: "Primary", callback_data: "style_primary", style: "primary" },
        { text: "Success", callback_data: "style_success", style: "success" },
        { text: "Danger", callback_data: "style_danger", style: "danger" }
      ],

      // Custom emoji button
      [
        {
          text: "Custom Emoji",
          callback_data: "emoji_demo",
          icon_custom_emoji_id: "5368324170671202286"
        }
      ],

      // Web app and copy text
      [
        {
          text: "Open Web App",
          web_app: {
            url: "https://app.bots.business"
          }
        },
        {
          text: "Copy Text",
          copy_text: {
            text: "Hello from Bot!"
          }
        }
      ],

      // Inline query buttons
      [
        {
          text: "Inline [Current Chat]",
          switch_inline_query_current_chat: "demo"
        },
        {
          text: "Inline [Choose Chat]",
          switch_inline_query: "demo"
        }
      ],

      // Advanced inline chooser
      [
        {
          text: "Inline [optional - user, group, channel]",
          switch_inline_query_chosen_chat: {
            query: "demo",
            allow_user_chats: true,
            allow_group_chats: true,
            allow_channel_chats: true
          }
        }
      ]

    ]
  }
});
