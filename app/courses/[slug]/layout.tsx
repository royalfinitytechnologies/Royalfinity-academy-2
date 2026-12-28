
import type { Metadata } from "next";

const courses: Record<
  string,
  { title: string; description: string }
> = {
  "php-stack": {
    title: "PHP Full Stack Development Course",
    description:
      "Learn PHP 8, MySQL, Laravel, REST APIs and backend development through practical training at Royalfinity Academy.",
  },

  "mern-stack": {
    title: "MERN Stack Development Course",
    description:
      "Learn MongoDB, Express.js, React and Node.js with practical full stack development training at Royalfinity Academy.",
  },

  "digital-marketing": {
    title: "Digital Marketing Course",
    description:
      "Learn SEO, Google Ads, analytics, content marketing and digital marketing strategies with practical training at Royalfinity Academy.",
  },

  "performance-marketing": {
    title: "Performance Marketing Course",
    description:
      "Learn Meta Ads, campaign optimization, conversion tracking, audience targeting and ROAS strategies at Royalfinity Academy.",
  },
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses[slug];

  if (!course) {
    return {
      title: "Course Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `https://royalfinityacademy.com/courses/${slug}`;

  return {
    title: course.title,
    description: course.description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      url,
      siteName: "Royalfinity Academy",
      title: course.title,
      description: course.description,
      locale: "en_IN",
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function CourseLayout({ children }: Props) {
  return <>{children}</>;
}
