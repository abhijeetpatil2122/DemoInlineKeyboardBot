/*CMD
  command: @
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

/* Command: @ */

// Default keyboard
var defaultKeyboard = [
  [{ title: "🌐 Go to Google", url: "https://google.com" }],
  [
    { title: "🗑️ Delete this button", command: "touchButton delete", name: "deletedBtn" },
    { title: "✏️ Change text of this button", command: "touchButton setText-on", name: "changedBtn" }
  ],
  [{ title: "🧿 Get random quote", command: "/randomText", name: "randomBtn" }],
  [{ title: "✒️ Set Custom text", command: "changeButtonText", name: "customBtn" }],
  [
    { title: "Show alert on top", command: "/alert top" },
    { title: "Show alert", command: "/alert" }
  ]
];


// helper: edit button title
function editKeyboardButtonTitle(newTitle, buttonName) {
  for (var r in defaultKeyboard) {
    for (var b in defaultKeyboard[r]) {
      var btn = defaultKeyboard[r][b];
      if (btn.name == buttonName) {
        btn.title = newTitle;
        defaultKeyboard[r][b] = btn;
        return;
      }
    }
  }
}

// helper: edit button command
function editKeyboardButtonCommand(newCommand, buttonName) {
  for (var r in defaultKeyboard) {
    for (var b in defaultKeyboard[r]) {
      var btn = defaultKeyboard[r][b];
      if (btn.name == buttonName) {
        btn.command = newCommand;
        defaultKeyboard[r][b] = btn;
        return;
      }
    }
  }
}

//helper: remove button
function removeKeyboardButton(buttonName) {
  var keyboard = [];
  for (var r in defaultKeyboard) {
    var row = [];
    for (var b in defaultKeyboard[r]) {
      var btn = defaultKeyboard[r][b];
      if (btn.name != buttonName) {
        row.push(btn);
      }
    }
    if (row.length > 0) {
      keyboard.push(row);
    }
  }
  defaultKeyboard = keyboard;
}

