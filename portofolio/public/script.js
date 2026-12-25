const translations = {
  id: {
    locale: "id-ID",
    title: "KY-DEV APK Share — Bagikan APK dengan mudah",
    description: "Unggah APK dan bagikan tautan unduh dengan KY-DEV APK Share.",
    homeLabel: "KY-DEV APK Share, beranda",
    ownerOnly: "AKSES KHUSUS PEMILIK",
    ownerGateTitle: "Unggah khusus pemilik",
    ownerGateDescription: "Masuk dengan kunci rahasia pemilik untuk mengunggah APK.",
    ownerKey: "Kunci pemilik",
    ownerKeyPlaceholder: "Masukkan kunci rahasia",
    ownerLogin: "Masuk",
    ownerSessionActive: "Sesi pemilik aktif",
    ownerLogout: "Keluar",
    ownerLoginFailed: "Kunci pemilik tidak benar.",
    ownerLoginLimited: "Terlalu banyak percobaan. Coba lagi dalam 15 menit.",
    ownerLoginUnavailable: "Login pemilik belum aktif. Atur UPLOAD_TOKEN di environment variables Netlify.",
    ownerSessionExpired: "Sesi berakhir. Masuk lagi untuk mengunggah.",
    languageLabel: "Pilih bahasa",
    howLink: "Cara kerja",
    heroEyebrow: "BERBAGI APLIKASI ANDROID",
    headlineFirst: "APK kamu.",
    headlineSecond: "Satu link.",
    headlineThird: "Langsung dibagi.",
    heroDescription: "Unggah file APK, dapatkan tautan unduh, lalu bagikan ke siapa saja. Simpel, cepat, tanpa ribet.",
    heroStatus: "Tautan unduh siap dibagikan",
    transferLabel: "KY-DEV / TRANSFER",
    uploadTitle: "Bagikan aplikasi",
    apkOnly: "HANYA APK",
    dropTitle: "Tarik file APK ke sini",
    or: "atau",
    browse: "pilih dari perangkat",
    fileHint: "Format .APK · Maksimum {size}",
    removeFile: "Hapus file pilihan",
    uploadKey: "Kunci upload",
    keyPlaceholder: "Masukkan kunci dari pemilik situs",
    keyHint: "Kunci ini hanya untuk mengunggah, tidak dibutuhkan untuk mengunduh.",
    progressUpload: "Mengunggah APK…",
    cancelUpload: "Batalkan upload",
    uploadButton: "Unggah & buat link",
    resultTitle: "Link siap dibagikan",
    resultDescription: "APK sudah tersimpan di penyimpanan cloud.",
    shareLinkLabel: "Link untuk dibagikan",
    copyLink: "Salin link",
    openDownload: "Buka halaman download",
    securityNote: "Unduh dan instal APK hanya dari sumber yang kamu percaya.",
    heroIndex: "BAGIKAN APLIKASIMU",
    howEyebrow: "SESEDERHANA ITU",
    howTitleFirst: "Dari file ke",
    howTitleSecond: "tautan.",
    stepOneTitle: "Masuk sebagai pemilik",
    stepOneDescription: "Masukkan kunci rahasia untuk membuka akses unggah.",
    stepTwoTitle: "Unggah APK",
    stepTwoDescription: "APK diunggah langsung ke penyimpanan cloud yang privat.",
    stepThreeTitle: "Bagikan link",
    stepThreeDescription: "Salin halaman download dan kirim ke teman atau tim kamu.",
    privacyTitle: "File kamu, link kamu.",
    privacyDescription: "File hanya bisa diunduh lewat link unik yang dibuat setelah upload.",
    downloadEyebrow: "FILE SIAP DIUNDUH",
    loadingFile: "Memuat file…",
    loadingDescription: "Sedang mengambil informasi file.",
    downloadButton: "Unduh APK",
    downloadWarning: "Instal aplikasi hanya jika kamu mempercayai sumber dan pembuatnya. Android mungkin meminta izin untuk memasang aplikasi dari sumber ini.",
    uploadedInfo: "{size} · Diunggah {date}",
    invalidExtension: "Pilih file dengan ekstensi .apk.",
    fileTooLarge: "Ukuran file melewati batas {size}.",
    keyRequired: "Masukkan kunci upload dari pemilik situs.",
    emptyFile: "File APK tidak boleh kosong.",
    responseError: "Server mengirim respons yang tidak dapat dibaca.",
    uploadFailed: "Upload gagal. Coba lagi.",
    networkError: "Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.",
    uploadCancelled: "Upload dibatalkan.",
    copied: "Tersalin!",
    copyManual: "Link dipilih. Salin secara manual dengan Ctrl+C.",
    uploadDisabled: "Upload belum diaktifkan. Pemilik situs perlu mengatur UPLOAD_TOKEN di server.",
    serverUnavailable: "Server tidak dapat dijangkau.",
    serverFileRequired: "Buka situs yang sudah di-deploy untuk mengakses file dan tautan unduh.",
    invalidShare: "ID file pada tautan ini tidak dikenali.",
    fileUnavailable: "File tidak tersedia",
    fileMissing: "File tidak ditemukan.",
    loadFailed: "Gagal mengambil informasi file.",
    linkHelp: "Periksa kembali tautan atau hubungi orang yang membagikannya.",
    errorUnauthorized: "Kunci upload salah atau tidak valid.",
    errorUploadDisabled: "Upload belum diaktifkan oleh pemilik situs.",
    errorTooLarge: "Ukuran APK melewati batas upload.",
    errorInvalidApk: "File tidak dikenali sebagai APK yang valid.",
    errorEmpty: "File APK tidak boleh kosong.",
    errorType: "Hanya file .apk yang dapat diunggah.",
    errorName: "Nama file tidak valid."
  },
  en: {
    locale: "en-US",
    title: "KY-DEV APK Share — Share APKs easily",
    description: "Upload APK files and share download links with KY-DEV APK Share.",
    homeLabel: "KY-DEV APK Share, home",
    ownerOnly: "OWNER ACCESS ONLY",
    ownerGateTitle: "Uploads are for the owner",
    ownerGateDescription: "Sign in with the owner's private key to upload APKs.",
    ownerKey: "Owner key",
    ownerKeyPlaceholder: "Enter the private key",
    ownerLogin: "Sign in",
    ownerSessionActive: "Owner session active",
    ownerLogout: "Sign out",
    ownerLoginFailed: "The owner key is incorrect.",
    ownerLoginLimited: "Too many attempts. Try again in 15 minutes.",
    ownerLoginUnavailable: "Owner login is unavailable. Set UPLOAD_TOKEN in Netlify environment variables.",
    ownerSessionExpired: "Your session expired. Sign in again to upload.",
    languageLabel: "Choose language",
    howLink: "How it works",
    heroEyebrow: "ANDROID APP DISTRIBUTION",
    headlineFirst: "Your APK.",
    headlineSecond: "One link.",
    headlineThird: "Ready to share.",
    heroDescription: "Upload an APK, get a download link, and share it with anyone. Simple, fast, no hassle.",
    heroStatus: "Your download link is ready to share",
    transferLabel: "KY-DEV / TRANSFER",
    uploadTitle: "Share an app",
    apkOnly: "APK ONLY",
    dropTitle: "Drop your APK here",
    or: "or",
    browse: "browse your device",
    fileHint: ".APK format · Maximum {size}",
    removeFile: "Remove selected file",
    uploadKey: "Upload key",
    keyPlaceholder: "Enter the key from the site owner",
    keyHint: "This key is only needed to upload, not to download.",
    progressUpload: "Uploading APK…",
    cancelUpload: "Cancel upload",
    uploadButton: "Upload & get a link",
    resultTitle: "Your link is ready",
    resultDescription: "Your APK is stored in private cloud storage.",
    shareLinkLabel: "Shareable link",
    copyLink: "Copy link",
    openDownload: "Open download page",
    securityNote: "Only download and install APKs from sources you trust.",
    heroIndex: "SHARE YOUR BUILD",
    howEyebrow: "THAT'S ALL IT TAKES",
    howTitleFirst: "From file to",
    howTitleSecond: "share link.",
    stepOneTitle: "Sign in as owner",
    stepOneDescription: "Enter the private key to unlock upload access.",
    stepTwoTitle: "Upload your APK",
    stepTwoDescription: "The APK uploads directly to private cloud storage.",
    stepThreeTitle: "Share the link",
    stepThreeDescription: "Copy the download page and send it to your friends or team.",
    privacyTitle: "Your file, your link.",
    privacyDescription: "Files can only be downloaded through the unique link created after upload.",
    downloadEyebrow: "FILE READY TO DOWNLOAD",
    loadingFile: "Loading file…",
    loadingDescription: "Getting file information.",
    downloadButton: "Download APK",
    downloadWarning: "Only install apps from sources and developers you trust. Android may ask you to allow installs from this source.",
    uploadedInfo: "{size} · Uploaded {date}",
    invalidExtension: "Choose a file with the .apk extension.",
    fileTooLarge: "The file exceeds the {size} size limit.",
    keyRequired: "Enter the upload key from the site owner.",
    emptyFile: "The APK file cannot be empty.",
    responseError: "The server returned an unreadable response.",
    uploadFailed: "Upload failed. Please try again.",
    networkError: "Could not connect to the server. Check your connection and try again.",
    uploadCancelled: "Upload cancelled.",
    copied: "Copied!",
    copyManual: "The link is selected. Copy it manually with Ctrl+C.",
    uploadDisabled: "Uploads are disabled. The site owner needs to set UPLOAD_TOKEN on the server.",
    serverUnavailable: "The server could not be reached.",
    serverFileRequired: "Open the deployed site to access files and download links.",
    invalidShare: "This file ID is not valid.",
    fileUnavailable: "File unavailable",
    fileMissing: "File not found.",
    loadFailed: "Could not load file information.",
    linkHelp: "Check the link or contact the person who shared it.",
    errorUnauthorized: "The upload key is incorrect or invalid.",
    errorUploadDisabled: "Uploads have not been enabled by the site owner.",
    errorTooLarge: "The APK exceeds the upload size limit.",
    errorInvalidApk: "This file does not look like a valid APK.",
    errorEmpty: "The APK file cannot be empty.",
    errorType: "Only .apk files can be uploaded.",
    errorName: "The file name is invalid."
  },
  ms: {
    locale: "ms-MY",
    title: "KY-DEV APK Share — Kongsi APK dengan mudah",
    description: "Muat naik APK dan kongsi pautan muat turun dengan KY-DEV APK Share.",
    homeLabel: "KY-DEV APK Share, laman utama",
    ownerOnly: "AKSES PEMILIK SAHAJA",
    ownerGateTitle: "Muat naik untuk pemilik sahaja",
    ownerGateDescription: "Log masuk dengan kunci peribadi pemilik untuk memuat naik APK.",
    ownerKey: "Kunci pemilik",
    ownerKeyPlaceholder: "Masukkan kunci peribadi",
    ownerLogin: "Log masuk",
    ownerSessionActive: "Sesi pemilik aktif",
    ownerLogout: "Log keluar",
    ownerLoginFailed: "Kunci pemilik tidak betul.",
    ownerLoginLimited: "Terlalu banyak percubaan. Cuba lagi dalam 15 minit.",
    ownerLoginUnavailable: "Log masuk pemilik tidak tersedia. Tetapkan UPLOAD_TOKEN dalam environment variables Netlify.",
    ownerSessionExpired: "Sesi tamat. Log masuk semula untuk memuat naik.",
    languageLabel: "Pilih bahasa",
    howLink: "Cara penggunaan",
    heroEyebrow: "EDARAN APLIKASI ANDROID",
    headlineFirst: "APK anda.",
    headlineSecond: "Satu pautan.",
    headlineThird: "Sedia dikongsi.",
    heroDescription: "Muat naik fail APK, dapatkan pautan muat turun, kemudian kongsikannya dengan sesiapa sahaja. Mudah, pantas, tanpa kerumitan.",
    heroStatus: "Pautan muat turun sedia dikongsi",
    transferLabel: "KY-DEV / PEMINDAHAN",
    uploadTitle: "Kongsi aplikasi",
    apkOnly: "APK SAHAJA",
    dropTitle: "Letakkan fail APK di sini",
    or: "atau",
    browse: "pilih daripada peranti",
    fileHint: "Format .APK · Maksimum {size}",
    removeFile: "Buang fail yang dipilih",
    uploadKey: "Kunci muat naik",
    keyPlaceholder: "Masukkan kunci daripada pemilik laman",
    keyHint: "Kunci ini hanya untuk muat naik, bukan untuk muat turun.",
    progressUpload: "Memuat naik APK…",
    cancelUpload: "Batalkan muat naik",
    uploadButton: "Muat naik & dapatkan pautan",
    resultTitle: "Pautan sedia dikongsi",
    resultDescription: "APK disimpan dalam storan awan peribadi.",
    shareLinkLabel: "Pautan untuk dikongsi",
    copyLink: "Salin pautan",
    openDownload: "Buka halaman muat turun",
    securityNote: "Muat turun dan pasang APK hanya daripada sumber yang anda percayai.",
    heroIndex: "KONGSI APLIKASI ANDA",
    howEyebrow: "SEMUDAH ITU",
    howTitleFirst: "Daripada fail ke",
    howTitleSecond: "pautan.",
    stepOneTitle: "Log masuk sebagai pemilik",
    stepOneDescription: "Masukkan kunci peribadi untuk membuka akses muat naik.",
    stepTwoTitle: "Muat naik APK",
    stepTwoDescription: "APK dimuat naik terus ke storan awan peribadi.",
    stepThreeTitle: "Kongsi pautan",
    stepThreeDescription: "Salin halaman muat turun dan hantar kepada rakan atau pasukan anda.",
    privacyTitle: "Fail anda, pautan anda.",
    privacyDescription: "Fail hanya boleh dimuat turun melalui pautan unik selepas muat naik.",
    downloadEyebrow: "FAIL SEDIA DIMUAT TURUN",
    loadingFile: "Memuatkan fail…",
    loadingDescription: "Sedang mendapatkan maklumat fail.",
    downloadButton: "Muat turun APK",
    downloadWarning: "Pasang aplikasi hanya daripada sumber dan pembangun yang anda percayai. Android mungkin meminta kebenaran untuk memasang daripada sumber ini.",
    uploadedInfo: "{size} · Dimuat naik {date}",
    invalidExtension: "Pilih fail dengan sambungan .apk.",
    fileTooLarge: "Saiz fail melebihi had {size}.",
    keyRequired: "Masukkan kunci muat naik daripada pemilik laman.",
    emptyFile: "Fail APK tidak boleh kosong.",
    responseError: "Pelayan memberikan respons yang tidak dapat dibaca.",
    uploadFailed: "Muat naik gagal. Sila cuba lagi.",
    networkError: "Tidak dapat menyambung ke pelayan. Semak sambungan dan cuba lagi.",
    uploadCancelled: "Muat naik dibatalkan.",
    copied: "Disalin!",
    copyManual: "Pautan telah dipilih. Salin secara manual dengan Ctrl+C.",
    uploadDisabled: "Muat naik belum diaktifkan. Pemilik perlu menetapkan UPLOAD_TOKEN pada pelayan.",
    serverUnavailable: "Pelayan tidak dapat dicapai.",
    serverFileRequired: "Buka laman yang telah diterbitkan untuk mengakses fail dan pautan muat turun.",
    invalidShare: "ID fail pada pautan ini tidak sah.",
    fileUnavailable: "Fail tidak tersedia",
    fileMissing: "Fail tidak ditemukan.",
    loadFailed: "Tidak dapat memuatkan maklumat fail.",
    linkHelp: "Semak pautan atau hubungi orang yang berkongsinya.",
    errorUnauthorized: "Kunci muat naik salah atau tidak sah.",
    errorUploadDisabled: "Pemilik laman belum mengaktifkan muat naik.",
    errorTooLarge: "APK melebihi had saiz muat naik.",
    errorInvalidApk: "Fail ini bukan APK yang sah.",
    errorEmpty: "Fail APK tidak boleh kosong.",
    errorType: "Hanya fail .apk boleh dimuat naik.",
    errorName: "Nama fail tidak sah."
  },
  ja: {
    locale: "ja-JP",
    title: "KY-DEV APK Share — APKを簡単に共有",
    description: "APKをアップロードして、ダウンロードリンクを共有できます。",
    homeLabel: "KY-DEV APK Share、ホーム",
    ownerOnly: "管理者専用アクセス",
    ownerGateTitle: "アップロードは管理者専用です",
    ownerGateDescription: "管理者の秘密鍵でログインするとAPKをアップロードできます。",
    ownerKey: "管理者キー",
    ownerKeyPlaceholder: "秘密鍵を入力",
    ownerLogin: "ログイン",
    ownerSessionActive: "管理者セッション有効",
    ownerLogout: "ログアウト",
    ownerLoginFailed: "管理者キーが正しくありません。",
    ownerLoginLimited: "試行回数が多すぎます。15分後に再試行してください。",
    ownerLoginUnavailable: "所有者ログインを利用できません。Netlifyの環境変数にUPLOAD_TOKENを設定してください。",
    ownerSessionExpired: "セッションの期限が切れました。再ログインしてください。",
    languageLabel: "言語を選択",
    howLink: "使い方",
    heroEyebrow: "Androidアプリの配布",
    headlineFirst: "あなたのAPK。",
    headlineSecond: "リンクはひとつ。",
    headlineThird: "すぐに共有。",
    heroDescription: "APKをアップロードしてリンクを作成。誰とでも簡単に共有できます。",
    heroStatus: "ダウンロードリンクを共有できます",
    transferLabel: "KY-DEV / 転送",
    uploadTitle: "アプリを共有",
    apkOnly: "APKのみ",
    dropTitle: "APKファイルをここにドロップ",
    or: "または",
    browse: "端末から選択",
    fileHint: ".APK形式 · 最大{size}",
    removeFile: "選択したファイルを削除",
    uploadKey: "アップロードキー",
    keyPlaceholder: "サイト管理者から受け取ったキーを入力",
    keyHint: "キーはアップロード時のみ必要です。ダウンロードには不要です。",
    progressUpload: "APKをアップロード中…",
    cancelUpload: "アップロードをキャンセル",
    uploadButton: "アップロードしてリンクを作成",
    resultTitle: "共有リンクの準備完了",
    resultDescription: "APKは非公開クラウドストレージに保存されています。",
    shareLinkLabel: "共有リンク",
    copyLink: "リンクをコピー",
    openDownload: "ダウンロードページを開く",
    securityNote: "信頼できる提供元のAPKのみをダウンロードしてインストールしてください。",
    heroIndex: "ビルドを共有",
    howEyebrow: "かんたん3ステップ",
    howTitleFirst: "ファイルから",
    howTitleSecond: "リンクへ。",
    stepOneTitle: "管理者としてログイン",
    stepOneDescription: "秘密鍵を入力してアップロード権限を有効にします。",
    stepTwoTitle: "APKをアップロード",
    stepTwoDescription: "APKは非公開クラウドストレージに直接アップロードされます。",
    stepThreeTitle: "リンクを共有",
    stepThreeDescription: "ダウンロードページをコピーして、友人やチームに送ります。",
    privacyTitle: "ファイルもリンクもあなたのもの。",
    privacyDescription: "ファイルはアップロード後に作成される専用リンクからのみダウンロードできます。",
    downloadEyebrow: "ダウンロードできます",
    loadingFile: "ファイルを読み込み中…",
    loadingDescription: "ファイル情報を取得しています。",
    downloadButton: "APKをダウンロード",
    downloadWarning: "信頼できる配布元と開発者のアプリのみをインストールしてください。Androidで提供元の許可が必要な場合があります。",
    uploadedInfo: "{size} · アップロード日時 {date}",
    invalidExtension: ".apk形式のファイルを選択してください。",
    fileTooLarge: "ファイルサイズが上限{size}を超えています。",
    keyRequired: "サイト管理者から受け取ったアップロードキーを入力してください。",
    emptyFile: "APKファイルが空です。",
    responseError: "サーバーからの応答を読み取れませんでした。",
    uploadFailed: "アップロードに失敗しました。もう一度お試しください。",
    networkError: "サーバーに接続できません。接続を確認して再試行してください。",
    uploadCancelled: "アップロードをキャンセルしました。",
    copied: "コピーしました！",
    copyManual: "リンクを選択しました。Ctrl+Cでコピーしてください。",
    uploadDisabled: "アップロードは無効です。管理者がサーバーにUPLOAD_TOKENを設定してください。",
    serverUnavailable: "サーバーに接続できません。",
    serverFileRequired: "ファイルとダウンロードリンクを使うには、デプロイ済みサイトを開いてください。",
    invalidShare: "リンクのファイルIDが無効です。",
    fileUnavailable: "ファイルを利用できません",
    fileMissing: "ファイルが見つかりません。",
    loadFailed: "ファイル情報を取得できませんでした。",
    linkHelp: "リンクを確認するか、共有した人にお問い合わせください。",
    errorUnauthorized: "アップロードキーが正しくありません。",
    errorUploadDisabled: "管理者がアップロードを有効にしていません。",
    errorTooLarge: "APKがアップロードサイズの上限を超えています。",
    errorInvalidApk: "有効なAPKファイルではありません。",
    errorEmpty: "APKファイルが空です。",
    errorType: ".apkファイルのみアップロードできます。",
    errorName: "ファイル名が無効です。"
  },
  ko: {
    locale: "ko-KR",
    title: "KY-DEV APK Share — APK를 간편하게 공유",
    description: "APK를 업로드하고 다운로드 링크를 공유하세요.",
    homeLabel: "KY-DEV APK Share 홈",
    ownerOnly: "소유자 전용 접근",
    ownerGateTitle: "업로드는 소유자만 가능합니다",
    ownerGateDescription: "소유자 비밀 키로 로그인하면 APK를 업로드할 수 있습니다.",
    ownerKey: "소유자 키",
    ownerKeyPlaceholder: "비밀 키 입력",
    ownerLogin: "로그인",
    ownerSessionActive: "소유자 세션 활성",
    ownerLogout: "로그아웃",
    ownerLoginFailed: "소유자 키가 올바르지 않습니다.",
    ownerLoginLimited: "시도 횟수가 너무 많습니다. 15분 후 다시 시도하세요.",
    ownerLoginUnavailable: "소유자 로그인을 사용할 수 없습니다. Netlify 환경 변수에 UPLOAD_TOKEN을 설정하세요.",
    ownerSessionExpired: "세션이 만료되었습니다. 다시 로그인하세요.",
    languageLabel: "언어 선택",
    howLink: "이용 방법",
    heroEyebrow: "안드로이드 앱 배포",
    headlineFirst: "내 APK.",
    headlineSecond: "링크 하나.",
    headlineThird: "바로 공유.",
    heroDescription: "APK를 업로드하고 다운로드 링크를 만들어 누구와도 간편하게 공유하세요.",
    heroStatus: "다운로드 링크를 공유할 수 있어요",
    transferLabel: "KY-DEV / 전송",
    uploadTitle: "앱 공유하기",
    apkOnly: "APK 전용",
    dropTitle: "APK 파일을 여기에 놓으세요",
    or: "또는",
    browse: "기기에서 선택",
    fileHint: ".APK 형식 · 최대 {size}",
    removeFile: "선택한 파일 삭제",
    uploadKey: "업로드 키",
    keyPlaceholder: "사이트 관리자가 제공한 키 입력",
    keyHint: "업로드할 때만 필요한 키이며 다운로드에는 필요하지 않습니다.",
    progressUpload: "APK 업로드 중…",
    cancelUpload: "업로드 취소",
    uploadButton: "업로드하고 링크 만들기",
    resultTitle: "공유 링크가 준비됐어요",
    resultDescription: "APK가 비공개 클라우드 저장소에 저장되었습니다.",
    shareLinkLabel: "공유 링크",
    copyLink: "링크 복사",
    openDownload: "다운로드 페이지 열기",
    securityNote: "신뢰할 수 있는 출처의 APK만 다운로드하고 설치하세요.",
    heroIndex: "앱 공유하기",
    howEyebrow: "정말 간단해요",
    howTitleFirst: "파일에서",
    howTitleSecond: "링크까지.",
    stepOneTitle: "소유자로 로그인",
    stepOneDescription: "비밀 키를 입력해 업로드 권한을 여세요.",
    stepTwoTitle: "APK 업로드",
    stepTwoDescription: "APK가 비공개 클라우드 저장소에 직접 업로드됩니다.",
    stepThreeTitle: "링크 공유",
    stepThreeDescription: "다운로드 페이지 링크를 복사해 친구나 팀에 보내세요.",
    privacyTitle: "내 파일, 내 링크.",
    privacyDescription: "업로드 후 생성된 고유 링크를 통해서만 파일을 다운로드할 수 있습니다.",
    downloadEyebrow: "다운로드 준비 완료",
    loadingFile: "파일 불러오는 중…",
    loadingDescription: "파일 정보를 가져오는 중입니다.",
    downloadButton: "APK 다운로드",
    downloadWarning: "신뢰할 수 있는 출처와 개발자의 앱만 설치하세요. Android에서 이 출처의 앱 설치를 허용해야 할 수 있습니다.",
    uploadedInfo: "{size} · 업로드 {date}",
    invalidExtension: ".apk 확장자 파일을 선택하세요.",
    fileTooLarge: "파일 크기가 제한 {size}을(를) 초과합니다.",
    keyRequired: "사이트 관리자가 제공한 업로드 키를 입력하세요.",
    emptyFile: "APK 파일이 비어 있습니다.",
    responseError: "서버 응답을 읽을 수 없습니다.",
    uploadFailed: "업로드에 실패했습니다. 다시 시도하세요.",
    networkError: "서버에 연결할 수 없습니다. 연결을 확인하고 다시 시도하세요.",
    uploadCancelled: "업로드가 취소되었습니다.",
    copied: "복사 완료!",
    copyManual: "링크가 선택되었습니다. Ctrl+C로 복사하세요.",
    uploadDisabled: "업로드가 비활성화되어 있습니다. 관리자가 서버에 UPLOAD_TOKEN을 설정해야 합니다.",
    serverUnavailable: "서버에 연결할 수 없습니다.",
    serverFileRequired: "파일과 다운로드 링크를 이용하려면 배포된 사이트를 여세요.",
    invalidShare: "링크의 파일 ID가 올바르지 않습니다.",
    fileUnavailable: "파일을 사용할 수 없습니다",
    fileMissing: "파일을 찾을 수 없습니다.",
    loadFailed: "파일 정보를 불러올 수 없습니다.",
    linkHelp: "링크를 확인하거나 공유한 사람에게 문의하세요.",
    errorUnauthorized: "업로드 키가 올바르지 않습니다.",
    errorUploadDisabled: "관리자가 업로드를 활성화하지 않았습니다.",
    errorTooLarge: "APK가 업로드 용량 제한을 초과했습니다.",
    errorInvalidApk: "유효한 APK 파일이 아닙니다.",
    errorEmpty: "APK 파일이 비어 있습니다.",
    errorType: ".apk 파일만 업로드할 수 있습니다.",
    errorName: "파일 이름이 올바르지 않습니다."
  },
  zh: {
    locale: "zh-CN",
    title: "KY-DEV APK Share — 轻松分享 APK",
    description: "上传 APK 文件并分享下载链接。",
    homeLabel: "KY-DEV APK Share 首页",
    ownerOnly: "仅限所有者访问",
    ownerGateTitle: "仅所有者可以上传",
    ownerGateDescription: "使用所有者的私密密钥登录后即可上传 APK。",
    ownerKey: "所有者密钥",
    ownerKeyPlaceholder: "输入私密密钥",
    ownerLogin: "登录",
    ownerSessionActive: "所有者会话已启用",
    ownerLogout: "退出登录",
    ownerLoginFailed: "所有者密钥不正确。",
    ownerLoginLimited: "尝试次数过多，请在 15 分钟后重试。",
    ownerLoginUnavailable: "所有者登录不可用。请在 Netlify 环境变量中设置 UPLOAD_TOKEN。",
    ownerSessionExpired: "会话已过期，请重新登录后上传。",
    languageLabel: "选择语言",
    howLink: "使用方法",
    heroEyebrow: "安卓应用分发",
    headlineFirst: "你的 APK。",
    headlineSecond: "一个链接。",
    headlineThird: "即刻分享。",
    heroDescription: "上传 APK，获取下载链接，轻松分享给任何人。简单、快速、方便。",
    heroStatus: "下载链接已准备好分享",
    transferLabel: "KY-DEV / 文件传输",
    uploadTitle: "分享应用",
    apkOnly: "仅限 APK",
    dropTitle: "将 APK 文件拖到这里",
    or: "或",
    browse: "从设备中选择",
    fileHint: ".APK 格式 · 最大 {size}",
    removeFile: "移除所选文件",
    uploadKey: "上传密钥",
    keyPlaceholder: "输入网站所有者提供的密钥",
    keyHint: "密钥仅用于上传，下载不需要。",
    progressUpload: "正在上传 APK…",
    cancelUpload: "取消上传",
    uploadButton: "上传并生成链接",
    resultTitle: "分享链接已准备好",
    resultDescription: "APK 已保存在私有云存储中。",
    shareLinkLabel: "分享链接",
    copyLink: "复制链接",
    openDownload: "打开下载页面",
    securityNote: "请仅从可信来源下载和安装 APK。",
    heroIndex: "分享你的应用",
    howEyebrow: "只需三步",
    howTitleFirst: "从文件到",
    howTitleSecond: "分享链接。",
    stepOneTitle: "以所有者身份登录",
    stepOneDescription: "输入私密密钥以开启上传权限。",
    stepTwoTitle: "上传 APK",
    stepTwoDescription: "APK 将直接上传到私有云存储。",
    stepThreeTitle: "分享链接",
    stepThreeDescription: "复制下载页面并发送给朋友或团队。",
    privacyTitle: "你的文件，你的链接。",
    privacyDescription: "文件只能通过上传后生成的专属链接下载。",
    downloadEyebrow: "文件可供下载",
    loadingFile: "正在加载文件…",
    loadingDescription: "正在获取文件信息。",
    downloadButton: "下载 APK",
    downloadWarning: "仅安装来自可信来源和开发者的应用。Android 可能会要求允许安装来自此来源的应用。",
    uploadedInfo: "{size} · 上传于 {date}",
    invalidExtension: "请选择 .apk 格式的文件。",
    fileTooLarge: "文件大小超过限制 {size}。",
    keyRequired: "请输入网站所有者提供的上传密钥。",
    emptyFile: "APK 文件不能为空。",
    responseError: "无法读取服务器响应。",
    uploadFailed: "上传失败，请重试。",
    networkError: "无法连接服务器，请检查网络后重试。",
    uploadCancelled: "上传已取消。",
    copied: "已复制！",
    copyManual: "链接已选中，请按 Ctrl+C 手动复制。",
    uploadDisabled: "上传尚未启用。网站所有者需要在服务器设置 UPLOAD_TOKEN。",
    serverUnavailable: "无法连接服务器。",
    serverFileRequired: "请打开已部署的网站以访问文件和下载链接。",
    invalidShare: "链接中的文件 ID 无效。",
    fileUnavailable: "文件不可用",
    fileMissing: "找不到文件。",
    loadFailed: "无法获取文件信息。",
    linkHelp: "请检查链接，或联系分享者。",
    errorUnauthorized: "上传密钥错误或无效。",
    errorUploadDisabled: "网站所有者尚未启用上传功能。",
    errorTooLarge: "APK 超过上传大小限制。",
    errorInvalidApk: "此文件不是有效的 APK。",
    errorEmpty: "APK 文件不能为空。",
    errorType: "只能上传 .apk 文件。",
    errorName: "文件名无效。"
  },
  ar: {
    locale: "ar",
    title: "KY-DEV APK Share — شارك ملفات APK بسهولة",
    description: "ارفع ملفات APK وشارك روابط التنزيل بسهولة.",
    homeLabel: "الصفحة الرئيسية لـ KY-DEV APK Share",
    ownerOnly: "الدخول للمالك فقط",
    ownerGateTitle: "الرفع متاح للمالك فقط",
    ownerGateDescription: "سجّل الدخول باستخدام المفتاح السري للمالك لرفع ملفات APK.",
    ownerKey: "مفتاح المالك",
    ownerKeyPlaceholder: "أدخل المفتاح السري",
    ownerLogin: "تسجيل الدخول",
    ownerSessionActive: "جلسة المالك نشطة",
    ownerLogout: "تسجيل الخروج",
    ownerLoginFailed: "مفتاح المالك غير صحيح.",
    ownerLoginLimited: "محاولات كثيرة جدًا. حاول مجددًا بعد 15 دقيقة.",
    ownerLoginUnavailable: "تسجيل دخول المالك غير متاح. اضبط UPLOAD_TOKEN في متغيرات Netlify.",
    ownerSessionExpired: "انتهت الجلسة. سجّل الدخول مجددًا للرفع.",
    languageLabel: "اختر اللغة",
    howLink: "طريقة الاستخدام",
    heroEyebrow: "توزيع تطبيقات أندرويد",
    headlineFirst: "ملف APK الخاص بك.",
    headlineSecond: "رابط واحد.",
    headlineThird: "جاهز للمشاركة.",
    heroDescription: "ارفع ملف APK واحصل على رابط تنزيل لمشاركته مع أي شخص. بسيط وسريع.",
    heroStatus: "رابط التنزيل جاهز للمشاركة",
    transferLabel: "KY-DEV / نقل الملفات",
    uploadTitle: "شارك تطبيقًا",
    apkOnly: "ملفات APK فقط",
    dropTitle: "أفلت ملف APK هنا",
    or: "أو",
    browse: "اختر من جهازك",
    fileHint: "صيغة .APK · الحد الأقصى {size}",
    removeFile: "إزالة الملف المحدد",
    uploadKey: "مفتاح الرفع",
    keyPlaceholder: "أدخل المفتاح من مالك الموقع",
    keyHint: "هذا المفتاح للرفع فقط، ولا يلزم للتنزيل.",
    progressUpload: "جارٍ رفع APK…",
    cancelUpload: "إلغاء الرفع",
    uploadButton: "ارفع وأنشئ رابطًا",
    resultTitle: "الرابط جاهز للمشاركة",
    resultDescription: "تم حفظ APK في مساحة تخزين سحابية خاصة.",
    shareLinkLabel: "رابط المشاركة",
    copyLink: "نسخ الرابط",
    openDownload: "افتح صفحة التنزيل",
    securityNote: "نزّل وثبّت ملفات APK من مصادر تثق بها فقط.",
    heroIndex: "شارك تطبيقك",
    howEyebrow: "بكل هذه البساطة",
    howTitleFirst: "من الملف إلى",
    howTitleSecond: "الرابط.",
    stepOneTitle: "سجّل الدخول بصفتك المالك",
    stepOneDescription: "أدخل المفتاح السري لفتح صلاحية الرفع.",
    stepTwoTitle: "ارفع ملف APK",
    stepTwoDescription: "يتم رفع APK مباشرة إلى مساحة تخزين سحابية خاصة.",
    stepThreeTitle: "شارك الرابط",
    stepThreeDescription: "انسخ صفحة التنزيل وأرسلها إلى أصدقائك أو فريقك.",
    privacyTitle: "ملفك، رابطك.",
    privacyDescription: "لا يمكن تنزيل الملف إلا عبر الرابط الفريد الذي يُنشأ بعد الرفع.",
    downloadEyebrow: "الملف جاهز للتنزيل",
    loadingFile: "جارٍ تحميل الملف…",
    loadingDescription: "جارٍ جلب معلومات الملف.",
    downloadButton: "تنزيل APK",
    downloadWarning: "ثبّت التطبيقات من مصادر ومطوّرين تثق بهم فقط. قد يطلب Android السماح بالتثبيت من هذا المصدر.",
    uploadedInfo: "{size} · تاريخ الرفع {date}",
    invalidExtension: "اختر ملفًا بامتداد .apk.",
    fileTooLarge: "حجم الملف يتجاوز الحد {size}.",
    keyRequired: "أدخل مفتاح الرفع من مالك الموقع.",
    emptyFile: "لا يمكن أن يكون ملف APK فارغًا.",
    responseError: "تعذرت قراءة استجابة الخادم.",
    uploadFailed: "فشل الرفع. حاول مرة أخرى.",
    networkError: "تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مجددًا.",
    uploadCancelled: "تم إلغاء الرفع.",
    copied: "تم النسخ!",
    copyManual: "تم تحديد الرابط. انسخه يدويًا باستخدام Ctrl+C.",
    uploadDisabled: "الرفع غير مفعّل. على مالك الموقع ضبط UPLOAD_TOKEN على الخادم.",
    serverUnavailable: "تعذر الوصول إلى الخادم.",
    serverFileRequired: "افتح الموقع المنشور للوصول إلى الملفات وروابط التنزيل.",
    invalidShare: "معرّف الملف في الرابط غير صالح.",
    fileUnavailable: "الملف غير متاح",
    fileMissing: "لم يتم العثور على الملف.",
    loadFailed: "تعذر جلب معلومات الملف.",
    linkHelp: "تحقق من الرابط أو تواصل مع الشخص الذي شاركه.",
    errorUnauthorized: "مفتاح الرفع غير صحيح أو غير صالح.",
    errorUploadDisabled: "لم يفعّل مالك الموقع خاصية الرفع.",
    errorTooLarge: "يتجاوز APK الحد الأقصى لحجم الرفع.",
    errorInvalidApk: "هذا الملف ليس APK صالحًا.",
    errorEmpty: "لا يمكن أن يكون ملف APK فارغًا.",
    errorType: "يمكن رفع ملفات .apk فقط.",
    errorName: "اسم الملف غير صالح."
  },
  es: {
    locale: "es-ES",
    title: "KY-DEV APK Share — Comparte APK fácilmente",
    description: "Sube APK y comparte enlaces de descarga con KY-DEV APK Share.",
    homeLabel: "Inicio de KY-DEV APK Share",
    ownerOnly: "ACCESO SOLO PARA EL PROPIETARIO",
    ownerGateTitle: "Solo el propietario puede subir archivos",
    ownerGateDescription: "Inicia sesión con la clave privada del propietario para subir APK.",
    ownerKey: "Clave del propietario",
    ownerKeyPlaceholder: "Introduce la clave privada",
    ownerLogin: "Iniciar sesión",
    ownerSessionActive: "Sesión del propietario activa",
    ownerLogout: "Cerrar sesión",
    ownerLoginFailed: "La clave del propietario es incorrecta.",
    ownerLoginLimited: "Demasiados intentos. Inténtalo de nuevo en 15 minutos.",
    ownerLoginUnavailable: "El acceso del propietario no está disponible. Configura UPLOAD_TOKEN en las variables de Netlify.",
    ownerSessionExpired: "La sesión ha caducado. Inicia sesión de nuevo para subir archivos.",
    languageLabel: "Elegir idioma",
    howLink: "Cómo funciona",
    heroEyebrow: "DISTRIBUCIÓN DE APPS ANDROID",
    headlineFirst: "Tu APK.",
    headlineSecond: "Un enlace.",
    headlineThird: "Lista para compartir.",
    heroDescription: "Sube un APK, obtén un enlace de descarga y compártelo con quien quieras. Fácil y rápido.",
    heroStatus: "Tu enlace de descarga está listo",
    transferLabel: "KY-DEV / TRANSFERENCIA",
    uploadTitle: "Comparte una app",
    apkOnly: "SOLO APK",
    dropTitle: "Suelta tu APK aquí",
    or: "o",
    browse: "elige desde tu dispositivo",
    fileHint: "Formato .APK · Máximo {size}",
    removeFile: "Quitar archivo seleccionado",
    uploadKey: "Clave de subida",
    keyPlaceholder: "Introduce la clave del propietario del sitio",
    keyHint: "Esta clave solo sirve para subir archivos; no se necesita para descargarlos.",
    progressUpload: "Subiendo APK…",
    cancelUpload: "Cancelar subida",
    uploadButton: "Subir y crear enlace",
    resultTitle: "Enlace listo para compartir",
    resultDescription: "El APK está guardado en almacenamiento privado en la nube.",
    shareLinkLabel: "Enlace para compartir",
    copyLink: "Copiar enlace",
    openDownload: "Abrir página de descarga",
    securityNote: "Descarga e instala APK solo de fuentes de confianza.",
    heroIndex: "COMPARTE TU APP",
    howEyebrow: "ASÍ DE FÁCIL",
    howTitleFirst: "Del archivo al",
    howTitleSecond: "enlace.",
    stepOneTitle: "Inicia sesión como propietario",
    stepOneDescription: "Introduce la clave privada para habilitar las subidas.",
    stepTwoTitle: "Sube tu APK",
    stepTwoDescription: "El APK se carga directamente al almacenamiento privado en la nube.",
    stepThreeTitle: "Comparte el enlace",
    stepThreeDescription: "Copia la página de descarga y envíala a tus amigos o equipo.",
    privacyTitle: "Tu archivo, tu enlace.",
    privacyDescription: "El archivo solo se puede descargar mediante el enlace único creado al subirlo.",
    downloadEyebrow: "ARCHIVO LISTO PARA DESCARGAR",
    loadingFile: "Cargando archivo…",
    loadingDescription: "Obteniendo información del archivo.",
    downloadButton: "Descargar APK",
    downloadWarning: "Instala aplicaciones solo de fuentes y desarrolladores de confianza. Android puede pedir permiso para instalar desde este origen.",
    uploadedInfo: "{size} · Subido el {date}",
    invalidExtension: "Elige un archivo con extensión .apk.",
    fileTooLarge: "El archivo supera el límite de {size}.",
    keyRequired: "Introduce la clave de subida del propietario del sitio.",
    emptyFile: "El archivo APK no puede estar vacío.",
    responseError: "El servidor devolvió una respuesta ilegible.",
    uploadFailed: "Error al subir. Inténtalo de nuevo.",
    networkError: "No se pudo conectar al servidor. Comprueba la conexión e inténtalo de nuevo.",
    uploadCancelled: "Subida cancelada.",
    copied: "¡Copiado!",
    copyManual: "El enlace está seleccionado. Cópialo manualmente con Ctrl+C.",
    uploadDisabled: "Las subidas están desactivadas. El propietario debe configurar UPLOAD_TOKEN en el servidor.",
    serverUnavailable: "No se pudo acceder al servidor.",
    serverFileRequired: "Abre el sitio publicado para acceder a los archivos y enlaces de descarga.",
    invalidShare: "El ID del archivo en este enlace no es válido.",
    fileUnavailable: "Archivo no disponible",
    fileMissing: "No se encontró el archivo.",
    loadFailed: "No se pudo obtener la información del archivo.",
    linkHelp: "Comprueba el enlace o contacta con quien lo compartió.",
    errorUnauthorized: "La clave de subida es incorrecta o no válida.",
    errorUploadDisabled: "El propietario del sitio no ha activado las subidas.",
    errorTooLarge: "El APK supera el límite de tamaño.",
    errorInvalidApk: "El archivo no parece ser un APK válido.",
    errorEmpty: "El archivo APK no puede estar vacío.",
    errorType: "Solo se pueden subir archivos .apk.",
    errorName: "El nombre del archivo no es válido."
  },
  pt: {
    locale: "pt-BR",
    title: "KY-DEV APK Share — Compartilhe APKs com facilidade",
    description: "Envie APKs e compartilhe links de download com KY-DEV APK Share.",
    homeLabel: "Início do KY-DEV APK Share",
    ownerOnly: "ACESSO EXCLUSIVO DO PROPRIETÁRIO",
    ownerGateTitle: "Somente o proprietário pode enviar",
    ownerGateDescription: "Entre com a chave privada do proprietário para enviar APKs.",
    ownerKey: "Chave do proprietário",
    ownerKeyPlaceholder: "Digite a chave privada",
    ownerLogin: "Entrar",
    ownerSessionActive: "Sessão do proprietário ativa",
    ownerLogout: "Sair",
    ownerLoginFailed: "A chave do proprietário está incorreta.",
    ownerLoginLimited: "Muitas tentativas. Tente novamente em 15 minutos.",
    ownerLoginUnavailable: "O acesso do proprietário está indisponível. Configure UPLOAD_TOKEN nas variáveis da Netlify.",
    ownerSessionExpired: "A sessão expirou. Entre novamente para enviar arquivos.",
    languageLabel: "Escolher idioma",
    howLink: "Como funciona",
    heroEyebrow: "DISTRIBUIÇÃO DE APPS ANDROID",
    headlineFirst: "Seu APK.",
    headlineSecond: "Um link.",
    headlineThird: "Pronto para compartilhar.",
    heroDescription: "Envie um APK, gere um link para download e compartilhe com quem quiser. Simples e rápido.",
    heroStatus: "Seu link de download está pronto",
    transferLabel: "KY-DEV / TRANSFERÊNCIA",
    uploadTitle: "Compartilhe um app",
    apkOnly: "SOMENTE APK",
    dropTitle: "Solte seu APK aqui",
    or: "ou",
    browse: "escolha no dispositivo",
    fileHint: "Formato .APK · Máximo {size}",
    removeFile: "Remover arquivo selecionado",
    uploadKey: "Chave de envio",
    keyPlaceholder: "Digite a chave fornecida pelo proprietário",
    keyHint: "A chave é necessária apenas para enviar, não para baixar.",
    progressUpload: "Enviando APK…",
    cancelUpload: "Cancelar envio",
    uploadButton: "Enviar e criar link",
    resultTitle: "Link pronto para compartilhar",
    resultDescription: "O APK está armazenado em nuvem privada.",
    shareLinkLabel: "Link para compartilhar",
    copyLink: "Copiar link",
    openDownload: "Abrir página de download",
    securityNote: "Baixe e instale APKs somente de fontes confiáveis.",
    heroIndex: "COMPARTILHE SEU APP",
    howEyebrow: "É SIMPLES ASSIM",
    howTitleFirst: "Do arquivo ao",
    howTitleSecond: "link.",
    stepOneTitle: "Entre como proprietário",
    stepOneDescription: "Digite a chave privada para liberar os envios.",
    stepTwoTitle: "Envie seu APK",
    stepTwoDescription: "O APK é enviado diretamente para o armazenamento privado em nuvem.",
    stepThreeTitle: "Compartilhe o link",
    stepThreeDescription: "Copie a página de download e envie para amigos ou equipe.",
    privacyTitle: "Seu arquivo, seu link.",
    privacyDescription: "O arquivo só pode ser baixado pelo link exclusivo criado após o envio.",
    downloadEyebrow: "ARQUIVO PRONTO PARA BAIXAR",
    loadingFile: "Carregando arquivo…",
    loadingDescription: "Buscando informações do arquivo.",
    downloadButton: "Baixar APK",
    downloadWarning: "Instale aplicativos apenas de fontes e desenvolvedores confiáveis. O Android pode pedir autorização para instalar desta origem.",
    uploadedInfo: "{size} · Enviado em {date}",
    invalidExtension: "Escolha um arquivo com a extensão .apk.",
    fileTooLarge: "O arquivo ultrapassa o limite de {size}.",
    keyRequired: "Digite a chave de envio fornecida pelo proprietário.",
    emptyFile: "O arquivo APK não pode estar vazio.",
    responseError: "O servidor retornou uma resposta ilegível.",
    uploadFailed: "Falha no envio. Tente novamente.",
    networkError: "Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.",
    uploadCancelled: "Envio cancelado.",
    copied: "Copiado!",
    copyManual: "O link está selecionado. Copie manualmente com Ctrl+C.",
    uploadDisabled: "Envios desativados. O proprietário precisa configurar UPLOAD_TOKEN no servidor.",
    serverUnavailable: "Não foi possível acessar o servidor.",
    serverFileRequired: "Abra o site publicado para acessar arquivos e links de download.",
    invalidShare: "O ID do arquivo neste link é inválido.",
    fileUnavailable: "Arquivo indisponível",
    fileMissing: "Arquivo não encontrado.",
    loadFailed: "Não foi possível obter as informações do arquivo.",
    linkHelp: "Verifique o link ou fale com quem o compartilhou.",
    errorUnauthorized: "A chave de envio está incorreta ou é inválida.",
    errorUploadDisabled: "O proprietário do site ainda não ativou os envios.",
    errorTooLarge: "O APK ultrapassa o limite de tamanho.",
    errorInvalidApk: "Este arquivo não parece ser um APK válido.",
    errorEmpty: "O arquivo APK não pode estar vazio.",
    errorType: "Somente arquivos .apk podem ser enviados.",
    errorName: "O nome do arquivo é inválido."
  },
  fr: {
    locale: "fr-FR",
    title: "KY-DEV APK Share — Partagez vos APK facilement",
    description: "Téléversez des APK et partagez des liens de téléchargement.",
    homeLabel: "Accueil KY-DEV APK Share",
    ownerOnly: "ACCÈS RÉSERVÉ AU PROPRIÉTAIRE",
    ownerGateTitle: "Seul le propriétaire peut téléverser",
    ownerGateDescription: "Connectez-vous avec la clé privée du propriétaire pour téléverser un APK.",
    ownerKey: "Clé du propriétaire",
    ownerKeyPlaceholder: "Saisissez la clé privée",
    ownerLogin: "Connexion",
    ownerSessionActive: "Session du propriétaire active",
    ownerLogout: "Déconnexion",
    ownerLoginFailed: "La clé du propriétaire est incorrecte.",
    ownerLoginLimited: "Trop de tentatives. Réessayez dans 15 minutes.",
    ownerLoginUnavailable: "L'accès propriétaire est indisponible. Configurez UPLOAD_TOKEN dans les variables Netlify.",
    ownerSessionExpired: "La session a expiré. Reconnectez-vous pour téléverser.",
    languageLabel: "Choisir la langue",
    howLink: "Comment ça marche",
    heroEyebrow: "DISTRIBUTION D'APPLICATIONS ANDROID",
    headlineFirst: "Votre APK.",
    headlineSecond: "Un lien.",
    headlineThird: "Prêt à partager.",
    heroDescription: "Téléversez un APK, obtenez un lien de téléchargement et partagez-le avec qui vous voulez. Simple et rapide.",
    heroStatus: "Votre lien de téléchargement est prêt",
    transferLabel: "KY-DEV / TRANSFERT",
    uploadTitle: "Partager une application",
    apkOnly: "APK UNIQUEMENT",
    dropTitle: "Déposez votre APK ici",
    or: "ou",
    browse: "choisissez sur votre appareil",
    fileHint: "Format .APK · Maximum {size}",
    removeFile: "Supprimer le fichier sélectionné",
    uploadKey: "Clé de téléversement",
    keyPlaceholder: "Saisissez la clé fournie par le propriétaire",
    keyHint: "Cette clé sert uniquement au téléversement, pas au téléchargement.",
    progressUpload: "Téléversement de l'APK…",
    cancelUpload: "Annuler le téléversement",
    uploadButton: "Téléverser et créer un lien",
    resultTitle: "Lien prêt à partager",
    resultDescription: "L'APK est stocké dans un espace cloud privé.",
    shareLinkLabel: "Lien à partager",
    copyLink: "Copier le lien",
    openDownload: "Ouvrir la page de téléchargement",
    securityNote: "Téléchargez et installez uniquement des APK provenant de sources fiables.",
    heroIndex: "PARTAGEZ VOTRE APPLICATION",
    howEyebrow: "C'EST AUSSI SIMPLE",
    howTitleFirst: "Du fichier au",
    howTitleSecond: "lien.",
    stepOneTitle: "Se connecter en tant que propriétaire",
    stepOneDescription: "Saisissez la clé privée pour autoriser les téléversements.",
    stepTwoTitle: "Téléverser votre APK",
    stepTwoDescription: "L'APK est envoyé directement vers un espace cloud privé.",
    stepThreeTitle: "Partager le lien",
    stepThreeDescription: "Copiez la page de téléchargement et envoyez-la à vos proches ou à votre équipe.",
    privacyTitle: "Votre fichier, votre lien.",
    privacyDescription: "Le fichier est accessible uniquement via le lien unique créé après le téléversement.",
    downloadEyebrow: "FICHIER PRÊT À TÉLÉCHARGER",
    loadingFile: "Chargement du fichier…",
    loadingDescription: "Récupération des informations du fichier.",
    downloadButton: "Télécharger l'APK",
    downloadWarning: "N'installez que des applications provenant de sources et de développeurs de confiance. Android peut demander l'autorisation d'installer depuis cette source.",
    uploadedInfo: "{size} · Téléversé le {date}",
    invalidExtension: "Choisissez un fichier avec l'extension .apk.",
    fileTooLarge: "Le fichier dépasse la limite de {size}.",
    keyRequired: "Saisissez la clé fournie par le propriétaire du site.",
    emptyFile: "Le fichier APK ne peut pas être vide.",
    responseError: "La réponse du serveur est illisible.",
    uploadFailed: "Échec du téléversement. Réessayez.",
    networkError: "Connexion au serveur impossible. Vérifiez votre connexion et réessayez.",
    uploadCancelled: "Téléversement annulé.",
    copied: "Copié !",
    copyManual: "Le lien est sélectionné. Copiez-le avec Ctrl+C.",
    uploadDisabled: "Les téléversements sont désactivés. Le propriétaire doit configurer UPLOAD_TOKEN sur le serveur.",
    serverUnavailable: "Le serveur est inaccessible.",
    serverFileRequired: "Ouvrez le site déployé pour accéder aux fichiers et aux liens de téléchargement.",
    invalidShare: "L'identifiant du fichier dans ce lien est invalide.",
    fileUnavailable: "Fichier indisponible",
    fileMissing: "Fichier introuvable.",
    loadFailed: "Impossible de récupérer les informations du fichier.",
    linkHelp: "Vérifiez le lien ou contactez la personne qui l'a partagé.",
    errorUnauthorized: "La clé de téléversement est incorrecte ou invalide.",
    errorUploadDisabled: "Le propriétaire du site n'a pas activé les téléversements.",
    errorTooLarge: "L'APK dépasse la taille maximale autorisée.",
    errorInvalidApk: "Ce fichier ne semble pas être un APK valide.",
    errorEmpty: "Le fichier APK ne peut pas être vide.",
    errorType: "Seuls les fichiers .apk sont autorisés.",
    errorName: "Le nom du fichier est invalide."
  }
};

