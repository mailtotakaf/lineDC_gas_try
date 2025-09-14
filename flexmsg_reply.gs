function flexmsgreplyToUser(replyToken,replyjson) {

var flexmsgjson = JSON.parse(replyjson)
  

  reply_text ={
     "replyToken": replyToken,
     "messages": [   {
      "type": "flex",
      "altText": "応答メッセージ",
      "contents": flexmsgjson
}

]
     }


     var options = {
     "method": "post",
     "headers": {
       "Content-Type": "application/json",
       "Authorization": "Bearer " + CHANNEL_ACCESS_TOKEN,
       },
     "payload": JSON.stringify(reply_text)
     };
  UrlFetchApp.fetch("https://api.line.me/v2/bot/message/reply", options); 
}