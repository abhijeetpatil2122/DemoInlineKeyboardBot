/*CMD
  command: /randomText
  help: 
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

/* Command: /randomText */

var quotesArr = [
  { author: "Mark Twain", text: "The first half of life consists of the capacity to enjoy without the chance." },
  { author: "Seneca", text: "While we are postponing, life speeds by." },
  { author: "Aristotle", text: "The roots of education are bitter, but the fruit is sweet." },
  { author: "Oscar Wilde", text: "Always forgive your enemies; nothing annoys them so much." }
];

var message_id = User.getProperty("message_for_editing");

var randomIndex = Libs.Random.randomInt(0, quotesArr.length - 1);

var quote = quotesArr[randomIndex];

Bot.editMessage(quote.text, message_id);

editKeyboardButtonTitle(
  'Quote by "' + quote.author + '"',
  "randomBtn"
);

Bot.editInlineKeyboard(defaultKeyboard, message_id);