const supportedLanguages = Object.keys(translations);
const languageSelect = document.querySelector("#language-select");
const languageFromUrl = new URLSearchParams(window.location.search).get("lang");
let currentLanguage = supportedLanguages.includes(languageFromUrl) ? languageFromUrl : "id";
let selectedApk = null;
let maxUploadBytes = 4 * 1024 * 1024;
let authEnabled = false;
let ownerAuthenticated = false;
let activeUpload = null;
let statusKey = null;
let statusValues = {};
let ownerStatusKey = null;

const fileInput = document.querySelector("#apk-file");
const dropZone = document.querySelector("#drop-zone");
const uploadButton = document.querySelector("#upload-button");
const uploadStatus = document.querySelector("#upload-status");
const ownerGate = document.querySelector("#owner-gate");
const ownerPanel = document.querySelector("#owner-panel");
const ownerLoginForm = document.querySelector("#owner-login-form");
const ownerKey = document.querySelector("#owner-key");
const ownerLoginButton = document.querySelector("#owner-login-button");
const ownerStatus = document.querySelector("#owner-status");
const selectedFile = document.querySelector("#selected-file");
const selectedFileName = document.querySelector("#selected-file-name");
const selectedFileSize = document.querySelector("#selected-file-size");
const uploadProgress = document.querySelector("#upload-progress");
const progressBar = document.querySelector("#progress-bar");
const progressPercent = document.querySelector("#progress-percent");
const progressLabel = document.querySelector("#progress-label");
const shareResult = document.querySelector("#share-result");
const shareLink = document.querySelector("#share-link");
const openShareLink = document.querySelector("#open-share-link");
const homeView = document.querySelector("#home-view");
const downloadView = document.querySelector("#download-view");
const downloadName = document.querySelector("#download-name");
const downloadDescription = document.querySelector("#download-description");
const downloadButton = document.querySelector("#download-button");
const downloadStatus = document.querySelector("#download-status");

