/*CMD
  command: changeButtonText
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 
  answer: *Please send new text for button*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/* Command: changeButtonText */

var message_id = User.getProperty("message_for_editing");

var newTitle = message;

editKeyboardButtonTitle(newTitle, "customBtn");

if (message_id){
  Bot.editInlineKeyboard(defaultKeyboard, message_id);
  Bot.sendMessage(
    "✅ Button text updated to: " + newTitle
  );
} else {
  Bot.sendMessage("❌ Failed to update button. Try again later.");
}
