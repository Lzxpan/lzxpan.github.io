# MVPlayer 版本歷程

[Windows](#windows) · [Android](#android) · [简体中文](#简体中文) · [English](#english) · [日本語](#日本語)

## Windows

| 版本 | 取得方式 | 變更 |
| --- | --- | --- |
| 1.27.6 R166 | 2027-01-02 [Windows x64 下載](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r166) | 在 MVPlayer 改名後，播放清單和收藏立即更新。同資料夾的影片字幕與歌曲歌詞一併改名。移至資源回收筒省去一般確認，永久刪除仍會詢問。 |
| 1.27.5 R165 | [舊版下載](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r165) | 閱覽 STEP、文件或電子書時，手動開啟影片、音樂或相片，成功後會自動切回播放器。取消或無法開啟時，保留原本的閱覽畫面。 |
| 1.27.4 R164 | [舊版下載](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r164) | 在送出線上 AI 要求前檢查服務地區與使用條件。服務受限時，其他播放和閱讀功能仍可使用。 |
| 1.27.3 R163 | 開發紀錄 | 修正媒體庫的分類與資料夾掃描範圍，讓歌詞辨識及翻譯的模型選項更容易找到。 |

閱讀期間，若播放清單自動輪到影片，播放器仍會等你返回再播放。想立即觀看時，請直接開啟影片。

## Android

| 版本 | 進度 | 變更 |
| --- | --- | --- |
| 1.27.6 R166 | 2027-01-02 取代 R164 提交 Google Play 審查 | 同步更新播放清單、收藏與配對的字幕及歌詞檔名。支援回收的項目交由 Android 確認。從檔案管理員開啟影音或相片時會切換至新檔案。 |
| 1.27.5 R165 | 本機模擬器驗證，未送審 | 從檔案管理員開啟新的影音或相片時，原本的模型、文件或電子書會在新檔開啟成功後收起。 |
| 1.27.4 R164 | 2027-01-01 提交 Google Play 審查 | 修正連續換片時外掛字幕可能無法讀取的問題。送出線上 AI 要求前會檢查使用條件。 |
| 1.27.3 R163 | 內部版本 | 修正六類媒體的掃描範圍，改善四種語言的 AI 模型選擇畫面。 |
| 1.27.2 R162 | 內部版本 | 分開管理商店審查存取權和 Pro 購買紀錄。 |
| 1.27.1 R161 | 內部版本 | 修正背景播放和朗讀服務的啟動與停止時機。 |

Android 的實際供應狀態以 Google Play 為準。Windows 更新不會替手機安裝新版。

## 兩平台早期開發紀錄

這些紀錄整理自原始碼與驗收文件。版本號用來查找變更，沒有列出下載連結的版本不代表曾經公開發行。

| 版本 | 變更 |
| --- | --- |
| 1.27.0 | 恢復影片動態特效及剪輯。 |
| 1.26.4 | 保留批次產生歌詞的回覆，在本機修正異常時間，減少重複送出。 |
| R151 | 播放清單跟著目前歌曲移動。編輯相片可即時預覽並復原上一步。Android 也縮短了本機朗讀段落間的等待。 |
| R146 | 改善批次歌詞及翻譯的費用確認、送出和中斷復原流程。 |
| R142 | 修正暫停朗讀或跳到其他段落時，睡眠定時被重設的問題。 |
| R141 | 保存已完成的批次工作和譯文，分開列出結果未確認的請求。 |
| R140 | 加入可選裝的 Kokoro 本機語音。 |
| R139 | 文件和電子書可用系統語音朗讀，並保留閱讀位置。 |
| R138 | STEP 支援幾何量測，Android 的量測列入 Pro。 |
| R137 | 加入批次同步歌詞、閱讀翻譯，以及跟隨系統語言的選項。 |
| R131 | Android 從閱覽器返回媒體庫時，保留開啟檔案前的分類。 |
| R126 | STEP 基本閱覽免費，改善放大文字時的版面。 |
| R121 | Windows 採單一執行檔，Android 採單一安裝包，保留 STEP 元件替換方式。 |
| R120 | 加入 STEP 模型閱覽、組裝零件與視角控制。 |
| R119 | 掃描時核對檔案內容，Windows 改在背景重新整理文件來源。 |

## 简体中文

Windows 版于 2027 年 1 月 2 日发布。同日，Android 版 R166 取代 R164 提交 Google Play 审核。

**1.27.6 R166 · Windows 和 Android**　在 MVPlayer 中重命名文件后，播放列表和收藏立即更新。匹配的字幕和歌词文件一并重命名。移至回收站时不再重复询问，永久删除仍需确认。Android 可能要求系统授权。

- **Windows**　[1.27.5 R165](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r165) 在手动打开视频、音乐或照片后自动收起模型、文档或电子书。取消或打开失败时保留原页面。R164 增加了在线 AI 服务使用条件检查。R163 修正了媒体库扫描范围和模型选择界面。
- **Android**　R165 只在本地模拟器验证了从文件管理器打开媒体时的切换，未提交 Google Play。1.27.4 R164 于 2027-01-01 提交审核，修正了连续切换视频时的外挂字幕读取问题，并增加了在线 AI 使用条件检查。内部版 R163 改善了媒体扫描和模型选择，R162 分开管理审核和购买权限，R161 修正了后台播放和朗读服务。

## English

**1.27.6 R166 · Windows and Android**

The Windows version was released on 2 January 2027. On the same day, R166 replaced R164 in the Google Play review process for Android.

Rename a file in MVPlayer to update playlists and favorites immediately. Matching subtitle and lyrics files follow the new name. Moving files to the trash no longer triggers an extra prompt. Android may request permission. Permanent deletion still requires confirmation.

- **Windows** · [1.27.5 R165](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r165) brings the player forward when you open a video, song or photo from a model, document or book. If you cancel or the file cannot open, your current page stays on screen. R164 added eligibility checks for online AI services. R163 corrected library scan scope and clarified model selection.
- **Android** · R165 fixes the same transition when you open media from a file manager. It was tested on a local emulator only and has not been submitted to Google Play. Version 1.27.4 R164 was submitted for review on 1 January 2027. It fixes access to external subtitles when switching videos and checks eligibility for online AI services. Earlier internal versions improved library scanning and model selection (R163), separated reviewer access from purchases (R162) and corrected background playback and narration service handling (R161).

## 日本語

2027 年 1 月 2 日に Windows 版を公開しました。同日、Android 版は R164 に代わり R166 を Google Play の審査に提出しました。

**1.27.6 R166 · Windows と Android**　MVPlayer でファイル名を変更するとプレイリストとお気に入りにすぐ反映されます。対応する字幕や歌詞のファイル名も変わります。ごみ箱への移動時は重複した確認を省きました。Android が許可を求める場合があります。完全に削除する前には確認します。

- **Windows**　[1.27.5 R165](https://github.com/Lzxpan/lzxpan.github.io/releases/tag/mvplayer-windows-r165) では、モデルや文書、電子書籍の閲覧中に動画、音楽、写真を開くと、自動でプレーヤーに戻ります。キャンセルした場合や開けなかった場合は、閲覧中の画面を維持します。R164 ではオンライン AI の利用条件を確認するようになり、R163 ではライブラリの検索範囲とモデル選択画面を改善しました。
- **Android**　R165 ではファイル管理アプリから開いたときの画面切り替えを修正しました。ローカルのエミュレーターでのみ確認し、Google Play には提出していません。1.27.4 R164 は 2027 年 1 月 1 日に審査に提出しました。連続して動画を切り替える際の外部字幕の読み込みを修正し、オンライン AI の利用条件の確認を追加しました。内部版では、R163 で検索範囲とモデル選択を改善し、R162 で審査用のアクセスと購入履歴を分離し、R161 でバックグラウンド再生と読み上げサービスを修正しました。
