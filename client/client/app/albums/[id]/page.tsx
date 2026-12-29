import AlbumPage from "@/components/AlbumPage";

export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

const Page = async ({ params }: Props) => {
  const { id } = await params;

  return <AlbumPage id={id} />;
};

export default Page;