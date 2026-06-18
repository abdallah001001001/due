import { TrainItem, CategoryData } from "./types";

export const CATEGORIES: CategoryData[] = [
  { id: "nomen", label: "الأسماء (Nomen)", icon: "📖" },
  { id: "verben", label: "الأفعال (Verben)", icon: "⚙️" },
  { id: "saetze", label: "الجمل والمصطلحات (Sätze)", icon: "💬" },
  { id: "zahlen", label: "الأرقام (Zahlen)", icon: "🔢" },
  { id: "farben", label: "الألوان (Farben)", icon: "🎨" },
  { id: "kalender", label: "التقويم والوقت (Kalender)", icon: "📅" }
];

export const DATA: Record<string, TrainItem[]> = {
  nomen: [
    { id: "n1", wort: "der Name", artikel: "der", plural: "die Namen", bedeutung: "الاسم", beispiel: "Mein Name ist Paco." },
    { id: "n2", wort: "der Sitzplan", artikel: "der", plural: "die Sitzpläne", bedeutung: "مخطط الجلوس", beispiel: "Zeichnen Sie einen Sitzplan." },
    { id: "n3", wort: "der Herr", artikel: "der", plural: "die Herren", bedeutung: "السيد", beispiel: "Guten Tag, Herr Rodriguez." },
    { id: "n4", wort: "der Vorname", artikel: "der", plural: "die Vornamen", bedeutung: "الاسم الأول", beispiel: "Mein Vorname ist Nicole." },
    { id: "n5", wort: "der Familienname", artikel: "der", plural: "die Familiennamen", bedeutung: "اسم العائلة", beispiel: "Wie ist Ihr Familienname?" },
    { id: "n6", wort: "der Diplom-Informatiker", artikel: "der", plural: "die Diplom-Informatiker", bedeutung: "مهندس معلوماتية", beispiel: "Ich bin Diplom-Informatiker." },
    { id: "n7", wort: "der Beruf", artikel: "der", plural: "die Berufe", bedeutung: "المهنة", beispiel: "Was sind Sie von Beruf?" },
    { id: "n8", wort: "der Wohnort", artikel: "der", plural: "die Wohnorte", bedeutung: "مكان السكن", beispiel: "Wie ist Ihr Wohnort?" },
    { id: "n9", wort: "der Arbeitgeber", artikel: "der", plural: "die Arbeitgeber", bedeutung: "صاحب العمل", beispiel: "Wie ist Ihr Arbeitgeber?" },
    { id: "n10", wort: "der Vater", artikel: "der", plural: "die Väter", bedeutung: "الأب", beispiel: "Das ist mein Vater." },
    { id: "n11", wort: "der Sohn", artikel: "der", plural: "die Söhne", bedeutung: "الابن", beispiel: "Er ist mein Sohn." },
    { id: "n12", wort: "der Partner", artikel: "der", plural: "die Partner", bedeutung: "الشريك / الزميل", beispiel: "Fragen Sie Ihren Partner." },
    { id: "n13", wort: "der Stammbaum", artikel: "der", plural: "die Stammbäume", bedeutung: "شجرة العائلة", beispiel: "Das ist der Stammbaum." },
    { id: "n14", wort: "der Satz", artikel: "der", plural: "die Sätze", bedeutung: "الجملة", beispiel: "Ergänzen Sie die Sätze." },
    { id: "n15", wort: "der Text", artikel: "der", plural: "die Texte", bedeutung: "النص", beispiel: "Lesen Sie den Text." },
    { id: "n16", wort: "der Buchstabe", artikel: "der", plural: "die Buchstaben", bedeutung: "الحرف الهجائي", beispiel: "Notieren Sie die Buchstaben." },
    { id: "n17", wort: "der Kursteilnehmer", artikel: "der", plural: "die Kursteilnehmer", bedeutung: "المشارك في الدورة", beispiel: "Fragen Sie die Kursteilnehmer." },
    { id: "n18", wort: "der Deutschkurs", artikel: "der", plural: "die Deutschkurse", bedeutung: "دورة اللغة الألمانية", beispiel: "Kursleiter im Deutschkurs." },
    { id: "n19", wort: "der Kursleiter", artikel: "der", plural: "die Kursleiter", bedeutung: "مشرف / مدرس الدورة", beispiel: "Unser Kursleiter heißt Müller." },
    { id: "n20", wort: "der Moment", artikel: "der", plural: "die Momente", bedeutung: "اللحظة", beispiel: "Einen Moment, bitte!" },
    { id: "n21", wort: "der Marktplatz", artikel: "der", plural: "die Marktplätze", bedeutung: "ساحة السوق", beispiel: "Das ist ein Marktplatz." },
    { id: "n22", wort: "der Euro", artikel: "der", plural: "die Euros / Euro", bedeutung: "اليورو", beispiel: "Das kostet einen Euro." },
    { id: "n23", wort: "der Cent", artikel: "der", plural: "die Cents", bedeutung: "السنت", beispiel: "50 Cent, bitte." },
    { id: "n24", wort: "der Norden", artikel: "der", plural: "-", bedeutung: "الشمال", beispiel: "Hamburg liegt im Norden." },
    { id: "n25", wort: "der Süden", artikel: "der", plural: "-", bedeutung: "الجنوب", beispiel: "München liegt im Süden." },
    { id: "n26", wort: "der Osten", artikel: "der", plural: "-", bedeutung: "الشرق", beispiel: "Dresden liegt im Osten." },
    { id: "n27", wort: "der Westen", artikel: "der", plural: "-", bedeutung: "الغرب", beispiel: "Köln liegt im Westen." },
    { id: "n28", wort: "der Gegenstand", artikel: "der", plural: "die Gegenstände", bedeutung: "الشيء / الغرض", beispiel: "Gegenstände auf dem Tisch." },
    { id: "n29", wort: "der Bleistift", artikel: "der", plural: "die Bleistifte", bedeutung: "قلم رصاص", beispiel: "Ist das ein Bleistift?" },
    { id: "n30", wort: "der Kugelschreiber", artikel: "der", plural: "die Kugelschreiber", bedeutung: "قلم حبر جاف", beispiel: "Ein Kugelschreiber." },
    { id: "n31", wort: "der Kuli", artikel: "der", plural: "die Kulis", bedeutung: "قلم حبر (اختصار)", beispiel: "Das ist ein Kuli." },
    { id: "n32", wort: "der Schlüssel", artikel: "der", plural: "die Schlüssel", bedeutung: "المفتاح", beispiel: "Ist das ein Schlüssel?" },
    { id: "n33", wort: "der Radiergummi", artikel: "der", plural: "die Radiergummis", bedeutung: "الممحاة", beispiel: "Ein Radiergummi." },
    { id: "n34", wort: "der Schwamm", artikel: "der", plural: "die Schwämme", bedeutung: "الإسفنجة", beispiel: "Die Tafel mit dem Schwamm wischen." },
    { id: "n35", wort: "der Fehler", artikel: "der", plural: "die Fehler", bedeutung: "الخطأ", beispiel: "Suchen Sie die Fehler." },
    { id: "n36", wort: "der Tisch", artikel: "der", plural: "die Tische", bedeutung: "الطاولة / المكتب", beispiel: "Der Tisch ist modern." },
    { id: "n37", wort: "der Stuhl", artikel: "der", plural: "die Stühle", bedeutung: "الكرسي", beispiel: "Der Stuhl ist aus Holz." },
    { id: "n38", wort: "der Sessel", artikel: "der", plural: "die Sessel", bedeutung: "المقعد المريح", beispiel: "Ein Sessel für das Wohnzimmer." },
    { id: "n39", wort: "der Schrank", artikel: "der", plural: "die Schränke", bedeutung: "الخزانة", beispiel: "Der Schrank ist groß." },
    { id: "n40", wort: "der Kühlschrank", artikel: "der", plural: "die Kühlschränke", bedeutung: "الثلاجة", beispiel: "Der Kühlschrank ist klein." },
    { id: "n41", wort: "der Verkäufer", artikel: "der", plural: "die Verkäufer", bedeutung: "البائع", beispiel: "Der Verkäufer hilft mir." },
    { id: "n42", wort: "der Stock", artikel: "der", plural: "die Stockwerke", bedeutung: "الطابق / الدور", beispiel: "Ich wohne im ersten Stock." },
    { id: "n43", wort: "der Balkon", artikel: "der", plural: "die Balkone", bedeutung: "الشرفة / البلكونة", beispiel: "Die Wohnung hat einen Balkon." },
    { id: "n44", wort: "der Garten", artikel: "der", plural: "die Gärten", bedeutung: "الحديقة", beispiel: "Der Garten hat viele Blumen." },
    { id: "n45", wort: "der Flur", artikel: "der", plural: "die Flure", bedeutung: "الممر / الطرقة", beispiel: "Der Flur ist lang und dunkel." },
    { id: "n46", wort: "der Körper", artikel: "der", plural: "die Körper", bedeutung: "الجسم / البنية", beispiel: "Körper und Gesundheit." },
    { id: "n47", wort: "der Kopf", artikel: "der", plural: "die Köpfe", bedeutung: "الرأس", beispiel: "Mein Kopf tut weh." },
    { id: "n48", wort: "der Arm", artikel: "der", plural: "die Arme", bedeutung: "الذراع", beispiel: "Der Arm ist verletzt." },
    { id: "n49", wort: "der Fuß", artikel: "der", plural: "die Füße", bedeutung: "القدم", beispiel: "Mein Fuß tut weh." },
    { id: "n50", wort: "der Finger", artikel: "der", plural: "die Finger", bedeutung: "الإصبع", beispiel: "Der Finger zeigt auf das Bild." },
    { id: "n51", wort: "der Bauch", artikel: "der", plural: "die Bäuche", bedeutung: "البطن", beispiel: "Ich habe Bauchschmerzen." },
    { id: "n52", wort: "der Rücken", artikel: "der", plural: "die Rücken", bedeutung: "الظهر", beispiel: "Mein Rücken tut weh." },
    { id: "n53", wort: "der Mund", artikel: "der", plural: "die Münder", bedeutung: "الفم", beispiel: "Den Mund öffnen, bitte." },
    { id: "n54", wort: "der Zahn", artikel: "der", plural: "die Zähne", bedeutung: "السن / الضرس", beispiel: "Mein Zahn tut weh." },
    { id: "n55", wort: "der Hals", artikel: "der", plural: "die Hälse", bedeutung: "الحلق / الرقبة", beispiel: "Ich habe Halsschmerzen." },
    { id: "n56", wort: "der Schmerz", artikel: "der", plural: "die Schmerzen", bedeutung: "الألم", beispiel: "Ich habe Schmerzen." },
    { id: "n57", wort: "der Husten", artikel: "der", plural: "-", bedeutung: "السعال / الكحة", beispiel: "Er hat starken Husten." },
    { id: "n58", wort: "der Schnupfen", artikel: "der", plural: "-", bedeutung: "الزكام / الرشح", beispiel: "Ein starker Schnupfen." },
    { id: "n59", wort: "der Arzt", artikel: "der", plural: "die Ärzte", bedeutung: "الطبيب", beispiel: "Ein Termin beim Arzt." },
    { id: "n60", wort: "der Ratschlag", artikel: "der", plural: "die Ratschläge", bedeutung: "النصيحة", beispiel: "Geben Sie Ratschläge." },
    { id: "n61", wort: "der Löffel", artikel: "der", plural: "die Löffel", bedeutung: "الملعقة", beispiel: "Der Löffel ist aus Metall." },
    { id: "n62", wort: "der Topf", artikel: "der", plural: "die Töpfe", bedeutung: "القدر / الطنجرة", beispiel: "Der Topf steht in der Küche." },

    { id: "n63", wort: "das Lied", artikel: "das", plural: "die Lieder", bedeutung: "الأغنية", beispiel: "Wie heißt das Lied?" },
    { id: "n64", wort: "das Gespräch", artikel: "das", plural: "die Gespräche", bedeutung: "المحادثة", beispiel: "Hören Sie das Gespräch." },
    { id: "n65", wort: "das Land", artikel: "das", plural: "die Länder", bedeutung: "البلد", beispiel: "Woher kommen Sie?" },
    { id: "n66", wort: "das Praktikum", artikel: "das", plural: "die Praktika", bedeutung: "التدريب العملي", beispiel: "Ich mache ein Praktikum." },
    { id: "n67", wort: "das Alter", artikel: "das", plural: "-", bedeutung: "العمر", beispiel: "Wie alt bist du?" },
    { id: "n68", wort: "das Bild", artikel: "das", plural: "die Bilder", bedeutung: "الصورة", beispiel: "Sehen Sie die Bilder an." },
    { id: "n69", wort: "das Hobby", artikel: "das", plural: "die Hobbys", bedeutung: "الهواية", beispiel: "Was sind Ihre Hobbys?" },
    { id: "n70", wort: "das Wort", artikel: "das", plural: "die Wörter", bedeutung: "الكلمة", beispiel: "Welche Wörter hören Sie?" },
    { id: "n71", wort: "das Formular", artikel: "das", plural: "die Formulare", bedeutung: "الاستمارة / النموذج", beispiel: "Ergänzen Sie das Formular." },
    { id: "n72", wort: "das Internet", artikel: "das", plural: "-", bedeutung: "الإنترنت", beispiel: "Suchen Sie im Internet." },
    { id: "n73", wort: "das Telefon", artikel: "das", plural: "die Telefone", bedeutung: "الهاتف", beispiel: "Wie ist Ihre Telefonnummer?" },
    { id: "n74", wort: "das Buch", artikel: "das", plural: "die Bücher", bedeutung: "الكتاب", beispiel: "Das ist ein Buch." },
    { id: "n75", wort: "das Handy", artikel: "das", plural: "die Handys", bedeutung: "الهاتف المحمول", beispiel: "Wie ist deine Handynummer?" },
    { id: "n76", wort: "das Papier", artikel: "das", plural: "-", bedeutung: "الورق", beispiel: "Ein Blatt Papier." },
    { id: "n77", wort: "das Wörterbuch", artikel: "das", plural: "die Wörterbücher", bedeutung: "القاموس / المعجم", beispiel: "Ein Wörterbuch benutzen." },
    { id: "n78", wort: "das Holz", artikel: "das", plural: "-", bedeutung: "الخشب", beispiel: "Der Tisch ist aus Holz." },
    { id: "n79", wort: "das Metall", artikel: "das", plural: "-", bedeutung: "المعدن", beispiel: "Das ist aus Metall." },
    { id: "n80", wort: "das Glas", artikel: "das", plural: "die Gläser", bedeutung: "الزجاج", beispiel: "Die Flasche ist aus Glas." },
    { id: "n81", wort: "das Sofa", artikel: "das", plural: "die Sofas", bedeutung: "الأريكة / الكنبة", beispiel: "Das Sofa ist sehr bequem." },
    { id: "n82", wort: "das Bett", artikel: "das", plural: "die Betten", bedeutung: "السرير", beispiel: "Das Bett kostet 199 Euro." },
    { id: "n83", wort: "das Regal", artikel: "das", plural: "die Regale", bedeutung: "الرف / المكتبة", beispiel: "Das Regal ist praktisch." },
    { id: "n84", wort: "das Wohnzimmer", artikel: "das", plural: "die Wohnzimmer", bedeutung: "غرفة المعيشة", beispiel: "Im Wohnzimmer steht ein Sofa." },
    { id: "n85", wort: "das Schlafzimmer", artikel: "das", plural: "die Schlafzimmer", bedeutung: "غرفة النوم", beispiel: "Das Schlafzimmer ist gemütlich." },
    { id: "n86", wort: "das Arbeitszimmer", artikel: "das", plural: "die Arbeitszimmer", bedeutung: "غرفة العمل / المكتب", beispiel: "Ich arbeite im Arbeitszimmer." },
    { id: "n87", wort: "das Kinderzimmer", artikel: "das", plural: "die Kinderzimmer", bedeutung: "غرفة الأطفال", beispiel: "Das Kinderzimmer ist bunt." },
    { id: "n88", wort: "das Bad", artikel: "das", plural: "die Bäder", bedeutung: "الحمام", beispiel: "Das Bad hat eine Badewanne." },
    { id: "n89", wort: "das Stockwerk", artikel: "das", plural: "die Stockwerke", bedeutung: "الطابق", beispiel: "Ich wohne im ersten Stockwerk." },
    { id: "n90", wort: "das Bein", artikel: "das", plural: "die Beine", bedeutung: "الساق / الرِجل", beispiel: "Mein Bein tut weh." },
    { id: "n91", wort: "das Auge", artikel: "das", plural: "die Augen", bedeutung: "العين", beispiel: "Die Augen sind rot." },
    { id: "n92", wort: "das Ohr", artikel: "das", plural: "die Ohren", bedeutung: "الأذن", beispiel: "Ohrenschmerzen haben." },
    { id: "n93", wort: "das Haar", artikel: "das", plural: "die Haare", bedeutung: "الشعر", beispiel: "Seine Haare sind blond." },
    { id: "n94", wort: "das Gesicht", artikel: "das", plural: "die Gesichter", bedeutung: "الوجه", beispiel: "Das Gesicht waschen." },
    { id: "n95", wort: "das Fieber", artikel: "das", plural: "-", bedeutung: "الحمى / الحرارة", beispiel: "Er hat hohes Fieber." },
    { id: "n96", wort: "das Medikament", artikel: "das", plural: "die Medikamente", bedeutung: "الدواء / العلاج", beispiel: "Nehmen Sie das Medikament." },
    { id: "n97", wort: "das Rezept", artikel: "das", plural: "die Rezepte", bedeutung: "الروشتة الطبية", beispiel: "Der Arzt schreibt ein Rezept." },
    { id: "n98", wort: "das Messer", artikel: "das", plural: "die Messer", bedeutung: "السكين", beispiel: "Das Messer ist scharf." },
    { id: "n99", wort: "das Handtuch", artikel: "das", plural: "die Handtücher", bedeutung: "المنشفة", beispiel: "Das Handtuch ist im Bad." },

    { id: "n100", wort: "die Musik", artikel: "die", plural: "-", bedeutung: "الموسيقى", beispiel: "Woher kommt die Musik?" },
    { id: "n101", wort: "die Frau", artikel: "die", plural: "die Frauen", bedeutung: "السيدة / الزوجة", beispiel: "Guten Tag, Frau Wachter." },
    { id: "n102", wort: "die Journalistin", artikel: "die", plural: "die Journalistinnen", bedeutung: "الصحفية", beispiel: "Ich bin Journalistin." },
    { id: "n103", wort: "die Visitenkarte", artikel: "die", plural: "die Visitenkarten", bedeutung: "بطاقة العمل", beispiel: "Sehen Sie die Visitenkarte an." },
    { id: "n104", wort: "die Ausbildung", artikel: "die", plural: "die Ausbildungen", bedeutung: "التدريب المهني", beispiel: "Ich mache eine Ausbildung." },
    { id: "n105", wort: "die Zahl", artikel: "die", plural: "die Zahlen", bedeutung: "الرقم", beispiel: "Zahlen von 0 bis 100." },
    { id: "n106", wort: "die Mutter", artikel: "die", plural: "die Mütter", bedeutung: "الأم", beispiel: "Das ist meine Mutter." },
    { id: "n107", wort: "die Oma", artikel: "die", plural: "die Omas", bedeutung: "الجدة", beispiel: "Das ist meine Oma." },
    { id: "n108", wort: "die Tochter", artikel: "die", plural: "die Töchter", bedeutung: "الابنة", beispiel: "Sie ist meine Tochter." },
    { id: "n109", wort: "die Partnerin", artikel: "die", plural: "die Partnerinnen", bedeutung: "الشريكة / الزميلة", beispiel: "Fragen Sie Ihre Partnerin." },
    { id: "n110", wort: "die Kursteilnehmerin", artikel: "die", plural: "die Kursteilnehmerinnen", bedeutung: "المشاركة في الدورة", beispiel: "Fragen Sie eine Kursteilnehmerin." },
    { id: "n111", wort: "die Entschuldigung", artikel: "die", plural: "die Entschuldigungen", bedeutung: "المعذرة / الاعتذار", beispiel: "Entschuldigung, wie heißen Sie?" },
    { id: "n112", wort: "die Adresse", artikel: "die", plural: "die Adressen", bedeutung: "العنوان", beispiel: "Wie ist Ihre Adresse?" },
    { id: "n113", wort: "die E-Mail", artikel: "die", plural: "die E-Mails", bedeutung: "البريد الإلكتروني", beispiel: "Schreiben Sie eine E-Mail." },
    { id: "n114", wort: "die Postleitzahl", artikel: "die", plural: "die Postleitzahlen", bedeutung: "الرمز البريدي", beispiel: "Wie ist die Postleitzahl?" },
    { id: "n115", wort: "die Straße", artikel: "die", plural: "die Straßen", bedeutung: "الشارع", beispiel: "Ich wohne in der Goethestraße." },
    { id: "n116", wort: "die Stadt", artikel: "die", plural: "die Städte", bedeutung: "المدينة", beispiel: "Stadt: Leipzig." },
    { id: "n117", wort: "die Brille", artikel: "die", plural: "die Brillen", bedeutung: "النظارة", beispiel: "Ist das eine Brille?" },
    { id: "n118", wort: "die Flasche", artikel: "die", plural: "die Flaschen", bedeutung: "الزجاجة / القارورة", beispiel: "Eine Flasche Wasser." },
    { id: "n119", wort: "die Tasche", artikel: "die", plural: "die Taschen", bedeutung: "الحقيبة", beispiel: "Das ist meine Tasche." },
    { id: "n120", wort: "die Uhr", artikel: "die", plural: "die Uhren", bedeutung: "الساعة", beispiel: "Wie spät ist es auf der Uhr?" },
    { id: "n121", wort: "die Geldbörse", artikel: "die", plural: "die Geldbörsen", bedeutung: "محفظة النقود", beispiel: "Das ist eine Geldbörse." },
    { id: "n122", wort: "die Lampe", artikel: "die", plural: "die Lampen", bedeutung: "المصباح", beispiel: "Die Lampe ist aus Kunststoff." },
    { id: "n123", wort: "die Waschmaschine", artikel: "die", plural: "die Waschmaschinen", bedeutung: "الغسالة", beispiel: "Eine Waschmaschine von Bosch." },
    { id: "n124", wort: "die Spülmaschine", artikel: "die", plural: "die Spülmaschinen", bedeutung: "غسالة الأطباق", beispiel: "Die Spülmaschine ist kaputt." },
    { id: "n125", wort: "die Herkunft", artikel: "die", plural: "die Herkünfte", bedeutung: "الأصل / المنشأ", beispiel: "Herkunft und Sprachen." },
    { id: "n126", wort: "die Sprache", artikel: "die", plural: "die Sprachen", bedeutung: "اللغة", beispiel: "Welche Sprachen sprechen Sie?" },
    { id: "n127", wort: "die Woche", artikel: "die", plural: "die Wochen", bedeutung: "الأسبوع", beispiel: "Für zwei Wochen nach Berlin." },
    { id: "n128", wort: "die Nacht", artikel: "die", plural: "die Nächte", bedeutung: "الليلة", beispiel: "In der Nacht schlafe ich." },
    { id: "n129", wort: "die Uhrzeit", artikel: "die", plural: "die Uhrzeiten", bedeutung: "التوقيت / وقت الساعة", beispiel: "Uhrzeiten hören." },
    { id: "n130", wort: "die Stunde", artikel: "die", plural: "die Stunden", bedeutung: "الساعة (60 دقيقة)", beispiel: "Der Kurs dauert zwei Stunden." },
    { id: "n131", wort: "die Minute", artikel: "die", plural: "die Minuten", bedeutung: "الدقيقة", beispiel: "Es ist fünf Minuten vor halb." },
    { id: "n132", wort: "die Freizeit", artikel: "die", plural: "-", bedeutung: "وقت الفراغ", beispiel: "Freizeit und Hobbys." },
    { id: "n133", wort: "die Party", artikel: "die", plural: "die Partys", bedeutung: "الحفلة", beispiel: "Kommst du zu meiner Party?" },
    { id: "n134", wort: "die Wohnung", artikel: "die", plural: "die Wohnungen", bedeutung: "الشقة", beispiel: "Meine Wohnung hat drei Zimmer." },
    { id: "n135", wort: "die Küche", artikel: "die", plural: "die Küchen", bedeutung: "المطبخ", beispiel: "In der Küche koche ich gern." },
    { id: "n136", wort: "die Toilette", artikel: "die", plural: "die Toiletten", bedeutung: "دورة المياه", beispiel: "Wo ist die Toilette, bitte?" },
    { id: "n137", wort: "die Dusche", artikel: "die", plural: "die Duschen", bedeutung: "الدُش", beispiel: "Ich nehme eine Dusche." },
    { id: "n138", wort: "die Miete", artikel: "die", plural: "die Mieten", bedeutung: "الإيجار", beispiel: "Wie hoch ist die Miete?" },
    { id: "n139", wort: "die Hand", artikel: "die", plural: "die Hände", bedeutung: "اليد", beispiel: "Die Hände waschen." },
    { id: "n140", wort: "die Nose", artikel: "die", plural: "die Nasen", bedeutung: "الأنف", beispiel: "Meine Nase ist verstopft." },
    { id: "n141", wort: "die Gesundheit", artikel: "die", plural: "-", bedeutung: "الصحة", beispiel: "Gesundheit und Krankheit." },
    { id: "n142", wort: "die Krankheit", artikel: "die", plural: "die Krankheiten", bedeutung: "المرض", beispiel: "Welche Krankheit hat er?" },
    { id: "n143", wort: "die Medizin", artikel: "die", plural: "-", bedeutung: "الدواء / العلاج", beispiel: "Nehmen Sie die Medizin." },
    { id: "n144", wort: "die Tablette", artikel: "die", plural: "die Tabletten", bedeutung: "القرص الدوائي", beispiel: "Zwei Tabletten am Tag nehmen." },
    { id: "n145", wort: "die Ärztin", artikel: "die", plural: "die Ärztinnen", bedeutung: "الطبيبة", beispiel: "Rufen Sie die Ärztin an." },
    { id: "n146", wort: "die Praxis", artikel: "die", plural: "die Praxen", bedeutung: "العيادة الطبية", beispiel: "Arztpraxis Dr. Weigel." },
    { id: "n147", wort: "die Apotheke", artikel: "die", plural: "die Apotheken", bedeutung: "الصيدلية", beispiel: "Medikamente aus der Apotheke." },
    { id: "n148", wort: "die Anweisung", artikel: "die", plural: "die Anweisungen", bedeutung: "التعليمات / الإرشادات", beispiel: "Anweisungen vom Arzt." },
    { id: "n149", wort: "die Gabel", artikel: "die", plural: "die Gabeln", bedeutung: "الشوكة", beispiel: "Die Gabel liegt auf dem Tisch." },
    { id: "n150", wort: "die Pfanne", artikel: "die", plural: "die Pfannen", bedeutung: "المقلاة", beispiel: "Die Pfanne ist heiß." }
  ],
  verben: [
    { id: "v1", wort: "heißen", bedeutung: "يُدعى / يُسمى", beispiel: "Ich heiße Paco." },
    { id: "v2", wort: "sein", bedeutung: "يكون", beispiel: "Ich bin Nicole." },
    { id: "v3", wort: "kommen", bedeutung: "يأتي", beispiel: "Er kommt aus Mexiko." },
    { id: "v4", wort: "wohnen", bedeutung: "يسكن", beispiel: "Sie wohnen in Berlin." },
    { id: "v5", wort: "machen", bedeutung: "يفعل/يعمل", beispiel: "Ich mache eine Ausbildung." },
    { id: "v6", wort: "arbeiten", bedeutung: "يعمل", beispiel: "Ich arbeite als Journalistin." },
    { id: "v7", wort: "haben", bedeutung: "يملك / لديه", beispiel: "Wir haben ein Kind." },
    { id: "v8", wort: "leben", bedeutung: "يعيش", beispiel: "Wir leben in Frankfurt." },
    { id: "v9", wort: "sprechen", bedeutung: "يتحدث", beispiel: "Ich spreche gut Deutsch." },
    { id: "v10", wort: "studieren", bedeutung: "يدرس", beispiel: "Ich studiere Physik." },
    { id: "v11", wort: "fragen", bedeutung: "يسأل", beispiel: "Fragen Sie Ihre Partnerin." },
    { id: "v12", wort: "lesen", bedeutung: "يقرأ", beispiel: "Lesen Sie den Text." },
    { id: "v13", wort: "schreiben", bedeutung: "يكتب", beispiel: "Schreiben Sie die E-Mail." },
    { id: "v14", wort: "hören", bedeutung: "يستمع", beispiel: "Hören Sie noch einmal." },
    { id: "v15", wort: "sehen", bedeutung: "يرى", beispiel: "Sehen Sie die Fotos an." },
    { id: "v16", wort: "suchen", bedeutung: "يبحث", beispiel: "Ich suche meinen Schlüssel." },
    { id: "v17", wort: "finden", bedeutung: "يجد / يرى رأياً", beispiel: "Wie finden Sie die Kette?" },
    { id: "v18", wort: "verstehen", bedeutung: "يفهم", beispiel: "Ich verstehe das Wort nicht." },
    { id: "v19", wort: "kochen", bedeutung: "يطبخ", beispiel: "Wir kochen heute das Essen." },
    { id: "v20", wort: "gehen", bedeutung: "يذهب", beispiel: "Ich gehe ins Fitnessstudio." },
    { id: "v21", wort: "feiern", bedeutung: "يحتفل", beispiel: "Wir feiern einen Geburtstag." },
    { id: "v22", wort: "dauern", bedeutung: "يستغرق وقتاً", beispiel: "Der Film dauert zwei Stunden." },
    { id: "v23", wort: "beginnen", bedeutung: "يبدأ", beispiel: "Das Konzert beginnt um 20:00." },
    { id: "v24", wort: "mieten", bedeutung: "يستأجر", beispiel: "Ich möchte die Wohnung mieten." },
    { id: "v25", wort: "gefallen", bedeutung: "يعجب", beispiel: "Die Küche gefällt mir sehr." },
    { id: "v26", wort: "nehmen", bedeutung: "يأخذ", beispiel: "Nimm die Tabletten!" },
    { id: "v27", wort: "geben", bedeutung: "يعطي", beispiel: "Der Arzt gibt einen Ratschlag." },
    { id: "v28", wort: "bleiben", bedeutung: "يبقى", beispiel: "Bleiben Sie im Bett!" },
    { id: "v29", wort: "schlafen", bedeutung: "ينام", beispiel: "Sie müssen viel schlafen." },
    { id: "v35", wort: "trinken", bedeutung: "يشرب", beispiel: "Trinken Sie viel Tee." },
    { id: "v31", wort: "fehlen", bedeutung: "ينقص / يشكو", beispiel: "Was fehlt Ihnen?" },
    { id: "v32", wort: "ankreuzen", bedeutung: "يضع علامة X (منفصل)", beispiel: "Ich kreuze die richtige Antwort an." },
    { id: "v33", wort: "zuordnen", bedeutung: "يطابق / يرتب (منفصل)", beispiel: "Ordnen Sie die Sätze zu." },
    { id: "v34", wort: "mitmachen", bedeutung: "يشارك / يساهم (منفصل)", beispiel: "Machen Sie alle mit!" },
    { id: "v30", wort: "aufstehen", bedeutung: "يستيقظ / ينهض (منفصل)", beispiel: "Ich stehe um sechs Uhr auf." },
    { id: "v36", wort: "aufräumen", bedeutung: "يرتب / ينظف (منفصل)", beispiel: "Er räumt die Wohnung auf." },
    { id: "v37", wort: "einkaufen", bedeutung: "يتسوق (منفصل)", beispiel: "Am Nachmittag kaufe ich ein." },
    { id: "v38", wort: "mitbringen", bedeutung: "يحضر معه (منفصل)", beispiel: "Bringst du das Buch mit?" },
    { id: "v39", wort: "anrufen", bedeutung: "يتصل هاتفياً (منفصل)", beispiel: "Ich rufe meine Mutter an." },
    { id: "v40", wort: "fernsehen", bedeutung: "يشاهد التلفاز (منفصل)", beispiel: "Am Abend sieht er fern." },
    { id: "v41", wort: "umziehen", bedeutung: "ينتقل لمنزل جديد / يعزل (منفصل)", beispiel: "Wir ziehen am Samstag nach Leipzig um." },
    { id: "v42", wort: "wehtun", bedeutung: "يؤلم / يوجع (منفصل)", beispiel: "Mein Kopf tut heute sehr weh." }
  ],
  saetze: [
    { id: "s1", wort: "Guten Tag!", bedeutung: "نهار سعيد / طاب يومك", beispiel: "Guten Tag, Herr Müller!" },
    { id: "s2", wort: "Wie geht es dir?", bedeutung: "كيف حالك؟", beispiel: "Hallo, wie geht es dir?" },
    { id: "s3", wort: "Woher kommst du?", bedeutung: "من أين أنت؟", beispiel: "Woher kommst du? Aus Syrien." },
    { id: "s4", wort: "Was sind Sie von Beruf?", bedeutung: "ماذا تعمل كمهنة؟", beispiel: "Was machen Sie beruflich?" },
    { id: "s5", wort: "Wie alt bist du?", bedeutung: "كم عمرك؟", beispiel: "Wie alt bist du? Ich bin dreißig." },
    { id: "s6", wort: "beim Arzt", bedeutung: "عند الطبيب (في العيادة)", beispiel: "Ich habe einen Termin beim Arzt." },
    { id: "s7", wort: "gegen Kopfschmerzen", bedeutung: "ضد / لعلاج صداع الرأس", beispiel: "Eine Tablette gegen Kopfschmerzen." },
    { id: "s8", wort: "Ich bin heute krank.", bedeutung: "أنا مريض اليوم.", beispiel: "krank = مريض" },
    { id: "s9", wort: "Ich bin wieder gesund.", bedeutung: "أنا معافى وبصحة جيدة مجدداً.", beispiel: "gesund = معافى" },
    { id: "s10", wort: "Er ist sehr müde.", bedeutung: "هو متعب / مرهق للغاية.", beispiel: "müde = متعب" },
    { id: "s11", wort: "Ich habe starke Schmerzen.", bedeutung: "لدي آلام قوية وشديدة.", beispiel: "stark = قوي" },
    { id: "s12", wort: "Mein Körper ist schwach.", bedeutung: "جسمي وبنيتي ضعيفة.", beispiel: "schwach = ضعيف" },
    { id: "s13", wort: "Das ist nicht so schlimm.", bedeutung: "هذا ليس سيئاً للغاية.", beispiel: "schlimm = سيء" },
    { id: "s14", wort: "Rufen Sie sofort an.", bedeutung: "اتصل فوراً / حالاً هاتفياً.", beispiel: "sofort = فوراً" },
    { id: "s15", wort: "Nehmen Sie die Medizin regelmäßig.", bedeutung: "خذ الدواء بانتظام.", beispiel: "regelmäßig = بانتظام" },
    { id: "s16", wort: "Was fehlt Ihnen?", bedeutung: "مم تشكو حضرتك؟", beispiel: "سؤال المريض في العيادة" },
    { id: "s17", wort: "Das tut mir leid. Gute Besserung!", bedeutung: "أنا آسف لذلك. أتمنى لك الشفاء العاجل!", beispiel: "Gute Besserung = تمنيات الشفاء" },
    { id: "s18", wort: "Gehen Sie zum Arzt.", bedeutung: "اذهب إلى الطبيب (رسمية)", beispiel: "Imperativ mit Sie" },
    { id: "s19", wort: "Bleib im Bett und schlaf viel.", bedeutung: "ابق في السرير ونم كثيراً (غير رسمية)", beispiel: "Imperativ mit du" },
    { id: "s20", wort: "Was hat der Arzt gesagt?", bedeutung: "ماذا قال الطبيب؟", beispiel: "صيغة السؤال عن التشخيص" },
    { id: "s21", wort: "Ich muss diese Tabletten nehmen.", bedeutung: "يجب عليّ أن آخذ هذه الأقراص الدوائية.", beispiel: "Modalverb müssen" },
    { id: "s22", wort: "Wie spät ist es?", bedeutung: "كم الساعة الآن؟", beispiel: "Wie spät ist es? Es ist drei Uhr." },
    { id: "s23", wort: "Gibt es einen Rabatt?", bedeutung: "هل هناك خصم / تخفيض؟", beispiel: "Gibt es einen Rabatt von zwanzig Prozent?" },
    { id: "s24", wort: "Wie schreibt man das?", bedeutung: "كيف يُكتب هذا؟", beispiel: "Können Sie das bitte buchstabieren?" },
    { id: "s25", wort: "Wie hoch ist die Miete?", bedeutung: "كم يبلغ سعر الإيجار؟", beispiel: "Die Miete ist sechshundert Euro warm." },
    { id: "s26", wort: "Gefällt dir das Badezimmer?", bedeutung: "هل يعجبك الحمام؟", beispiel: "Ja, es gefällt mir sehr." }
  ],
  zahlen: [
    { id: "z0", wort: "null", bedeutung: "0", beispiel: "Die Nummer null." },
    { id: "z1", wort: "eins", bedeutung: "1", beispiel: "Eins, zwei, drei." },
    { id: "z2", wort: "zwei", bedeutung: "2", beispiel: "Ich habe zwei Kinder." },
    { id: "z3", wort: "drei", bedeutung: "3", beispiel: "Drei Personen." },
    { id: "z4", wort: "vier", bedeutung: "4", beispiel: "Vier Jahre alt." },
    { id: "z5", wort: "fünf", bedeutung: "5", beispiel: "Fünf Minuten." },
    { id: "z6", wort: "sechs", bedeutung: "6", beispiel: "Sechs Uhr." },
    { id: "z7", wort: "sieben", bedeutung: "7", beispiel: "Sieben Tage." },
    { id: "z8", wort: "acht", bedeutung: "8", beispiel: "Acht Monate." },
    { id: "z9", wort: "neun", bedeutung: "9", beispiel: "Neun Euro." },
    { id: "z10", wort: "zehn", bedeutung: "10", beispiel: "Es ist zehn Uhr." },
    { id: "z11", wort: "elf", bedeutung: "11", beispiel: "Elf Spieler." },
    { id: "z12", wort: "zwölfe", bedeutung: "12", beispiel: "Zwölf Monate." },
    { id: "z13", wort: "dreizehn", bedeutung: "13", beispiel: "Dreizehn Cent." },
    { id: "z19", wort: "neunzehn", bedeutung: "19", beispiel: "Neunzehn Jahre." },
    { id: "z20", wort: "zwanzig", bedeutung: "20", beispiel: "Zwanzig Euro." },
    { id: "z21", wort: "einundzwanzig", bedeutung: "21", beispiel: "Einundzwanzig Cent." },
    { id: "z30", wort: "dreißig", bedeutung: "30", beispiel: "Dreißig Tage." },
    { id: "z40", wort: "vierzig", bedeutung: "40", beispiel: "Vierzig Prozent." },
    { id: "z50", wort: "fünfzig", bedeutung: "50", beispiel: "Fünfzig Cent." },
    { id: "z60", wort: "sechzig", bedeutung: "60", beispiel: "Sechzig Kilometer." },
    { id: "z70", wort: "siebzig", bedeutung: "70", beispiel: "Siebzig Euro." },
    { id: "z80", wort: "achtzig", bedeutung: "80", beispiel: "Achtzig Prozent." },
    { id: "z90", wort: "neunzig", bedeutung: "90", beispiel: "Neunzig Personen." },
    { id: "z100", wort: "hundert", bedeutung: "100", beispiel: "Hundert Euro." },
    { id: "z200", wort: "zweihundert", bedeutung: "200", beispiel: "Zweihundert Kilometer." },
    { id: "z300", wort: "dreihundert", bedeutung: "300", beispiel: "Dreihundert Euro." },
    { id: "z500", wort: "fünfhundert", bedeutung: "500", beispiel: "Fünfhundert Personen." },
    { id: "z1000", wort: "tausend", bedeutung: "1000", beispiel: "Tausend Euro." }
  ],
  farben: [
    { id: "c1", wort: "rot", bedeutung: "أحمر", beispiel: "Das Auto ist rot." },
    { id: "c2", wort: "blau", bedeutung: "أزرق", beispiel: "Der Himmel ist blau." },
    { id: "c3", wort: "grün", bedeutung: "أخضر", beispiel: "Das Gras ist grün." },
    { id: "c4", wort: "gelb", bedeutung: "أصفر", beispiel: "Die Sonne ist gelb." },
    { id: "c5", wort: "weiß", bedeutung: "أبيض", beispiel: "Der Schnee ist weiß." },
    { id: "c6", wort: "schwarz", bedeutung: "أسود", beispiel: "Die Nacht ist schwarz." },
    { id: "c7", wort: "grau", bedeutung: "رمادي", beispiel: "Der Stein ist grau." },
    { id: "c8", wort: "braun", bedeutung: "بني", beispiel: "Die Erde ist braun." },
    { id: "c9", wort: "orange", bedeutung: "برتقالي", beispiel: "Die Orange ist orange." },
    { id: "c10", wort: "rosa", bedeutung: "وردي / زهري", beispiel: "Die Blume ist rosa." },
    { id: "c11", wort: "violett", bedeutung: "بنفسجي", beispiel: "Das Kleid ist violett." },
    { id: "c12", wort: "lila", bedeutung: "بنفسجي (ليلكي)", beispiel: "Lila Schuhe." }
  ],
  kalender: [
    { id: "k1", wort: "der Monat", artikel: "der", plural: "die Monate", bedeutung: "الشهر", beispiel: "Welcher Monat ist es?" },
    { id: "k2", wort: "der Tag", artikel: "der", plural: "die Tage", bedeutung: "اليوم", beispiel: "Drei Tage in Berlin." },
    { id: "k3", wort: "der Vormittag", artikel: "der", plural: "die Vormittage", bedeutung: "فترة قبل الظهر", beispiel: "Am Vormittag arbeite ich." },
    { id: "k4", wort: "der Mittag", artikel: "der", plural: "die Mittage", bedeutung: "الظهر", beispiel: "Was machst du am Mittag?" },
    { id: "k5", wort: "der Nachmittag", artikel: "der", plural: "die Nachmittage", bedeutung: "فترة بعد الظهر", beispiel: "Am Nachmittag spiele ich." },
    { id: "k6", wort: "der Abend", artikel: "der", plural: "die Abende", bedeutung: "المساء", beispiel: "Was machst du am Abend?" },
    { id: "k7", wort: "der Kalender", artikel: "der", plural: "die Kalender", bedeutung: "التقويم / الأجندة", beispiel: "Sehen Sie den Kalender an." },
    { id: "k8", wort: "der Termin", artikel: "der", plural: "die Termine", bedeutung: "الموعد", beispiel: "Ich habe einen Termin beim Arzt." },
    { id: "k9", wort: "der Geburtstag", artikel: "der", plural: "die Geburtstage", bedeutung: "عيد الميلاد", beispiel: "Herzlichen Glückwunsch!" },
    { id: "k10", wort: "der Ausflug", artikel: "der", plural: "die Ausflüge", bedeutung: "النزهة / الرحلة القصيرة", beispiel: "Wir machen einen Ausflug." },
    { id: "k11", wort: "Januar", artikel: "der", plural: "-", bedeutung: "يناير / كانون الثاني", beispiel: "Der Januar ist kalt." },
    { id: "k12", wort: "Februar", artikel: "der", plural: "-", bedeutung: "فبراير / شباط", beispiel: "Februar ist kurz." },
    { id: "k13", wort: "März", artikel: "der", plural: "-", bedeutung: "مارس / آذار", beispiel: "Im März beginnt der Frühling." },
    { id: "k14", wort: "April", artikel: "der", plural: "-", bedeutung: "أبريل / نيسان", beispiel: "Der April macht, was er will." },
    { id: "k15", wort: "Mai", artikel: "der", plural: "-", bedeutung: "مايو / أيار", beispiel: "Der Mai ist warm." },
    { id: "k16", wort: "Juni", artikel: "der", plural: "-", bedeutung: "يونيو / حزيران", beispiel: "Im Juni ist Sommer." },
    { id: "k17", wort: "Juli", artikel: "der", plural: "-", bedeutung: "يوليو / تموز", beispiel: "Der Juli ist sehr heiß." },
    { id: "k18", wort: "August", artikel: "der", plural: "-", bedeutung: "أغسطس / آب", beispiel: "Urlaub im August." },
    { id: "k19", wort: "September", artikel: "der", plural: "-", bedeutung: "سبتمبر / أيلول", beispiel: "Der September ist windig." },
    { id: "k20", wort: "Oktober", artikel: "der", plural: "-", bedeutung: "أكتوبر / تشرين الأول", beispiel: "Blätter im Oktober." },
    { id: "k21", wort: "November", artikel: "der", plural: "-", bedeutung: "نوفمبر / تشرين الثاني", beispiel: "Nebel im November." },
    { id: "k22", wort: "Dezember", artikel: "der", plural: "-", bedeutung: "ديسمبر / كانون الأول", beispiel: "Schnee im Dezember." }
  ]
};

