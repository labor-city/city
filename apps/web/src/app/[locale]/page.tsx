import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default function HomePage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	return <HomePageContent params={params} />;
}

async function HomePageContent({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return <HomePageInner />;
}

function HomePageInner() {
	const t = useTranslations("home");

	return (
		<main className="flex min-h-screen flex-col items-center justify-center px-4">
			<h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
				{t("title")}
			</h1>
			<p className="mt-6 max-w-2xl text-center text-lg text-gray-600">
				{t("description")}
			</p>
		</main>
	);
}
