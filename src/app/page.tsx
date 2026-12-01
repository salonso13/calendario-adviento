import { ADVENT_DAYS } from "@/data/days";
import { getMadridDateParts } from "@/lib/date";
import { getAllDaysProgress } from "@/lib/db";
import { AdventCalendar } from "@/components/AdventCalendar";

interface HomePageProps {
  searchParams: Promise<{ preview?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const adminKey = process.env.NEXT_PUBLIC_ADMIN_KEY;
  const isPreview = Boolean(adminKey && params.preview === adminKey);

  const [progress, madridNow] = await Promise.all([
    getAllDaysProgress(),
    Promise.resolve(getMadridDateParts()),
  ]);

  return (
    <AdventCalendar
      days={ADVENT_DAYS}
      initialProgress={progress}
      madridMonth={madridNow.month}
      madridDay={madridNow.day}
      isPreview={isPreview}
      previewKey={isPreview ? params.preview : undefined}
    />
  );
}
