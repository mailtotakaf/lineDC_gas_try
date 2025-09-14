
var SS =  SpreadsheetApp.getActiveSpreadsheet(); //このSpreadsheet
var STsheet = SS.getSheetByName("user"); //Spreadsheetのシート名（タブ名）
var logsheet = SS.getSheetByName("log"); //Spreadsheetのシート名（タブ名）
var flexmsg = SS.getSheetByName("flexmsg"); //Spreadsheetのシート名（タブ名）
var setting = SS.getSheetByName("設定"); //Spreadsheetのシート名（タブ名）
var admin = SS.getSheetByName("admin"); //Spreadsheetのシート名（タブ名）

var ID_data = STsheet.getRange(1, 1, STsheet.getLastRow() ).getValues();
var admin_data = admin.getRange(1, 2, admin.getLastRow() ).getValues();
var memberid_data = STsheet.getRange(1, 3, STsheet.getLastRow() ).getValues();

var CHANNEL_ACCESS_TOKEN = setting.getRange(12,3).getValue();
// // Googleドライブの一時フォルダのID
var folderId = setting.getRange(9,3).getValue();

function doPost(request) {
  reply_text ="";
 var currentTime  = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd HH:mm:ss');
  //POSTリクエストをJSONデータにパース
  var receiveJSON = JSON.parse(request.postData.contents);
  var event =  receiveJSON.events[0];
 //送られてきた情報をLOGシートに記載
  logsheet.appendRow([currentTime,event]);

 
 var userId = event.source.userId;

 //2次元配列を1次元配列に変換
 var arrData = Array.prototype.concat.apply([], ID_data);
 var admin_arrData = Array.prototype.concat.apply([], admin_data);
 var memberid_arrData = Array.prototype.concat.apply([], memberid_data);

 //1次元配列に変換した ID_data(A列)の中に、userIdが含まれているかチェック
 var i = arrData.indexOf(userId);
 //s
 Logger.log("event.type: " + event.type);
 Logger.log("i: " + i);
 //e
 if(event.type=="follow" && i==-1  ){
//  if(i==-1){
  k = STsheet.getLastRow()+1
  STsheet.appendRow([userId,currentTime,,,,,,"会員未登録",5]);
  i=k -1
replyToUser(event.replyToken, "あなたのお名前を送信してください。")

  return;
 

//20241027追加　すでに友だちになっていて、会員証の登録をされていない場合に会員証と送った場合
  }else if(event.type==="message"){
    if(event.message.text==="会員証" && i==-1){
      k = STsheet.getLastRow()+1
      STsheet.appendRow([userId,currentTime,,,,,,"会員未登録",5]);
      i=k -1
      replyToUser(event.replyToken, "あなたのお名前を送信してください。")
      return;
      }
  }
////////////

var j=  STsheet.getRange(i+1,8).getValue();

var admin_id = admin_arrData.indexOf(userId);



if(event.type==="message"){

admin_word = setting.getRange(17,3).getDisplayValue();


//管理者登録ワードを入力したとき
if(event.message.text===admin_word){

replyToUser(event.replyToken, "管理者登録が完了しました。")

admin.appendRow([currentTime,userId,"admin"])

//管理者がQRを読み込んだ時
}else if(event.message.text.slice(0, 6)==="【会員番号】" && admin_id!=-1){

replyToUser(event.replyToken, "ポイント付与であればそのまま数字を入力、\n利用であれば-をつけて入力してください。")
admin.getRange(admin_id+1,4).setValue("ポイント入力中");
admin.getRange(admin_id+1,5).setValue(event.message.text.slice(6))

//QRを読み込んだあとのポイントの増減
} else if (admin_id != -1 && Number.isFinite(Number.parseInt(event.message.text))) {

if(admin.getRange(admin_id+1,4).getValue()==="ポイント入力中"){

var member_ID = admin.getRange(admin_id+1,5).getValue();
var member_row = memberid_arrData.indexOf(member_ID);
var member_point = STsheet.getRange(member_row+1,9).getValue()

var todal_pt = Number.parseInt(member_point) + Number.parseInt(event.message.text)

STsheet.getRange(member_row + 1, 9).setValue(todal_pt);

replyToUser(event.replyToken, "ポイント処理が完了しました。\n" + member_ID + "\n" +todal_pt + "pt")
admin.getRange(admin_id+1, 4, 1, 2).clearContent();

//誤った順番で処理されたとき
}else{
  replyToUser(event.replyToken, "QRコードを読み込んで送信してください。")
}


//会員証を押したけど、まだ登録完了していないとき
}else if(event.message.text==="会員証" && j!="登録完了"){

replyToUser(event.replyToken, "お名前を入力してください。")

//会員登録前
}else if(j==="会員未登録"){
replyjson = flexmsg.getRange(5,1).getValue();
flexmsgreplyToUser(event.replyToken,replyjson)
STsheet.getRange(i+1,8).setValue("性別確認中");
STsheet.getRange(i+1,4).setValue(event.message.text);


}else if(j==="性別確認中"){
replyjson = flexmsg.getRange(5,2).getValue();
flexmsgreplyToUser(event.replyToken,replyjson)
STsheet.getRange(i+1,8).setValue("生年月日確認中");
STsheet.getRange(i+1,5).setValue(event.message.text);

//生年月日を手入力の時はこちらを使います
// }else if(j==="生年月日確認中"){
//   replyjson = flexmsg.getRange(5,3).getValue();
// flexmsgreplyToUser(event.replyToken,replyjson)
// STsheet.getRange(i+1,8).setValue("名前確認中");
// STsheet.getRange(i+1,6).setValue(event.message.text);



}else if(j==="登録確認中" && event.message.text==="はい" ){
    var l = i -2;
    var num = ( '00000' + l ).slice(-5);
    //会員番号の頭につける文字列
    var init_string = setting.getRange(3,3).getValue(); 
    //会員番号
    var membership_number = init_string + num;
   
   

   //QRではなく、バーコードを使う場合はこちらを利用してください
    // バーコード生成
    // response = UrlFetchApp.fetch("https://www.webarcode.com/barcode/image.php?code=" +membership_number + "&type=C128B&xres=1&height=100&width=200&font=2&output=png&style=452"); // A列のURL
  
    //  QRコード生成 

    var line_id = setting.getRange(15,3).getValue();
    var encodedLineId = encodeURIComponent(line_id + "/?【会員番号】"  );

    // response = UrlFetchApp.fetch("http://chart.apis.google.com/chart?cht=qr&chs=100x100&chl=https://line.me/R/oaMessage/" + encodedLineId +  membership_number); // A列のURL
    
    //20240415 Google Chart APIによるQRコード生成提供終了に伴いQR code APIに変更
    response = UrlFetchApp.fetch("https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://line.me/R/oaMessage/" + encodedLineId +  membership_number); // A列のURL


    image = response.getBlob().setName(membership_number + ".png"); // B列のファイル名

    // 初期ポイント設定
    var first_point = setting.getRange(20,3).getValue();
    STsheet.getRange(i+1,9).setValue(first_point)


    var folder = DriveApp.getFolderById(folderId);
    var file = folder.createFile(image)
    var fileURL = file.getId()
    STsheet.getRange(i+1,7).setValue('https://drive.google.com/uc?id=' +fileURL);
    var member_info = STsheet.getRange(i+1, 3 , 1, 8).getValues();
    var member_name = member_info[0][1]; 
    var member_qr = member_info[0][4]; 
    var menber_point = member_info[0][6]; 


Registered(event.replyToken,member_name,membership_number,member_qr,menber_point)

STsheet.getRange(i+1,3).setValue(membership_number);
STsheet.getRange(i+1,8).setValue("登録完了");


}else if(j==="登録確認中" && event.message.text==="いいえ" ){
replyToUser(event.replyToken, "あなたのお名前を送信してください。")
STsheet.getRange(i+1,8).setValue("会員未登録");


//会員証ボタンを押したときに会員証を表示させます
}else if(event.message.text==="会員証" && j==="登録完了"){
    var member_info = STsheet.getRange(i+1, 3 , 1, 7).getValues();

    
    var membership_number = member_info[0][0]; 
    var member_name = member_info[0][1]; 
    var member_qr = member_info[0][4]; 
    var menber_point = member_info[0][6]; 


Members_card(event.replyToken,member_name,membership_number,member_qr,menber_point)

}else{
  //話しかけられた時の応答メッセージです。
  replyToUser(event.replyToken, "質問がございましたら、本内容を店舗担当が確認次第ご連絡いたします。少々お待ちください。")
}


}else if(event.type==="postback"){

if(j==="生年月日確認中"){
  var name = STsheet.getRange(i+1,4).getValue();
  var gender = STsheet.getRange(i+1,5).getValue();
  var birthday = event.postback.params.date;

flexmsgconfirm(event.replyToken,name,gender,birthday)
STsheet.getRange(i+1,8).setValue("登録確認中");
STsheet.getRange(i+1,6).setValue(event.postback.params.date);
}





 }else{
replyToUser(event.replyToken, "予期せぬエラーが発生しました。\n再度メニュー画面より操作してください。\n復旧しない場合は一旦本アカウントを一度ブロックし、ブロック解除を実施してください。\nそれでも復旧しない場合は、問い合わせまでご連絡お願いいたします。")
} 

}

