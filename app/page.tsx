import Link from "next/link";

export default function Home() {
  return (
    <div className="text-3xl flex-1 flex flex-col py-6 px-2 space-y-4">
      <h1 className="font-bold"> Next App Router</h1>
      <Link href={"/teachers"} className="underline text-rose-600 italic">
        {`->`} All Teachers Route
      </Link>
      <Link href={"/students"} className="underline text-rose-600 italic">
        {`->`} All Students Route
      </Link>
    </div>
  );
}
