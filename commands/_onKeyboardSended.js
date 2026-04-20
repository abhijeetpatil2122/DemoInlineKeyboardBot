/*CMD
  command: /onKeyboardSended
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

/* Command: /onKeyboardSended */

var messageId = options.result.message_id;

User.setProperty("message_for_editing", messageId, "integer");

Bot.sendMessage("Keyboard message ID saved: " + messageId);