export const COGNITIVE_IMAGE_MAP: Record<string, string> = {
  "Name": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
  "Lied": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
  "Sitzplan": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
  "Gespräch": "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  "Land": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
  "Musik": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
  "Frau": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
  "Bild": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&q=80",
  "Zahl": "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=400&q=80",
  "rot": "https://images.unsplash.com/photo-1533134486753-c833f95486e1?w=400&q=80",
  "blau": "https://images.unsplash.com/photo-1507499739999-097706ad8914?w=400&q=80",
  "grün": "https://images.unsplash.com/photo-1536147116438-62679a5e01f2?w=400&q=80",
  "Tag": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80",
  "Woche": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80",
  "Körper": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80",
  "Kopf": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&q=80",
  "Arm": "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80",
  "Bein": "https://images.unsplash.com/photo-1529516548873-9ce57c8f155e?w=400&q=80",
  "Fuß": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&q=80",
  "Hand": "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&q=80",
  "Bauch": "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&q=80",
  "Auge": "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&q=80",
  "Ohr": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80",
  "Nase": "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&q=80",
  "Zahn": "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=400&q=80",
  "Haar": "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
  "Gesundheit": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80",
  "Arzt": "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
  "Ärztin": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
  "Apotheke": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80",
  "Medizin": "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&q=80",
  "Tablette": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&q=80",
  "Praxis": "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80"
};

