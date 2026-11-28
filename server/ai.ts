import { GoogleGenAI } from '@google/genai';
import type { AIStorytellerResponse } from '../src/types/index.js';

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10);
}

function getGenAIClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) return null;
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY!.trim() });
}

export async function generateStorytellerOutput(params: {
  storyTitle: string;
  pageTitle?: string;
  pageNarration?: string;
  ageGroup: string;
  language: 'id' | 'en';
  taskType: 'simplify' | 'translate' | 'moral-and-questions' | 'custom-story';
  customTheme?: string;
}): Promise<AIStorytellerResponse> {
  const client = getGenAIClient();
  const { storyTitle, pageTitle, pageNarration, ageGroup, language, taskType, customTheme } = params;

  if (client) {
    const langName = language === 'en' ? 'English' : 'Bahasa Indonesia';
    const systemPrompt = `Anda adalah Kinder AI Storyteller, pendongeng profesional khusus Pendidikan Anak Usia Dini (PAUD).
Aturan WAJIB:
- Gunakan kalimat pendek, hangat, ramah anak usia ${ageGroup}, mudah dipahami.
- DILARANG menampilkan adegan kekerasan eksplisit, kutukan menakutkan, atau trauma bagi anak usia dini.
- Untuk cerita rakyat seperti Malin Kundang, pertahankan nilai inti menghormati orang tua, kasih sayang, dan kerendahan hati tanpa adegan menakutkan.
- Jawab SELALU dalam JSON valid dengan struktur persis:
{
  "title": "judul",
  "narration": "narasi cerita ramah anak",
  "moralMessage": "pesan moral singkat",
  "simpleQuestions": ["pertanyaan 1", "pertanyaan 2", "pertanyaan 3"],
  "postReadingActivities": ["ide aktivitas 1", "ide aktivitas 2"]
}`;

    const userPrompt =
      taskType === 'custom-story'
        ? `Buat cerita anak baru dalam ${langName} untuk usia ${ageGroup} dengan tema "${customTheme || storyTitle}".`
        : taskType === 'translate'
        ? `Adaptasikan dan terjemahkan bagian cerita "${storyTitle}" (${pageTitle || ''}) ke dalam ${langName} yang sederhana dan ceria untuk anak usia ${ageGroup}. Teks dasar: ${pageNarration || storyTitle}`
        : taskType === 'moral-and-questions'
        ? `Berdasarkan cerita "${storyTitle}" (${pageTitle || ''}), buat ringkasan narasi hangat, pesan moral, 3 pertanyaan sederhana untuk anak usia ${ageGroup}, dan 2 ide aktivitas setelah membaca dalam ${langName}. Teks dasar: ${pageNarration || storyTitle}`
        : `Sederhanakan narasi cerita "${storyTitle}" (${pageTitle || ''}) agar sangat ramah dibacakan untuk anak usia ${ageGroup} dalam ${langName}. Teks dasar: ${pageNarration || storyTitle}`;

    try {
      const response = await client.models.generateContent({
        model: GEMINI_MODEL,
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const raw = response.text?.trim() || '';
      const parsed = JSON.parse(raw) as Partial<AIStorytellerResponse>;
      return {
        mode: 'gemini',
        title: parsed.title || storyTitle,
        ageGroup,
        language,
        narration: parsed.narration || pageNarration || '',
        moralMessage: parsed.moralMessage || '',
        simpleQuestions: Array.isArray(parsed.simpleQuestions) ? parsed.simpleQuestions : [],
        postReadingActivities: Array.isArray(parsed.postReadingActivities) ? parsed.postReadingActivities : [],
      };
    } catch (error) {
      console.error('Gemini storyteller error:', error);
    }
  }

  // Honest offline curated response when GEMINI_API_KEY is not configured yet
  const isEn = language === 'en';
  const isMalin = storyTitle.toLowerCase().includes('malin');

  if (isEn) {
    return {
      mode: 'offline-curated',
      notice:
        'Mode Kurasi Offline: Tambahkan GEMINI_API_KEY pada file .env backend untuk menghasilkan variasi cerita generatif langsung dari Gemini API.',
      title: customTheme ? `Story Idea: ${customTheme}` : `${storyTitle} (${ageGroup} Edition)`,
      ageGroup,
      language: 'en',
      narration: isMalin
        ? `Little Malin lived happily by the blue sea with his loving mother. Before he sailed on a big boat, Mother packed a floral three-tier lunchbox full of warm food and love. Years later, Malin returned as a successful trader. When he saw Mother smiling on the wooden pier, he remembered her warm lunchbox, let go of his pride, and gave her the biggest, kindest hug!`
        : pageNarration ||
          `Once upon a sunny morning, friends in ${customTheme || storyTitle} learned how kindness, teamwork, and listening to one another make every adventure bright and joyful.`,
      moralMessage: isMalin
        ? 'Always love, honor, and remember your parents, and stay humble no matter how big your achievements are.'
        : 'Be kind, stay curious, think calmly, and always help your friends and family.',
      simpleQuestions: isMalin
        ? [
            'What special lunchbox did Mother give Malin before he sailed?',
            'How did Malin feel when he remembered his mother’s kindness?',
            'What is one sweet way you can say thank you to Mom or Dad today?',
          ]
        : [
            `Who was your favorite character in "${storyTitle}"?`,
            'What kind action happened in the story?',
            'How can we practice this lesson in our classroom today?',
          ],
      postReadingActivities: [
        'Draw a cheerful picture of your favorite scene using crayons and share its story with a friend.',
        'Practice a 3-minute polite greeting & thank-you roleplay together as a class.',
      ],
    };
  }

  return {
    mode: 'offline-curated',
    notice:
      'Mode Kurasi Offline: Tambahkan GEMINI_API_KEY pada file .env backend untuk mengaktifkan narasi generatif Gemini secara langsung.',
    title: customTheme ? `Cerita Pendek: ${customTheme}` : `${storyTitle} (Versi Ramah Usia ${ageGroup})`,
    ageGroup,
    language: 'id',
    narration: isMalin
      ? `Di rumah kayu pinggir pantai yang biru, Malin kecil tumbuh bersama Ibu yang sangat menyayanginya. Saat Malin hendak berlayar, Ibu membekalinya rantang bunga berisi masakan hangat penuh doa. Bertahun-tahun kemudian, Malin pulang dengan kapal besar. Saat melihat Ibu di dermaga, Malin teringat kasih sayang Ibu, melepaskan rasa sombongnya, lalu memeluk Ibu dengan penuh hormat dan kasih sayang.`
      : pageNarration ||
        `Pada suatu pagi yang cerah, tokoh-tokoh dalam cerita "${customTheme || storyTitle}" belajar bahwa sikap ramah, saling menolong, dan keberanian selalu membawa kebahagiaan bersama.`,
    moralMessage: isMalin
      ? 'Selalu menghormati dan menyayangi orang tua, mengingat jasa ibu, serta tetap rendah hati walau sudah sukses.'
      : 'Berbuat baik, bersikap jujur, bekerja sama, dan menghargai teman membuat belajar semakin menyenangkan.',
    simpleQuestions: isMalin
      ? [
          'Benda apa yang diberikan Ibu kepada Malin sebagai bekal berlayar?',
          'Mengapa kita tidak boleh bersikap sombong kepada orang tua?',
          'Kegiatan menyenangkan apa yang ingin kamu lakukan bersama Ibu atau Ayah hari ini?',
        ]
      : [
          `Siapa tokoh yang paling kamu sukai dalam cerita "${storyTitle}"?`,
          'Perbuatan baik apa yang bisa kita tiru dari cerita ini?',
          'Bagaimana perasaanmu setelah mendengarkan cerita ini bersama teman-teman?',
        ],
    postReadingActivities: [
      'Menggambar tokoh favorit atau kartu ucapan terima kasih untuk keluarga menggunakan krayon warna-warni.',
      'Bermain peran sederhana (3-5 menit) mempraktikkan kata ajaib: tolong, maaf, dan terima kasih.',
    ],
  };
}