function t(key, values = {}) {
  let text = translations[currentLanguage][key] || translations.id[key] || key;
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function formatBytes(bytes) {
  const number = new Intl.NumberFormat(translations[currentLanguage].locale, {
    maximumFractionDigits: 1
  });
  if (bytes < 1024 * 1024) {
    return `${number.format(bytes / 1024)} KB`;
  }
  return `${number.format(bytes / (1024 * 1024))} MB`;
}

function setStatus(key, values = {}, isSuccess = false) {
  statusKey = key;
  statusValues = values;
  uploadStatus.textContent = t(key, values);
  uploadStatus.classList.toggle("is-success", isSuccess);
}

function clearStatus() {
  statusKey = null;
  statusValues = {};
  uploadStatus.textContent = "";
  uploadStatus.classList.remove("is-success");
}

function setOwnerStatus(key) {
  ownerStatusKey = key;
  ownerStatus.textContent = t(key);
}

function clearOwnerStatus() {
  ownerStatusKey = null;
  ownerStatus.textContent = "";
}

function updateFileHint() {
  document.querySelector("#file-hint").textContent = t("fileHint", {
    size: formatBytes(maxUploadBytes)
  });
}

function applyLanguage(language) {
  currentLanguage = supportedLanguages.includes(language) ? language : "id";
  const dictionary = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = dictionary.title;
  document.querySelector('meta[name="description"]').content = dictionary.description;
  languageSelect.value = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translated = dictionary[element.dataset.i18n];
    if (translated) {
      element.textContent = translated;
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = dictionary[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", dictionary[element.dataset.i18nAria]);
  });

  if (statusKey) {
    uploadStatus.textContent = t(statusKey, statusValues);
  }
  if (ownerStatusKey) {
    ownerStatus.textContent = t(ownerStatusKey);
  }

  updateFileHint();
  const url = new URL(window.location.href);
  url.searchParams.set("lang", currentLanguage);
  window.history.replaceState({}, "", url);
}

function selectApk(file) {
  clearStatus();
  shareResult.hidden = true;

  if (!file.name.toLowerCase().endsWith(".apk")) {
    selectedApk = null;
    fileInput.value = "";
    selectedFile.hidden = true;
    uploadButton.disabled = true;
    setStatus("invalidExtension");
    return;
  }

  if (file.size === 0) {
    selectedApk = null;
    fileInput.value = "";
    selectedFile.hidden = true;
    uploadButton.disabled = true;
    setStatus("emptyFile");
    return;
  }

  if (file.size > maxUploadBytes) {
    selectedApk = null;
    fileInput.value = "";
    selectedFile.hidden = true;
    uploadButton.disabled = true;
    setStatus("fileTooLarge", { size: formatBytes(maxUploadBytes) });
    return;
  }

  selectedApk = file;
  selectedFileName.textContent = file.name;
  selectedFileSize.textContent = formatBytes(file.size);
  selectedFile.hidden = false;
  uploadButton.disabled = !ownerAuthenticated;
}

function setUploading(isUploading) {
  uploadProgress.hidden = !isUploading;
  uploadButton.hidden = isUploading;
  fileInput.disabled = isUploading;
}

function showOwnerPanel(isAuthenticated) {
  ownerAuthenticated = isAuthenticated;
  ownerGate.hidden = isAuthenticated;
  ownerPanel.hidden = !isAuthenticated;
  uploadButton.disabled = !selectedApk || !isAuthenticated;

  if (!isAuthenticated) {
    selectedApk = null;
    fileInput.value = "";
    fileInput.disabled = false;
    selectedFile.hidden = true;
    shareResult.hidden = true;
    clearStatus();
  }
}

function errorMessageKey(code) {
  const keys = {
    unauthorized: "errorUnauthorized",
    upload_disabled: "errorUploadDisabled",
    auth_disabled: "ownerLoginUnavailable",
    invalid_config: "ownerLoginUnavailable",
    invalid_encoding: "errorInvalidApk",
    too_large: "errorTooLarge",
    invalid_apk: "errorInvalidApk",
    empty_file: "errorEmpty",
    invalid_type: "errorType",
    invalid_name: "errorName",
    invalid_response: "responseError",
    network_error: "networkError",
    not_found: "fileMissing"
  };
  return keys[code] || "uploadFailed";
}

function isZipSignature(bytes) {
  return (
    bytes.length === 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    ((bytes[2] === 0x03 && bytes[3] === 0x04) ||
      (bytes[2] === 0x05 && bytes[3] === 0x06) ||
      (bytes[2] === 0x07 && bytes[3] === 0x08))
  );
}

async function uploadApk() {
  if (!selectedApk || activeUpload || !ownerAuthenticated) {
    return;
  }

  shareResult.hidden = true;
  clearStatus();
  progressBar.value = 0;
  progressPercent.textContent = "0%";
  progressLabel.textContent = t("progressUpload");
  setUploading(true);

  try {
    const prefix = new Uint8Array(await selectedApk.slice(0, 4).arrayBuffer());
    if (!isZipSignature(prefix)) {
      const error = new Error("The selected file is not a valid APK archive.");
      error.code = "invalid_apk";
      throw error;
    }

    const params = new URLSearchParams({ name: selectedApk.name });
    const result = await new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      activeUpload = request;
      request.open("POST", `/api/files?${params.toString()}`);
      request.setRequestHeader("Content-Type", "application/vnd.android.package-archive");

      request.upload.addEventListener("progress", (event) => {
        if (!event.lengthComputable) {
          return;
        }
        const percent = Math.round((event.loaded / event.total) * 100);
        progressBar.value = percent;
        progressPercent.textContent = `${percent}%`;
      });

      request.addEventListener("load", () => {
        let payload;
        try {
          payload = JSON.parse(request.responseText);
        } catch {
          const error = new Error("The server returned an invalid response.");
          error.code = "invalid_response";
          reject(error);
          return;
        }

        if (request.status < 200 || request.status >= 300) {
          const error = new Error(payload.code || "upload_failed");
          error.code = payload.code;
          reject(error);
          return;
        }
        resolve(payload);
      });

      request.addEventListener("error", () => {
        const error = new Error("Could not upload the APK.");
        error.code = "network_error";
        reject(error);
      });

      request.addEventListener("abort", () => {
        reject(new DOMException("Upload cancelled.", "AbortError"));
      });

      request.send(selectedApk);
    });

    const url = new URL(window.location.href);
    url.search = new URLSearchParams({
      file: result.id,
      lang: currentLanguage
    }).toString();
    url.hash = "";
    shareLink.value = url.toString();
    openShareLink.href = url.toString();
    shareResult.hidden = false;
  } catch (error) {
    if (error.name === "AbortError") {
      setStatus("uploadCancelled");
    } else if (error.code === "unauthorized") {
      showOwnerPanel(false);
      setOwnerStatus("ownerSessionExpired");
    } else {
      setStatus(error.code ? errorMessageKey(error.code) : "networkError");
    }
  } finally {
    activeUpload = null;
    setUploading(false);
    uploadButton.disabled = !selectedApk || !ownerAuthenticated;
  }
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(shareLink.value);
    document.querySelector("#copy-link").textContent = t("copied");
    window.setTimeout(() => {
      document.querySelector("#copy-link").textContent = t("copyLink");
    }, 1800);
  } catch {
    shareLink.focus();
    shareLink.select();
    setStatus("copyManual");
  }
}

