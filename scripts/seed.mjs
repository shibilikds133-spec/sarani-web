import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

// Read .env file manually since node --env-file might not be available or used correctly
const envPath = path.resolve('.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of envConfig) {
    if (line.includes('=')) {
      const [key, ...value] = line.split('=');
      process.env[key.trim()] = value.join('=').trim().replace(/(^"|"$)/g, '');
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase URL or Key in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const mockArticles = [
  {
    title: 'സ്വപ്നങ്ങൾക്കൊരു ചിറക്',
    slug: 'swapnangalkkoru-chirak',
    author_name: 'ആര്യൻ തോമസ്',
    excerpt: 'വിദ്യാർത്ഥികളുടെ സ്വപ്നങ്ങൾക്ക് ചിറക് നൽകാൻ ഈ ലേഖനം സഹായിക്കും...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'ഓരോ കുട്ടിക്കും തന്റേതായ സ്വപ്നങ്ങളുണ്ട്. അവരെ പ്രോത്സാഹിപ്പിക്കാൻ നാം ബാധ്യസ്ഥരാണ്.' }] },
        { type: 'image', attrs: { src: '/sarani/article-sun.png', alt: 'Dreams', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'വിദ്യാർത്ഥികൾ ഭാവി വാഗ്ദാനങ്ങളാണ്. അവരുടെ കഴിവുകളെ പരിപോഷിപ്പിക്കാൻ നമുക്ക് ഒന്നിച്ച് നിൽക്കാം.' }] }
      ]
    },
    cover_image_url: '/sarani/article-sun.png',
    read_time_minutes: 3,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'വായന ഒരു ജീവിതശൈലി',
    slug: 'vayana-oru-jeevithashaili',
    author_name: 'നിമിഷ കെ.',
    excerpt: 'വായനയുടെ പ്രാധാന്യത്തെക്കുറിച്ചുള്ള ഒരു ലഘു ലേഖനം...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'പുസ്തകങ്ങൾ നമ്മുടെ ഏറ്റവും നല്ല സുഹൃത്തുക്കളാണ്. വായന നമ്മുടെ മനസ്സിനെ കൂടുതൽ വിശാലമാക്കുന്നു.' }] },
        { type: 'image', attrs: { src: '/sarani/article-book.png', alt: 'Books', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'ഓരോ ദിവസവും കുറച്ച് സമയമെങ്കിലും വായനയ്ക്കായി മാറ്റിവെക്കാൻ നാം ശ്രമിക്കണം.' }] }
      ]
    },
    cover_image_url: '/sarani/article-book.png',
    read_time_minutes: 4,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'പരിസ്ഥിതി: നമ്മോട് ഉത്തരവാദിത്വം',
    slug: 'paristhithi-utharavadithwam',
    author_name: 'അലീന മാത്യു',
    excerpt: 'പരിസ്ഥിതി സംരക്ഷണത്തിന്റെ പ്രാധാന്യം ഓർമ്മിപ്പിക്കുന്ന ലേഖനം...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'നമ്മുടെ ഭൂമി ഒരു വിസ്മയമാണ്. ഈ ഹരിത ഭൂമിയെ കാത്തുസൂക്ഷിക്കേണ്ടത് നമ്മുടെ കടമയാണ്.' }] },
        { type: 'image', attrs: { src: '/sarani/article-plant.png', alt: 'Nature', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'മരങ്ങൾ വെച്ചുപിടിപ്പിച്ചും പ്ലാസ്റ്റിക് ഉപയോഗം കുറച്ചും നമുക്ക് പരിസ്ഥിതിയെ സംരക്ഷിക്കാം.' }] }
      ]
    },
    cover_image_url: '/sarani/article-plant.png',
    read_time_minutes: 5,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'സാങ്കേതികവിദ്യയും ഭാവി തലമുറയും',
    slug: 'technology-future-gen',
    author_name: 'മുഹമ്മദ് ഷാൻ',
    excerpt: 'സാങ്കേതികവിദ്യ വിദ്യാർത്ഥികളുടെ ജീവിതത്തിൽ വരുത്തുന്ന മാറ്റങ്ങൾ...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'സാങ്കേതികവിദ്യ ഇന്ന് നമ്മുടെ നിത്യജീവിതത്തിന്റെ ഭാഗമായി മാറിക്കഴിഞ്ഞു.' }] },
        { type: 'image', attrs: { src: '/sarani/article-sun.png', alt: 'Tech', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'വിദ്യാഭ്യാസ രംഗത്ത് ടെക്നോളജി വലിയ വിപ്ലവമാണ് സൃഷ്ടിച്ചിരിക്കുന്നത്. ഇതിനെ ശരിയായി ഉപയോഗിക്കാൻ നാം പഠിക്കണം.' }] }
      ]
    },
    cover_image_url: '/sarani/article-sun.png',
    read_time_minutes: 4,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'കലയും സാഹിത്യവും വിദ്യാർത്ഥികളിൽ',
    slug: 'art-literature-students',
    author_name: 'രമ്യ വി.',
    excerpt: 'കലയും സാഹിത്യവും വിദ്യാർത്ഥികളുടെ വളർച്ചയിൽ എങ്ങനെ പങ്കുവഹിക്കുന്നു...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'കലയും സാഹിത്യവും വെറും വിനോദമല്ല, മറിച്ച് മാനസിക വളർച്ചയ്ക്കുള്ള മാർഗ്ഗം കൂടിയാണ്.' }] },
        { type: 'image', attrs: { src: '/sarani/article-book.png', alt: 'Art', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'കുട്ടികളിലെ സർഗ്ഗവാസനകളെ പ്രോത്സാഹിപ്പിക്കുന്നതിലൂടെ അവർ കൂടുതൽ ആത്മവിശ്വാസം നേടുന്നു.' }] }
      ]
    },
    cover_image_url: '/sarani/article-book.png',
    read_time_minutes: 3,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'ഓൺലൈൻ പഠനത്തിന്റെ ഗുണങ്ങളും ദോഷങ്ങളും',
    slug: 'online-learning-pros-cons',
    author_name: 'ജോൺ പോൾ',
    excerpt: 'ഓൺലൈൻ പഠന രീതികൾ വിദ്യാർത്ഥികളിൽ ഉണ്ടാക്കുന്ന സ്വാധീനം...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'കോവിഡ് കാലത്താണ് നമ്മൾ ഓൺലൈൻ പഠനത്തെപ്പറ്റി കൂടുതലായി അറിഞ്ഞത്.' }] },
        { type: 'image', attrs: { src: '/sarani/article-plant.png', alt: 'Online Class', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'ഇതിന് ഒരുപാട് ഗുണങ്ങൾ ഉണ്ടെങ്കിലും, സ്ക്രീൻ സമയം കൂടുന്നത് ദോഷകരമാണ്.' }] }
      ]
    },
    cover_image_url: '/sarani/article-plant.png',
    read_time_minutes: 6,
    is_published: true,
    published_at: new Date().toISOString()
  },
  {
    title: 'മാതൃഭാഷാ സ്നേഹം',
    slug: 'mathrubhasha-sneham',
    author_name: 'സരസ്വതി നായർ',
    excerpt: 'നമ്മുടെ മാതൃഭാഷയെ കൂടുതൽ സ്നേഹിക്കാൻ പ്രേരിപ്പിക്കുന്ന കുറിപ്പ്...',
    content: {
      type: 'doc',
      content: [
        { type: 'paragraph', content: [{ type: 'text', text: 'നമ്മുടെ വികാരങ്ങൾ പൂർണ്ണമായി പ്രകടിപ്പിക്കാൻ മാതൃഭാഷയോളം മികച്ച മറ്റൊന്നില്ല.' }] },
        { type: 'image', attrs: { src: '/sarani/article-sun.png', alt: 'Language', title: null } },
        { type: 'paragraph', content: [{ type: 'text', text: 'മലയാളം കേവലം ഒരു ഭാഷ മാത്രമല്ല, അത് നമ്മുടെ സംസ്കാരത്തിന്റെ ഭാഗമാണ്.' }] }
      ]
    },
    cover_image_url: '/sarani/article-sun.png',
    read_time_minutes: 2,
    is_published: true,
    published_at: new Date().toISOString()
  }
];

async function seed() {
  console.log('Seeding mock articles...');
  
  // Optional: delete existing mock articles by slug
  const slugs = mockArticles.map(a => a.slug);
  const { error: delErr } = await supabase.from('articles').delete().in('slug', slugs);
  if (delErr) {
    console.error('Error deleting existing mock articles:', delErr);
  } else {
    console.log('Cleared previous mock articles if any existed.');
  }

  // Insert new mock articles
  const { data, error } = await supabase.from('articles').insert(mockArticles).select();
  if (error) {
    console.error('Error inserting mock articles:', error);
  } else {
    console.log(`Successfully seeded ${data.length} articles!`);
  }
}

seed().catch(console.error);
