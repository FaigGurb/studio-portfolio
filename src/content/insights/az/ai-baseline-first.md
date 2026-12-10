---
title: Süni intellektlə avtomatlaşdırmaya modeldən yox, baza həllindən başlayın
description: Süni intellekt layihəsinin qurulmağa dəyib-dəymədiyini öyrənməyin ən ucuz yolu işləyə biləcək ən sadə həlli sınamaqdır.
date: 2026-12-09
translationKey: ai-baseline-first
tags: [süni intellekt, avtomatlaşdırma, mühəndislik]
---

Bir çox süni intellekt layihəsi texnologiya seçimi ilə başlayır: *bunun üçün böyük dil modelindən istifadə etməliyik*. Biz daha kiçik sualla başlamağı üstün tuturuq: *işləyə biləcək ən sadə həll nədir və o nə qədər yaxşıdır?*

## Baza həlli

Baza həlli qəsdən sadə saxlanılan həlldir: açar söz qaydası, cədvəl düsturu və ya bir neçə yüz real nümunə üzərində öyrədilmiş kiçik statistik model. Onu qurmaq ucuz, işlətmək ucuz və başa düşmək asandır.

Laboratoriyadakı [Mesaj Marşrutlayıcısı](/az/work/lab-message-router/) buna nümunədir. Bu, bir neçə onillik yaşı olan ideyaya, Naive Bayes təsnifatçısına əsaslanır və cəmi bir neçə onluq cümlə üzərində öyrədilib. Brauzerinizdə bir neçə kilobayt kodla işləyir. Hazır məhsul səviyyəsində deyil, amma tipik mesajların çoxunu artıq düzgün yönləndirir və problemin formasını dərhal göstərir.

## Baza həlli sizə nə deyir

1. **Məlumatın ideyanı dəstəkləyib-dəstəkləmədiyini.** Sadə model heç bir siqnal tapa bilmirsə, böyük model çox vaxt sadəcə daha inamla səhv edəcək.
2. **"Yaxşı"nın nə demək olduğunu.** Baza həlli üçün rəqəm əldə edəndən sonra daha bahalı yanaşmanın həqiqətən daha yaxşı olub-olmadığını və nə qədər yaxşı olduğunu qiymətləndirə bilərsiniz.
3. **Çətin halların harada olduğunu.** Baza həllinin səhv etdiyi mesajlar məhz öyrənməyə dəyər olanlardır və çox vaxt insanın idarə etməyə davam etməli olduğu hallardır.

## Sonra qərar verin

Bəzən baza həlli kifayət edir və layihə aylar yox, günlər ərzində bitir. Bəzən isə aydın şəkildə kifayət etmir və siz hər sorğunun istismar xərci daxil olmaqla, nəyin əvəzini ödədiyinizi dəqiq bilərək daha böyük modelə keçirsiniz.

Hər iki halda qərarı sübutla verirsiniz. Süni intellekt işinin bizim üçün ən vacib hissəsi budur.