async function loadDownloadPage(id) {
  homeView.hidden = true;
  downloadView.hidden = false;
  downloadName.textContent = t("loadingFile");
  downloadDescription.textContent = t("loadingDescription");
  downloadButton.hidden = true;
  downloadStatus.textContent = "";

  if (window.location.protocol === "file:") {
    downloadName.textContent = t("fileUnavailable");
    downloadDescription.textContent = t("serverFileRequired");
    return;
  }

  if (!/^[a-f0-9]{32}$/.test(id)) {
    downloadName.textContent = t("invalidShare");
    downloadDescription.textContent = t("fileMissing");
    return;
  }

  try {
    const response = await fetch(`/api/files/${id}`);
    const result = await response.json();
    if (!response.ok) {
      throw new Error(t(errorMessageKey(result.code)));
    }

    downloadName.textContent = result.name;
    const date = new Intl.DateTimeFormat(translations[currentLanguage].locale, {
      dateStyle: "medium",
      timeStyle: "short"
    }).format(new Date(result.createdAt));
    downloadDescription.textContent = t("uploadedInfo", {
      size: formatBytes(result.size),
      date
    });
    downloadButton.href = result.downloadUrl;
    downloadButton.hidden = false;
  } catch (error) {
    downloadName.textContent = t("fileUnavailable");
    downloadDescription.textContent = error.message || t("loadFailed");
    downloadStatus.textContent = t("linkHelp");
  }
}

