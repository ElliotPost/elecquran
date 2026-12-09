// app/surah/[id]/page.tsx
import { notFound } from 'next/navigation';

// Read the JSON file we generated
import quranData from '../../../public/quran.json';

export default function SurahPage({ params }: { params: { id: string } }) {
  const surahId = parseInt(params.id);
  const surah = quranData.find((s: any) => s.surahNumber === surahId);

  if (!surah) return notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      {/* Surah Header */}
      <div className="text-center mb-12 border-b border-stone-300 dark:border-stone-700 pb-8">
        <h1 className="text-4xl font-bold mb-2 text-emerald-800 dark:text-emerald-400">
          Surah {surah.surahNumber}
        </h1>
        <p className="text-stone-500 dark:text-stone-400">
          {surah.ayahs.length} Ayahs
        </p>
      </div>

      {/* Bismillah (except for Surah 9) */}
      {surah.surahNumber !== 9 && (
        <div className="text-center text-3xl mb-10 font-amiri text-stone-700 dark:text-stone-300" dir="rtl">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </div>
      )}

      {/* Ayahs List */}
      <div className="space-y-8">
        {surah.ayahs.map((ayah: any) => (
          <div key={ayah.ayahNumber} className="bg-white dark:bg-stone-800 p-6 rounded-xl shadow-sm border border-stone-200 dark:border-stone-700">
            
            {/* Arabic Text */}
            <div className="text-right mb-4" dir="rtl">
              <p className="text-3xl leading-[2.5] font-amiri text-stone-900 dark:text-stone-100">
                {ayah.arabic} 
                <span className="text-emerald-600 dark:text-emerald-400 text-2xl mx-2">
                  ۝{ayah.ayahNumber}
                </span>
              </p>
            </div>

            {/* English Translation */}
            <div className="text-left border-t border-stone-100 dark:border-stone-700 pt-4">
              <p className="text-lg text-stone-600 dark:text-stone-300 leading-relaxed">
                {ayah.english}
              </p>
            </div>

          </div>
        ))}
      </div>
    </main>
  );
}
