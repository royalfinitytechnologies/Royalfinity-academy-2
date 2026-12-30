import type { Metadata } from 'next';
import LocationPage, { type LocationContent } from '@/components/LocationPage';

const url = 'https://royalfinityacademy.com/digital-marketing-institute-south-delhi';
const title = 'Digital Marketing Institute in South Delhi | Royalfinity Academy';
const description =
  'Join Royalfinity Academy, a digital marketing institute in South Delhi, Okhla. Learn SEO, Google Ads, Meta Ads and performance marketing with practical training.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Digital Marketing Institute in South Delhi',
    'Digital Marketing Course in South Delhi',
    'Digital Marketing Institute in Okhla',
    'Digital Marketing Training in South Delhi',
    'SEO Course in South Delhi',
    'Performance Marketing Course in Delhi',
    'Web Development Course in South Delhi',
    'Digital Marketing Classes in Okhla',
  ],
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

const content: LocationContent = {
  hero: {
    title: 'Digital Marketing Institute in South Delhi – Learn Digital Skills with Royalfinity Academy',
    paragraphs: [
      'Looking for a digital marketing institute in South Delhi where you can develop practical skills and understand how the digital industry works?',
      'Welcome to Royalfinity Academy, your destination for skill-focused training in Digital Marketing, Performance Marketing and Web Development.',
      'Our South Delhi training centre in Okhla Phase-1 provides students with access to industry-relevant course learning, including SEO, Google Ads, Meta Ads, social media marketing and web development.',
      'Whether you are a student, fresher, entrepreneur or aspiring digital marketer, start developing the skills required to understand and work in today\u2019s digital environment.',
    ],
    primaryCta: 'Explore Courses',
    secondaryCta: 'Book Your Admission Enquiry',
  },
  about: {
    heading: 'Your Digital Marketing Learning Destination in South Delhi',
    paragraphs: [
      'Royalfinity Academy brings practical, skill-oriented education to South Delhi.',
      'Our aim is to help students understand how digital marketing and web development work beyond textbooks.',
      'We focus on building a strong foundation in digital marketing concepts and helping students understand the practical application of different tools and platforms.',
    ],
    listIntro: 'Our training areas include:',
    list: [
      'Search Engine Optimization (SEO).',
      'Google Ads and paid advertising.',
      'Meta Ads and social media advertising.',
      'Social media management.',
      'Performance marketing.',
      'Website development.',
      'Digital marketing analytics.',
    ],
  },
  courses: {
    heading: 'Explore Career-Focused Courses at Royalfinity Academy',
    items: [
      { title: 'Digital Marketing Course in South Delhi', href: '/courses/digital-marketing', desc: 'Understand SEO, Google Ads, Meta Ads, social media marketing, content marketing and analytics.' },
      { title: 'Performance Marketing Course', href: '/courses/performance-marketing', desc: 'Learn paid advertising, campaign optimization, audience targeting, conversion tracking and marketing performance analysis.' },
      { title: 'PHP Full Stack Development', href: '/courses/php-stack', desc: 'Develop knowledge of frontend technologies, PHP, databases and backend development.' },
      { title: 'MERN Stack Development', href: '/courses/mern-stack', desc: 'Understand full-stack application development using MongoDB, Express.js, React.js and Node.js.' },
    ],
  },
  training: {
    heading: 'Go Beyond Theory with Practical Skill Development',
    paragraphs: [
      'At Royalfinity Academy, students learn the fundamentals of digital marketing and understand how different strategies are applied to real business scenarios.',
    ],
    listIntro: 'The learning areas include:',
    list: [
      'SEO strategy and keyword research.',
      'On-page and off-page SEO.',
      'Google Ads campaign planning.',
      'Meta Ads campaign management.',
      'Social media marketing.',
      'Content strategy and planning.',
      'Conversion tracking and analytics.',
      'Website development and optimization.',
    ],
    closing: 'Our focus is to help students understand digital platforms and develop the confidence to apply their knowledge.',
  },
  campus: {
    heading: 'Visit Our Digital Marketing Institute in Okhla Phase-1',
    paragraphs: [
      'Royalfinity Academy\u2019s South Delhi centre is located in Okhla Phase-1, New Delhi.',
      'Students interested in learning Digital Marketing, Performance Marketing or Web Development can contact us to enquire about available courses and admission details.',
    ],
    // Okhla branch ki real photos ka path src me daalo
    photos: [
      { src: '', caption: 'Training Classroom' },
      { src: '', caption: 'Institute Interior' },
      { src: '', caption: 'Learning Sessions' },
      { src: '', caption: 'Student Environment' },
    ],
  },
  testimonials: {
    heading: 'Student Experiences at Royalfinity Academy',
    intro: 'Real student experiences help prospective students understand the institute\u2019s learning environment.',
    // Real reviews: { quote: '', name: '', course: '' }
    items: [],
  },
  location: {
    heading: 'Find Royalfinity Academy in South Delhi',
    paragraphs: ['Visit our training centre in Okhla Phase-1, New Delhi, to enquire about our professional courses and admission process.'],
    branch: { name: 'Royalfinity Academy', label: 'South Delhi Branch' },
    address: 'Cabin No. 14.8, D-186, 1st Floor, Okhla Phase-1, New Delhi-110020',
    phone: '+91-9211816999',
    websiteText: 'royalfinityacademy.com',
    mapEmbedUrl: '', // Google Maps > Share > Embed a map > iframe ka src
    mapLink: { text: 'Open South Delhi Location in Google Maps', url: '' }, // Share > Copy link
    labels: false,
  },
  faq: {
    heading: 'Frequently Asked Questions – Digital Marketing Institute in South Delhi',
    items: [
      { q: 'Where is Royalfinity Academy located in South Delhi?', a: 'Royalfinity Academy\u2019s South Delhi branch is located at Cabin No. 14.8, D-186, 1st Floor, Okhla Phase-1, New Delhi-110020.' },
      { q: 'Which courses are available at Royalfinity Academy South Delhi?', a: 'The academy offers learning programmes in Digital Marketing, Performance Marketing, PHP Full Stack Development and MERN Stack Development.' },
      { q: 'Can beginners join the digital marketing course?', a: 'Yes. Beginners can learn digital marketing from the fundamentals and gradually develop knowledge of SEO, paid advertising, social media marketing and analytics.' },
      { q: 'Does the digital marketing course include SEO and Google Ads?', a: 'Yes. SEO and Google Ads are among the key learning areas covered in the Digital Marketing programme.' },
      { q: 'Does Royalfinity Academy provide web development training?', a: 'Yes. The academy offers PHP Full Stack Development and MERN Stack Development learning programmes.' },
      { q: 'How can I get admission information for the South Delhi branch?', a: 'You can call +91-9211816999 or visit our Okhla Phase-1 centre to enquire about courses and admissions.' },
    ],
  },
  finalCta: {
    heading: 'Your Digital Career Starts with the Right Skills!',
    paragraphs: [
      'Explore professional training programmes at Royalfinity Academy, South Delhi.',
      'Book Your Admission Enquiry Today!',
    ],
    button: 'Call: +91-9211816999',
  },
};

export default function Page() {
  return <LocationPage content={content} />;
}
