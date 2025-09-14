function flexmsgconfirm(replyToken,name,gender,birthday) {

  reply_text ={
     "replyToken": replyToken,
     "messages": [   {
      "type": "flex",
      "altText": "応答メッセージ",
      "contents": {
  "type": "bubble",
  "body": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "box",
        "layout": "vertical",
        "contents": []
      },
      {
        "type": "text",
        "text": "登録内容確認",
        "weight": "bold"
      },
      {
        "type": "separator",
        "margin": "md"
      },
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "text",
            "text": "名前",
            "weight": "bold"
          },
          {
            "type": "text",
            "text": name
          }
        ],
        "margin": "md"
      },
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "text",
            "text": "性別",
            "weight": "bold"
          },
          {
            "type": "text",
            "text": gender
          }
        ],
        "margin": "md"
      },
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "text",
            "text": "生年月日",
            "weight": "bold"
          },
          {
            "type": "text",
            "text": birthday
          }
        ],
        "margin": "md"
      },
      {
        "type": "separator"
      },
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "text",
            "text": "上記で登録しますか。"
          }
        ],
        "margin": "md"
      },
      {
        "type": "box",
        "layout": "horizontal",
        "contents": [
          {
            "type": "button",
            "action": {
              "type": "message",
              "label": "はい",
              "text": "はい"
            },
            "style": "primary"
          },
          {
            "type": "button",
            "action": {
              "type": "message",
              "label": "いいえ",
              "text": "いいえ"
            },
            "style": "secondary"
          }
        ],
        "margin": "md"
      }
    ]
  },
  "styles": {
    "footer": {
      "separator": true
    }
  }
}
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