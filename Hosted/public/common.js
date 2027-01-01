const editions={
en:"Poetry|Articles|Letters|Reflections|Private preview|Send to the Office|Received|Try again",
es:"Poesía|Artículos|Cartas|Reflexiones|Vista privada|Enviar al despacho|Recibido|Reintentar",
hi:"कविता|लेख|पत्र|चिंतन|निजी पूर्वावलोकन|कार्यालय में भेजें|प्राप्त हुआ|पुनः प्रयास करें",
fr:"Poésie|Articles|Lettres|Réflexions|Aperçu privé|Envoyer au bureau|Reçu|Réessayer",
de:"Lyrik|Artikel|Briefe|Gedanken|Private Vorschau|An das Büro senden|Eingegangen|Erneut versuchen",
it:"Poesia|Articoli|Lettere|Riflessioni|Anteprima privata|Invia all’ufficio|Ricevuto|Riprova",
pt:"Poesia|Artigos|Cartas|Reflexões|Prévia privada|Enviar ao escritório|Recebido|Tentar novamente",
ar:"شعر|مقالات|رسائل|تأملات|معاينة خاصة|إرسال إلى المكتب|تم الاستلام|إعادة المحاولة",
zh:"诗歌|文章|书信|随笔|私人预览|发送至作者办公室|已收到|重试",
ja:"詩|記事|手紙|随想|限定プレビュー|事務所に送る|受信済み|再試行",
ko:"시|기사|편지|단상|비공개 미리보기|사무실로 보내기|접수됨|다시 시도",
ru:"Поэзия|Статьи|Письма|Размышления|Закрытый просмотр|Отправить в офис|Получено|Повторить",
tr:"Şiir|Makaleler|Mektuplar|Düşünceler|Özel önizleme|Ofise gönder|Alındı|Yeniden dene",
bn:"কবিতা|প্রবন্ধ|চিঠি|ভাবনা|ব্যক্তিগত প্রিভিউ|দপ্তরে পাঠান|গৃহীত|আবার চেষ্টা করুন",
id:"Puisi|Artikel|Surat|Renungan|Pratinjau pribadi|Kirim ke kantor|Diterima|Coba lagi"}
const words=k=>editions[k].split('|')
async function api(action,fields={}){
 const res=await fetch('/api',{signal:globalThis.AbortSignal?.timeout?.(18000),method:'POST',headers:{'Content-Type':'application/json','X-Office':'review'},body:JSON.stringify({...fields,action})})
 const data=await res.json();if(!res.ok)throw Object.assign(Error(data.error),{status:res.status});return data
}

// Only reader URLs cross the sharing boundary. Drop incidental query parameters.
function writingURL(lang, id) {
 const url = new URL(location.pathname, location.origin)
 url.searchParams.set('lang', lang)
 url.hash = id
 return url.href
}
const readerNotices = {
 en:['This piece is unavailable in this edition.', 'Delivery unconfirmed. Please retry.', 'Please complete this field.'],
 es:['Este texto no está disponible en esta edición.', 'Envío sin confirmar. Inténtalo de nuevo.', 'Completa este campo.'],
 hi:['यह रचना इस संस्करण में उपलब्ध नहीं है।','भेजने की पुष्टि नहीं हुई। फिर कोशिश करें।','कृपया यह फ़ील्ड भरें।'],
 fr:['Ce texte est indisponible dans cette édition.', 'Envoi non confirmé. Réessayez.', 'Veuillez remplir ce champ.'],
 de:['Dieser Text ist in dieser Ausgabe nicht verfügbar.', 'Versand nicht bestätigt. Bitte erneut versuchen.', 'Bitte dieses Feld ausfüllen.'],
 it:['Il testo non è disponibile in questa edizione.', 'Invio non confermato. Riprova.', 'Compila questo campo.'],
 pt:['O texto não está disponível nesta edição.', 'Envio não confirmado. Tente novamente.', 'Preencha este campo.'],
 ar:['هذا النص غير متاح في هذه النسخة.','لم يتم تأكيد الإرسال. حاول مجددًا.','يرجى ملء هذا الحقل.'],
 zh:['本版本暂无此作品。','发送未确认，请重试。','请填写此栏。'],
 ja:['この版ではこの作品を読むことができません。','送信を確認できません。もう一度お試しください。','この項目を入力してください。'],
 ko:['이 버전에서는 작품을 볼 수 없습니다.', '전송을 확인할 수 없습니다. 다시 시도해 주세요.', '이 항목을 입력해 주세요.'],
 ru:['Это произведение недоступно в данном издании.', 'Отправка не подтверждена. Повторите попытку.', 'Заполните это поле.'],
 tr:['Bu yazı bu sürümde mevcut değil.', 'Gönderim onaylanmadı. Tekrar deneyin.', 'Bu alanı doldurun.'],
 bn:['এই সংস্করণে লেখাটি উপলব্ধ নয়।','পাঠানো নিশ্চিত হয়নি। আবার চেষ্টা করুন।','এই ঘরটি পূরণ করুন।'],
 id:['Tulisan ini tidak tersedia dalam edisi ini.', 'Pengiriman belum dikonfirmasi. Coba lagi.', 'Harap isi kolom ini.']
}
