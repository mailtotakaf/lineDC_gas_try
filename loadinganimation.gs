function loadinganimation(UID) {

  var options = {
  "method": "post",
  "headers": {
  "Content-Type": "application/json",
  "Authorization": "Bearer " + CHANNEL_ACCESS_TOKEN,
  },
  "payload": JSON.stringify({ // payloadをJSON文字列に変換
    "chatId": UID,
    "loadingSeconds": 15
  }),
  };
 UrlFetchApp.fetch("https://api.line.me/v2/bot/chat/loading/start", options);
}