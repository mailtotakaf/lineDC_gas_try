function foldercreate() {
 var folder_check = setting.getRange(5,3).getValue();
 if(folder_check !==""){
 Browser.msgBox("すでにフォルダーが設定されております。ご確認ください。");
 return
}

  var folder = DriveApp.createFolder("LINE会員証")
  folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  
  setting.getRange(8,3).setValue("https://drive.google.com/drive/u/0/folders/" + folder.getId());
  setting.getRange(9,3).setValue(folder.getId());


 Browser.msgBox("フォルダーが作成されました。C8セルに記載されているフォルダ内にQRコードが保存されていきます。\\n※このフォルダは「このリンクを知っているインターネット上の全員が閲覧できます」で作成されておりますので、重要なファイルは保存しないでください。");

  }