import TrackPage from "@/components/TrackPage";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

const Page = async ({ params }: Props) => {
  const { id } = await params;

  return <TrackPage id={id} />;
};

export default Page;