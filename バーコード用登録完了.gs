function bar_Registered(replyToken,name,number,qr,point) {
  reply_text ={
     "replyToken": replyToken,
     "messages": [ 
      {
            "type": "text",
            "text": "会員登録が完了しました。",
        }
      ,
       {
      "type": "flex",
      "altText": "This is a Flex Message",
      "contents":{
  "type": "carousel",
  "contents": [
{
  "type": "bubble",
  "header": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "text",
        "text": "LINEDC会員証",
        "color": "#FFFFFF",
        "gravity": "center",
        "align": "center",
        "offsetTop": "sm"
      },
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "image",
            "url": qr,
            "size": "full",
            "aspectMode": "cover",
            "aspectRatio": "20:10",
            "gravity": "center",
            "flex": 1
          }
        ]
      }
    ],
    "paddingAll": "none",
    "spacing": "md",
    "backgroundColor": "#06C755"
  },
  "body": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "box",
        "layout": "vertical",
        "contents": [
          {
            "type": "box",
            "layout": "vertical",
            "contents": [
              {
                "type": "text",
                "contents": [],
                "size": "xl",
                "wrap": true,
                "text": name,
                "color": "#ffffff",
                "weight": "bold"
              },
              {
                "type": "box",
                "layout": "horizontal",
                "contents": [
                  {
                    "type": "text",
                    "text": "会員番号",
                    "color": "#FFFFFF"
                  },
                  {
                    "type": "text",
                    "text": number,
                    "color": "#FFFFFF"
                  }
                ]
              }
            ],
            "spacing": "sm"
          },
          {
            "type": "box",
            "layout": "horizontal",
            "contents": [
              {
                "type": "text",
                "text": point + "pt",
                "color": "#FFFFFF",
                "size": "xxl",
                "align": "center",
                "weight": "bold"
              }
            ]
          }
        ]
      }
    ],
    "paddingAll": "20px",
    "backgroundColor": "#464F69"
  },
  "footer": {
    "type": "box",
    "layout": "vertical",
    "contents": [
      {
        "type": "text",
        "text": "まっしゅるブラザーズストア",
        "align": "end",
        "size": "xs",
        "color": "#6C757D"
      }
    ]
  }
}
  ]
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