function loginErrorKey(code) {
  const keys = {
    unauthorized: "ownerLoginFailed",
    too_many_attempts: "ownerLoginLimited",
    auth_disabled: "ownerLoginUnavailable",
    storage_unavailable: "serverUnavailable",
    internal_error: "serverUnavailable"
  };
  return keys[code] || "ownerLoginFailed";
}

async function loginOwner(event) {
  event.preventDefault();
  if (!authEnabled || ownerLoginButton.disabled) {
    return;
  }

  ownerLoginButton.disabled = true;
  clearOwnerStatus();

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: ownerKey.value })
    });
    const result = await response.json();

    if (!response.ok) {
      setOwnerStatus(loginErrorKey(result.code));
      return;
    }

    ownerKey.value = "";
    clearOwnerStatus();
    showOwnerPanel(true);
  } catch {
    setOwnerStatus("serverUnavailable");
  } finally {
    ownerLoginButton.disabled = !authEnabled;
  }
}

async function logoutOwner() {
  try {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (!response.ok) {
      throw new Error("Logout request failed.");
    }

    showOwnerPanel(false);
    ownerKey.value = "";
    clearOwnerStatus();
  } catch {
    setStatus("serverUnavailable");
  }
}

async function initializeOwnerAccess() {
  if (window.location.protocol === "file:") {
    ownerLoginButton.disabled = true;
    ownerKey.disabled = true;
    setOwnerStatus("serverFileRequired");
    return;
  }

  try {
    const configResponse = await fetch("/api/config");
    if (!configResponse.ok) {
      throw new Error("Server configuration could not be loaded.");
    }
    const config = await configResponse.json();
    maxUploadBytes = config.maxUploadBytes;
    authEnabled = config.authEnabled;
    updateFileHint();
    ownerLoginButton.disabled = !authEnabled;
    ownerKey.disabled = !authEnabled;

    if (!authEnabled) {
      ownerKey.disabled = true;
      setOwnerStatus("ownerLoginUnavailable");
      return;
    }

    const sessionResponse = await fetch("/api/auth/session");
    if (!sessionResponse.ok) {
      throw new Error("Owner session could not be checked.");
    }
    const session = await sessionResponse.json();
    showOwnerPanel(session.authenticated);
    clearOwnerStatus();
  } catch {
    ownerLoginButton.disabled = true;
    ownerKey.disabled = true;
    setOwnerStatus("serverUnavailable");
  }
}

