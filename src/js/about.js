const about = document.getElementById("about");

const title = [
  "Alinino.az saytı",
  "Əli və Nino Kitab Mağazaları Şəbəkəsi",
  "Ödəniş və zəmanət",
  "Dəstək",
];

const text = [
  "Alinino.az saytı 10 ildən çoxdur ki, Azərbaycanda operativ satış və çatdırılma xidməti göstərən onlayn satış mağazasıdır. Sayt öz müştərilərinə Azərbaycan, Türk, Rus, İngilis, Alman və Fransız dillərində kitablarla yanaşı, sərfəli qiymətlə minlərlə oyuncaq, elektronika, keyfiyyətli kosmetika və parfümeriya, idman malları, məktəb ləvazimatları, Lego konstruktorları, dünyanın ən məşhur markalarından (Ravensburger, Clementoni, Educo, Anatolian və s.) uşaqlar və böyüklər üçün pazllar, qadın geyimləri, qida məhsulları,musiqi, ev tekstili, bağ mövsümünə dair hər şey və s. təqdim edir.Peşəkar və operativ çatdırılma xidməti sayəsində Alinino.az  saytı Azərbaycanın bütün rayon və şəhərlərinə, Bakıda və dünyanın bütün ölkələrindəki bütün ünvanlara çatdırılmanı həyata keçirir. Sayt Bakı daxilində çatdırılmanı 24 saat ərzində təmin edir. Alinino.az saytı hər zaman öz müştərilərini düşünərək yüksək endirim kampaniyaları, fərqli endirim fürsətləri və müxtəlif kampaniyalar təşkil edir.Əlaqə:Whatsapз: (+994 51) 312 24 40 Tel: (+994 12) 431 40 67",
  "Əli və Nino Kitab Mağazaları Şəbəkəsi, Azərbaycanda 2005-ci ildən fəaliyyət göstərən ən böyük  kitab və oyuncaqlar şəbəkəsidir. Bakı, Əli və Nino-nun satış mağazaları Bakının bütün böyük ticarət mərkəzlərində və ən önəmli bütün ünvanlarında toplam 11 mağaza ilə öz müştərilərinin xidmətindədir. Əli və Nino Kitab Mağazaları Şəbəkəsi öz alıcılarına 40 mindən çox adda Azərbaycan, türk, rus, ingilis, alman və fransız dillərində klassik və müasir kitabla, uşaq kitabları, dərsliklər və elmi nəşrlər, bədii kitablar təklif edir.Mağazalarımızda həmçinin, incəsənət və dizaynla bağlı çox sayda kitab, səyahət bələdçiləri, dəftərxana ləvazimatları, pazllar, oyunlar, əlfəcinlər, oyuncaqlar və digər məhsullar var. Əli və Nino Mağazalar Şəbəkəsi alıcılarına 50-dən çox Azərbaycan, türk, rus və xarici nəşriyyatların məhsullarını təqdim edir.Əli və Nino Azərbaycanda Lego, Ravensburger, Clementoni, ArtPuzzle, Educa Puzzle, Taktik Games və Fujifilm Instax Kameralarınının distribüteridir.Şəbəkənin rəsmi saytı Alinino.az  Bakıya, Azərbaycan bölgələrinə və bütün dünyaya gündəlik yüzlərlə sifariş göndərən və daim inkişaf edən bir onlayn mağazadır.Markanın sahibi: Ali ve Nino Yayim Mmc Mmc (VÖEN 1402996251), icraçı direktoru xanım Nigar Köçərlidir.Tel: (+99412) 493-04-12 E-mail: info@alinino.az",
  "Təhlükəsiz ödəniş və geri qaytarma zəmanəti veririk.",
  "24/7 müştəri dəstəyi ilə xidmətinizdəyik.",
];

const img = [
  "https://static.insales-cdn.com/r/a6oacmKATXo/rs:fill-down:1240:930:1/q:85/plain/files/1/4643/40309283/original/_%C6%8Fli_v%C9%99_Nino_-3.jpeg@webp",
  "https://static.insales-cdn.com/r/dxG-armeMn4/rs:fill-down:1240:930:1/q:85/plain/files/1/4677/40309317/original/_%C6%8Fli_v%C9%99_Nino_-5.jpeg@webp",
  "https://static.insales-cdn.com/r/1jOTZUSQ9QU/rs:fill-down:1240:930:1/q:85/plain/files/1/4796/40309436/original/IMG_6504__1_.jpeg@webp",
  "https://static.insales-cdn.com/r/QDOOYLq5X6Y/rs:fill-down:1240:930:1/q:85/plain/files/1/4794/40309434/original/%C6%8Fli_v%C9%99_Nino_-_11.jpeg@webp",
];

let kod = "";

title.forEach((t, i) => {
  kod += `
    <div class="bg-white rounded-xl shadow overflow-hidden w-[460px]">
      <img src="${img[i]}" class="w-full h-[400px] object-cover">
      <div class="p-5">
        <h2 class="text-xl font-bold mb-2">${t}</h2>
        <p class="text-gray-700">${text[i]}</p>
      </div>
    </div>
  `;
});

about.innerHTML = kod;

const btn = document.getElementById("katalogBtn");
const menu = document.getElementById("katalogMenu");

btn.onclick = (e) => {
  e.stopPropagation();
  menu.classList.toggle("hidden");
};

document.onclick = () => {
  menu.classList.add("hidden");
};

const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

function openDrawer() {
  overlay.classList.remove("hidden");
  drawer.classList.remove("-translate-x-full");
}

function closeDrawer() {
  overlay.classList.add("hidden");
  drawer.classList.add("-translate-x-full");
}

menuBtn?.addEventListener("click", openDrawer);
closeBtn?.addEventListener("click", closeDrawer);
overlay?.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});
