// スクリプトプロパティから定数を取得
const Setting_sheet = SS.getSheetByName("setting")
const Dify = SS.getSheetByName("Difyログ")
const DIFY_API_KEY              = Setting_sheet.getRange(4,3).getValue();
const DIFY_API_ENDPOINT         = Setting_sheet.getRange(5,3).getValue();


/**
 * テキストメッセージを受け取り、Dify に問い合わせて返信
 */
function handleTextMessage(event) {
  const userMessage    = event.message.text;
  const replyToken     = event.replyToken;
  const userId         = event.source.userId;
  const conversationId = '';  // 必要であれば会話IDを管理してセット

  loadinganimation(userId)

  const difyResponse = callDifyAPI(userMessage, conversationId, userId);
  if (!difyResponse) {
    replyToUser(replyToken, '申し訳ありません。現在応答を取得できませんでした。');
    return;
  }
  replyToUser(replyToken, difyResponse);
  Dify.appendRow([new Date(),userId,userMessage,difyResponse])
}

/**
 * Dify API を呼び出して応答テキストを返す
 * ※ response_mode は省略（デフォルト一括取得）
 */
function callDifyAPI(queryText, conversationId, userId) {
  const payload = {
    inputs: {},
    query: queryText,
    // response_mode は省略
    conversation_id: conversationId,
    user: userId,
    files: []
  };
  const options = {
    method:            'post',
    contentType:       'application/json',
    headers:           { 'Authorization': 'Bearer ' + DIFY_API_KEY },
    payload:           JSON.stringify(payload),
    muteHttpExceptions: true
  };

  let res, code, text;
  try {
    res  = UrlFetchApp.fetch(DIFY_API_ENDPOINT, options);
    code = res.getResponseCode();
    text = res.getContentText();
  } catch (err) {
    // ネットワークエラー等もログ
    logErrorToActiveSheet(new Date(), 'FETCH_ERROR', err.toString(), queryText, conversationId, userId);
    return null;
  }

  if (code !== 200) {
    logErrorToActiveSheet(new Date(), code, text, queryText, conversationId, userId);
    return null;
  }

  let json;
  try {
    json = JSON.parse(text);
  } catch (err) {
    logErrorToActiveSheet(new Date(), 'PARSE_ERROR', text, queryText, conversationId, userId);
    return null;
  }

  // 応答の取り出し（Dify の実際のレスポンス形式に合わせて調整してください）
  if (json.choices && json.choices[0] && json.choices[0].message) {
    return json.choices[0].message.text;
  }
  return json.answer || json.reply || '';
}

/**
 * アクティブなスプレッドシートの "DifyErrors" シートにログを書き込む
 */
function logErrorToActiveSheet(timestamp, statusCode, errorText, query, conversationId, userId) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('DifyErrors');

      sheet.appendRow(['Timestamp', 'UserID','StatusCode', 'ErrorText', 'Query', 'ConversationID' ]);

  } catch (err) {
    console.error('Error logging to active sheet:', err);
  }
}
