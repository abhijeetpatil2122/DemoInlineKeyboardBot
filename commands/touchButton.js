/*CMD
  command: touchButton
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

/* Command: touchButton */

var message_id = User.getProperty("message_for_editing");

Bot.sendMessage(user.first_name + ", your choice is: " + params);


// Toggle button text
if (params == "setText-on") {
  editKeyboardButtonTitle("THIS IS NEW TEXT 😉", "changedBtn");
  editKeyboardButtonCommand(
    "touchButton setText-off",
    "changedBtn"
  );
}

if (params == "setText-off") {
  editKeyboardButtonTitle(
    "Set text for this button",
    "changedBtn"
  );
  editKeyboardButtonCommand(
    "touchButton setText-on",
    "changedBtn"
  );
}

// Delete button
if (params == "delete") {
  removeKeyboardButton("deletedBtn");
}

// Update keyboard
if (message_id) {
  Bot.editInlineKeyboard(defaultKeyboard, message_id);
} else {
  Bot.editInlineKeyboard(defaultKeyboard);
}
