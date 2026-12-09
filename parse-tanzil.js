// parse-tanzil.js
const axios = require('axios');
const fs = require('fs');

// Number of Ayahs in each of the 114 Surahs (Required to map global Ayah # to Surah/Ayah #)
const ayahCounts = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135,
  112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53,
  89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12,
  12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26,
  30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6
];

async function downloadAndParse() {
  console.log('📥 Downloading verified Uthmani text from Tanzil.net...');
  const arabicRes = await axios.get('http://tanzil.net/pub/quran-uthmani.txt');
  
  console.log('📥 Downloading verified English translation (Sahih International) from Tanzil.net...');
  const englishRes = await axios.get('http://tanzil.net/pub/en.sahih.txt');

  const arabicLines = arabicRes.data.trim().split('\n');
  const englishLines = englishRes.data.trim().split('\n');

  const quranData = [];
  let globalAyahIndex = 0;

  console.log('🔄 Parsing and grouping into Surahs...');
  for (let surahNum = 0; surahNum < 114; surahNum++) {
    const surahAyahCount = ayahCounts[surahNum];
    const ayahs = [];

    for (let i = 0; i < surahAyahCount; i++) {
      ayahs.push({
        ayahNumber: i + 1,
        arabic: arabicLines[globalAyahIndex],
        english: englishLines[globalAyahIndex]
      });
      globalAyahIndex++;
    }

    quranData.push({
      surahNumber: surahNum + 1,
      ayahs: ayahs
    });
  }

  // Save to the public folder so the frontend can access it
  fs.writeFileSync('public/quran.json', JSON.stringify(quranData, null, 2));
  console.log('✅ Successfully created public/quran.json!');
}

downloadAndParse().catch(console.error);