fileInput.addEventListener("change", () => {
  if (fileInput.files && fileInput.files[0]) {
    selectApk(fileInput.files[0]);
  }
});

document.querySelector("#remove-file").addEventListener("click", () => {
  selectedApk = null;
  fileInput.value = "";
  selectedFile.hidden = true;
  uploadButton.disabled = true;
  shareResult.hidden = true;
  clearStatus();
});

ownerLoginForm.addEventListener("submit", loginOwner);
document.querySelector("#owner-logout").addEventListener("click", logoutOwner);
uploadButton.addEventListener("click", uploadApk);
document.querySelector("#cancel-upload").addEventListener("click", () => {
  if (activeUpload) {
    activeUpload.abort();
  }
});
document.querySelector("#copy-link").addEventListener("click", copyShareLink);

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
  });
});

dropZone.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  if (file) {
    selectApk(file);
  }
});

languageSelect.addEventListener("change", () => {
  applyLanguage(languageSelect.value);
  const sharedFileId = new URLSearchParams(window.location.search).get("file");
  if (sharedFileId) {
    loadDownloadPage(sharedFileId);
  }
});

applyLanguage(currentLanguage);
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const sharedFileId = new URLSearchParams(window.location.search).get("file");
if (sharedFileId) {
  loadDownloadPage(sharedFileId);
} else {
  initializeOwnerAccess();
}
