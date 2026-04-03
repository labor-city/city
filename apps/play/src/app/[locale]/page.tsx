import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";

export default async function PlayPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return <PlayPageInner />;
}

function PlayPageInner() {
	const t = useTranslations("play");

	return (
		<main className="flex min-h-screen flex-col items-center justify-center px-4">
			<h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-5xl">
				{t("title")}
			</h1>
			<p className="mb-8 text-lg text-gray-400">{t("description")}</p>
			<div className="relative h-[480px] w-full max-w-4xl rounded-lg border border-gray-800 bg-gray-900">
				<canvas className="h-full w-full rounded-lg" />
				<p className="absolute inset-0 flex items-center justify-center text-sm text-gray-500">
					{t("canvas-placeholder")}
				</p>
			</div>
		</main>
	);
}
