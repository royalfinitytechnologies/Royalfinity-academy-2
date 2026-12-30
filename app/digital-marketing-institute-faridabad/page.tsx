import type { Metadata } from 'next';
import LocationPage, { type LocationContent } from '@/components/LocationPage';

const url = 'https://royalfinityacademy.com/digital-marketing-institute-faridabad';
const title = 'Digital Marketing Institute in Faridabad | Royalfinity Academy';
const description =
  'Looking for the best digital marketing institute in Faridabad? Learn SEO, Google Ads, Meta Ads and performance marketing with practical training at Royalfinity Academy.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'Digital Marketing Institute in Faridabad',
    'Digital Marketing Course in Faridabad',
    'Digital Marketing Training Institute Faridabad',
    'SEO Course in Faridabad',
    'Performance Marketing Course Faridabad',
    'Web Development Institute in Faridabad',
    'Practical Digital Marketing Training Faridabad',
  ],
  alternates: { canonical: url },
  openGraph: { title, description, url },
};

const content: LocationContent = {
  hero: {
    title: 'Digital Marketing Institute in Faridabad – Learn, Practise & Build Your Career',
    paragraphs: [
      'Looking for a professional digital marketing institute in Faridabad where you can learn practical skills instead of just studying theory?',
      'Welcome to Royalfinity Academy, a skill-focused training institute offering practical learning in Digital Marketing, Performance Marketing and Web Development.',
      'Learn how businesses grow online through Search Engine Optimization (SEO), Google Ads, Meta Ads, social media marketing, website development and other industry-relevant digital skills.',
      'Our learning approach focuses on practical understanding, real-world applications and hands-on skill development to help students prepare for opportunities in the digital industry.',
    ],
    primaryCta: 'Explore Our Courses',
    secondaryCta: 'Enquire for Admission',
  },
  about: {
    heading: 'Build Your Digital Career with Royalfinity Academy in Faridabad',
    paragraphs: [
      'Royalfinity Academy aims to bridge the gap between academic learning and practical industry skills.',
      'Our training approach helps students understand how digital marketing and web technologies are used in real business environments.',
      'Whether you are a student, fresher, graduate, entrepreneur or working professional, our courses are designed to help you develop relevant skills and understand how to apply them.',
    ],
    listIntro: 'At Royalfinity Academy, we focus on:',
    list: [
      'Practical and skill-oriented learning.',
      'Understanding real digital marketing strategies.',
      'Learning SEO and search engine optimization.',
      'Meta Ads and Google Ads fundamentals.',
      'Website development and digital technologies.',
      'Building confidence through practical assignments.',
    ],
  },
  courses: {
    heading: 'Professional Courses at Our Faridabad Institute',
    items: [
      { title: 'Digital Marketing Course', href: '/courses/digital-marketing', desc: 'Learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, analytics and digital marketing strategies.' },
      { title: 'Performance Marketing Course', href: '/courses/performance-marketing', desc: 'Understand paid advertising, campaign setup, audience targeting, conversion tracking, campaign optimization and ROAS.' },
      { title: 'PHP Full Stack Development', href: '/courses/php-stack', desc: 'Learn frontend development, PHP, database concepts and backend development.' },
      { title: 'MERN Stack Development', href: '/courses/mern-stack', desc: 'Learn MongoDB, Express.js, React.js and Node.js to understand full-stack web application development.' },
    ],
  },
  training: {
    heading: 'Learn Digital Marketing Through Practical Experience',
    paragraphs: [
      'Digital marketing is a practical field where understanding tools and implementing strategies are equally important.',
      'At Royalfinity Academy, students learn how different digital marketing channels work and how businesses use them to reach their target audience.',
    ],
    listIntro: 'Our practical learning areas include:',
    list: [
      'Search Engine Optimization and keyword research.',
      'Google Ads campaign setup and management.',
      'Meta Ads and Facebook-Instagram advertising.',
      'Social media content planning.',
      'Website development and optimization.',
      'Analytics and performance measurement.',
      'Digital marketing strategy and campaign planning.',
    ],
  },
  campus: {
    heading: 'Experience a Professional Learning Environment in Faridabad',
    paragraphs: ['Learn in an environment focused on skill development, collaboration and practical learning.'],
    // Real photos ka path src me daalo, e.g. '/images/faridabad/classroom.jpg'
    photos: [
      { src: '', caption: 'Computer Training Classroom' },
      { src: '', caption: 'Academy Office' },
      { src: '', caption: 'Practical Training Sessions' },
      { src: '', caption: 'Student Learning Environment' },
    ],
  },
  testimonials: {
    heading: 'What Our Students Say About Royalfinity Academy',
    // Real reviews: { quote: '', name: '', course: '' }  (jab tak khali hai, section hidden rahega)
    items: [],
  },
  location: {
    heading: 'Visit Royalfinity Academy – Digital Marketing Institute in Faridabad',
    paragraphs: [
      'Interested in learning Digital Marketing or Web Development?',
      'Visit Royalfinity Academy to enquire about our courses, training structure and admissions.',
    ],
    address: '', // verified Faridabad address yahan daalo
    phone: '+91-9211816999',
    websiteText: 'https://royalfinityacademy.com/',
    mapEmbedUrl: '', // Google Maps > Share > Embed a map > iframe ka src
    labels: true,
  },
  faq: {
    heading: 'Frequently Asked Questions – Digital Marketing Institute in Faridabad',
    items: [
      { q: 'Which is a good digital marketing institute in Faridabad?', a: 'Royalfinity Academy offers skill-focused training in Digital Marketing, Performance Marketing and Web Development, with an emphasis on practical learning and industry-relevant skills.' },
      { q: 'What will I learn in a digital marketing course?', a: 'You can learn SEO, Google Ads, Meta Ads, social media marketing, content marketing, analytics and digital marketing strategies.' },
      { q: 'Is digital marketing suitable for beginners?', a: 'Yes. Beginners can start learning digital marketing from the fundamentals and gradually understand different tools, platforms and marketing strategies.' },
      { q: 'Does Royalfinity Academy offer practical training?', a: 'The academy\u2019s learning approach includes practical skill development and hands-on learning alongside theoretical concepts.' },
      { q: 'What other courses are available at Royalfinity Academy?', a: 'Royalfinity Academy also offers Performance Marketing, PHP Full Stack Development and MERN Stack Development courses.' },
      { q: 'How can I enquire about admission?', a: 'You can contact Royalfinity Academy at +91-9211816999 or visit the institute for course and admission details.' },
    ],
  },
  finalCta: {
    heading: 'Start Building Your Digital Skills Today!',
    paragraphs: ['Take the next step towards developing practical digital marketing and technology skills.'],
    button: 'Enquire Now | Call +91-9211816999',
  },
};

export default function Page() {
  return <LocationPage content={content} />;
}
