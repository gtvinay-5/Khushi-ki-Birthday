KHUSHI — A BIRTHDAY WORLD MADE WITH LOVE ❤️
GitHub par daalne ke liye ready package
========================================

YEH PACKAGE KAISE USE KARNA HAI
1) Is ZIP ko unzip karo.
2) Poori files GitHub repository mein upload kar do
   (folder structure same rakho: index.html, css/, js/, assets/).
3) Repository ki Settings → Pages mein jaakar source "main branch"
   select karo. Website ka link ban jayega:
   https://<aapka-username>.github.io/<repository-naam>/
4) Apni photos/videos wahan replace kar do — neeche samjhaya hai.

------------------------------------------------------------
APNI 4 PHOTOS KAHAN LAGANI HAIN (sabse important)
------------------------------------------------------------
Sirf 4 photo slots hain. Apni photo files ko inhi naamon se
assets/photos/ folder mein daal dena (purani file replace karke):

  assets/photos/photo1.jpg  -> sabse pyaari photo (gallery mein pehli)
  assets/photos/photo2.jpg  -> dusri best photo
  assets/photos/photo3.jpg  -> teesri best photo
  assets/photos/photo4.jpg  -> sabse emotional/favourite photo (aakhri)

GitHub par: photo file kholo → pencil icon (edit) → "Upload files"
ya file delete karke wahi naam ki nayi file upload kar do.
Naam bilkul same rakhna (photo1.jpg, photo2.jpg...) warna photo
nahi dikhegi.

Video lagana hai to: assets/videos/memory-video1.mp4 ko apni
video se replace kar do (naam same rakho).
Music lagana hai to: assets/music/birthday-song.mp3 ko apne
gaane se replace kar do (naam same rakho).

------------------------------------------------------------
MESSAGES (WISHES / LETTERS) KAHAN BADLE JAYENGE
------------------------------------------------------------
Saare messages ek hi file mein hain: js/script.js
Usmein ★★★ OWNER ★★★ likhe hue comments dhundo:

  1) WISHES — "WISH_POOL" wali list mein har line ek wish hai.
     Apna message quotes ke andar likh do.
  2) LETTERS — "LETTERS" wali list mein har letter ka text hai.
     Apna message "text:" ke quotes ke andar likh do.
     Letter ka title bhi badal sakte ho.
  3) PHOTOS ke captions — MEDIA wali list mein har photo ke
     saamne caption likha hai, use bhi badal sakte ho.

Dhyan do: text hamesha quotes (') ke andar hi likhna, aur har
line ke end mein comma (,) rakho — warna website ruk jayegi.

------------------------------------------------------------
COUNTDOWN ON / OFF KARNA
------------------------------------------------------------
js/script.js mein COUNTDOWN_ENABLED naam ka switch hai:
  true  = countdown ON (31 Dec ko gate+countdown, 1 Jan midnight
          par birthday khulega)  ← final surprise ke liye yahi rakho
  false = countdown OFF (website seedha birthday experience kholegi)
Agar aap khud poora website dekhna chahte ho to false kar do,
kaam ho jaye to wapas true kar dena.

------------------------------------------------------------
NOTE
------------------------------------------------------------
- Countdown hamesha IST (India time) par chalta hai, phone ke
  timezone se koi farak nahi padta.
- Website bina internet ke bhi chalti hai (sirf fonts online
  load hote hain agar net ho to).
- Koi API key, koi paid cheez nahi chahiye.