export function getCleanImage(wort: string): string {
  const w = wort.toLowerCase().replace(/^(der|die|das)\s+/i, "").trim();

  // 1. Direct Word Overrides (exact matches or sub-matches)
  if (w.includes("arzt") || w.includes("ärztin") || w.includes("praxis") || w.includes("apotheke") || w.includes("medizin") || w.includes("tablette") || w.includes("medikament") || w.includes("rezept") || w.includes("fieber") || w.includes("husten") || w.includes("schnupfen") || w.includes("krank") || w.includes("schmerz") || w.includes("hals") || w.includes("wehtun") || w.includes("fehlen") || w.includes("besserung") || w.includes("gesundheit")) {
    return "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80"; // high quality medical / health checkup
  }
  if (w.includes("vater") || w.includes("sohn") || w.includes("familie") || w.includes("oma") || w.includes("mutter") || w.includes("tochter") || w.includes("stammbaum")) {
    return "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&q=80"; // family
  }
  if (w.includes("partner") || w.includes("kursteilnehmer") || w.includes("deutschkurs") || w.includes("kursleiter") || w.includes("gespräch") || w.includes("herr") || w.includes("frau") || w.includes("visitenkarte")) {
    return "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80"; // interacting, people / classmates
  }
  if (w.includes("wohnort") || w.includes("miete") || w.includes("wohnung") || w.includes("zimmer") || w.includes("balkon") || w.includes("flur") || w.includes("sessel") || w.includes("schrank") || w.includes("regal") || w.includes("sofa") || w.includes("bett")) {
    return "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80"; // cozy modern room interior
  }
  if (w.includes("tisch") || w.includes("stuhl")) {
    return "https://images.unsplash.com/photo-1577140917170-285929fb55b7?w=400&q=80"; // table chair
  }
  if (w.includes("kühl")) {
    return "https://images.unsplash.com/photo-1571175432290-efb86f4951c8?w=400&q=80"; // fridge
  }
  if (w.includes("küche") || w.includes("pfanne") || w.includes("topf") || w.includes("löffel") || w.includes("gabel") || w.includes("messer") || w.includes("spülmaschine") || w.includes("waschmaschine")) {
    return "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80"; // kitchen cooking
  }
  if (w.includes("bad") || w.includes("dusche") || w.includes("toilette") || w.includes("handtuch")) {
    return "https://images.unsplash.com/photo-1521207418485-99c705420785?w=400&q=80"; // bathroom
  }
  if (w.includes("bleistift") || w.includes("kugelschreiber") || w.includes("kuli") || w.includes("schreiben") || w.includes("schreibt") || w.includes("text") || w.includes("satz") || w.includes("wort") || w.includes("wörterbuch") || w.includes("buchstabe") || w.includes("formular")) {
    return "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=80"; // pencil / writing mockup
  }
  if (w.includes("buch") || w.includes("lesen")) {
    return "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80"; // beautiful library
  }
  if (w.includes("schlüssel")) {
    return "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400&q=80"; // key
  }
  if (w.includes("fehler")) {
    return "https://images.unsplash.com/photo-1594751439417-27ea2a3f9cfb?w=400&q=80"; // correction red
  }
  if (w.includes("lampe")) {
    return "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80"; // light lamp
  }
  if (w.includes("brille")) {
    return "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80"; // eyeglasses
  }
  if (w.includes("flasche") || w.includes("tasche") || w.includes("geldbörse")) {
    return "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&q=80"; // pack items
  }
  if (w.includes("hand") || w.includes("fing") || w.includes("arm") || w.includes("bein") || w.includes("fuß") || w.includes("kopf") || w.includes("bauch") || w.includes("rücken") || w.includes("mund") || w.includes("zahn") || w.includes("ohr") || w.includes("nase") || w.includes("nose") || w.includes("haar") || w.includes("gesicht") || w.includes("körper")) {
    return "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80"; // active human body / wellness / yoga
  }
  if (w.includes("arbeit") || w.includes("beruf") || w.includes("diplom") || w.includes("arbeitgeber") || w.includes("praktikum") || w.includes("journalistin") || w.includes("ausbildung")) {
    return "https://images.unsplash.com/photo-1521791136368-1a46827d0515?w=400&q=80"; // profession office
  }
  if (w.includes("garten") || w.includes("ausflug")) {
    return "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&q=80"; // garden flowers park
  }
  if (w.includes("musik") || w.includes("lied") || w.includes("hören")) {
    return "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80"; // music deck
  }
  if (w.includes("land") || w.includes("herkunft") || w.includes("sprache") || w.includes("norden") || w.includes("süden") || w.includes("osten") || w.includes("westen") || w.includes("stadt") || w.includes("straße") || w.includes("postleitzahl") || w.includes("adresse")) {
    return "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80"; // globus travel map space
  }
  if (w.includes("telefon") || w.includes("handy") || w.includes("anrufen") || w.includes("internet") || w.includes("e-mail")) {
    return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80"; // cell phone tech
  }
  if (w.includes("zeit") || w.includes("uhr") || w.includes("moment") || w.includes("stunde") || w.includes("minute") || w.includes("vormittag") || w.includes("mittag") || w.includes("nachmittag") || w.includes("abend") || w.includes("nacht") || w.includes("kalender") || w.includes("termin")) {
    return "https://images.unsplash.com/photo-1501139083538-0139583c060f?w=400&q=80"; // wall clock hourglass
  }
  if (w.includes("geburtstag") || w.includes("feiern") || w.includes("party")) {
    return "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80"; // happy dynamic confetti
  }
  if (w.includes("markt") || w.includes("verkäufer") || w.includes("euro") || w.includes("cent") || w.includes("rabatt") || w.includes("mieten") || w.includes("einkaufen") || w.includes("geld")) {
    return "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&q=80"; // euro bills transactions
  }
  if (w.includes("freizeit") || w.includes("gefallen") || w.includes("hobby") || w.includes("hobbys")) {
    return "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=400&q=80"; // relaxation blue sea
  }

  // 2. Colors Overrides
  if (w === "rot") return "https://images.unsplash.com/photo-1533134486753-c833f95486e1?w=400&q=80";
  if (w === "blau") return "https://images.unsplash.com/photo-1507499739999-097706ad8914?w=400&q=80";
  if (w === "grün") return "https://images.unsplash.com/photo-1536147116438-62679a5e01f2?w=400&q=80";
  if (w === "gelb") return "https://images.unsplash.com/photo-1505236858219-8359eb29e3a9?w=400&q=80";
  if (w === "weiß") return "https://images.unsplash.com/photo-1501747315-124a0eaca060?w=400&q=80";
  if (w === "schwarz") return "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=400&q=80";
  if (w === "grau") return "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=400&q=80";
  if (w === "braun") return "https://images.unsplash.com/photo-1513135557534-682d54dfaf1d?w=400&q=80";
  if (w === "orange") return "https://images.unsplash.com/photo-1511124699543-debc59bc2ae1?w=400&q=80";
  if (w === "rosa") return "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400&q=80";
  if (w === "violett" || w === "lila") return "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&q=80";

  // 3. Calendar Month Overrides
  if (w === "januar" || w === "februar") return "https://images.unsplash.com/photo-1482867996988-2faec3cbb4f9?w=400&q=80";
  if (w === "märz") return "https://images.unsplash.com/photo-1490750967868-88aa348d51fc?w=400&q=80";
  if (w === "april") return "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=400&q=80";
  if (w === "mai") return "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=80";
  if (w === "juni" || w === "juli" || w === "august") return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80";
  if (w === "september" || w === "oktober" || w === "november") return "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80";
  if (w === "dezember") return "https://images.unsplash.com/photo-1512253011111-c11df83edde3?w=400&q=80";

  // 4. Numbers Overrides
  const numbersKeys = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "zwölfe", "dreizehn", "neunzehn", "zwanzig", "einundzwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig", "hundert", "zweihundert", "dreihundert", "fünfhundert", "tausend"];
  if (numbersKeys.includes(w)) {
    return "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=400&q=80";
  }

  // 5. Default high quality positive educational vibe
  const fromMap = COGNITIVE_IMAGE_MAP[wort];
  return fromMap || "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80";
}
