/*CMD
  command: /alert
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

/* Command: /alert */

var showAlert = (params != "top");

Api.answerCallbackQuery({
  callback_query_id: tgUpdate.callback_query.id,
  text: "Hello, user! This is my alert!",
  show_alert: showAlert
});
