<script lang="ts">
	import { page } from '$app/state';
	import PageHeader from '$lib/components/PageHeader.svelte';
</script>

<svelte:head>
	<title>Places of Worship — Algerians in KC</title>
	<meta name="description" content="Mosques, churches, and faith communities welcoming Algerians in Kansas City — a directory for the whole community." />
	<link rel="canonical" href="https://algeriansinKC.com/worship" />
</svelte:head>

<PageHeader
	title="Places of Worship"
	subtitle="Faith communities that welcome Algerians across KC."
/>

<div class="max-w-4xl mx-auto px-4 py-10 space-y-12">

	<p class="text-gray-600 leading-relaxed text-center max-w-2xl mx-auto">
		Our community is beautifully diverse — Muslim, Christian, and everything in between. This page is a guide for everyone, listing places where Algerians have found a welcoming home of faith in KC.
	</p>

	<!-- Mosques -->
	<div>
		<h2 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
			<span class="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center text-lg">🕌</span>
			Mosques
		</h2>
		<div class="space-y-4">
			<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<div class="flex items-start justify-between gap-3">
					<div>
						<h3 class="font-bold text-gray-900">Islamic Society of Johnson County (ISOC)</h3>
						<p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
							<i class="fa-solid fa-location-dot text-green-600"></i> Olathe, KS
						</p>
						<p class="text-sm text-gray-600 mt-2">Arabic-speaking community · Friday Jumu'ah · Community events and classes</p>
					<a href="https://www.google.com/maps/search/?api=1&query=Islamic%20Society%20of%20Johnson%20County%20Olathe%20KS" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
					</div>
				</div>
			</div>

			<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<div>
					<h3 class="font-bold text-gray-900">Islamic Society of Greater Kansas City</h3>
					<p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
						<i class="fa-solid fa-location-dot text-green-600"></i> Kansas City, MO
					</p>
					<p class="text-sm text-gray-600 mt-2">One of the largest mosques in the KC metro · Daily prayers · Youth programs</p>
					<a href="https://www.google.com/maps/search/?api=1&query=Islamic%20Society%20of%20Greater%20Kansas%20City%20MO" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
				</div>
			</div>

			<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<div>
					<h3 class="font-bold text-gray-900">Masjid Al-Noor</h3>
					<p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
						<i class="fa-solid fa-location-dot text-green-600"></i> Overland Park, KS
					</p>
					<p class="text-sm text-gray-600 mt-2">Active North African community · Arabic and English · Weekend school for children</p>
					<a href="https://www.google.com/maps/search/?api=1&query=Masjid%20Al-Noor%20Overland%20Park%20KS" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
				</div>
			</div>

			<p class="text-sm text-gray-400 italic pl-2">
				Know of another mosque? <a href="/{page.params.lang}/contact" class="text-green-600 hover:underline font-medium">Send us the details</a> and we'll add it.
			</p>
		</div>
	</div>

	<!-- Churches -->
	<div>
		<h2 class="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
			<span class="w-9 h-9 bg-sky-100 rounded-lg flex items-center justify-center text-lg">⛪</span>
			Churches
		</h2>
		<div class="space-y-4">
			<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<div class="flex items-center gap-2 flex-wrap">
					<h3 class="font-bold text-gray-900">The House of the LORD</h3>
					<span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Algerian Christian community</span>
				</div>
				<p class="text-sm text-gray-600 mt-2 leading-relaxed">
					An Algerian Christian community in Kansas City, worshipping in Kabyle (Berber), Arabic, and French. Rooted in North African heritage and open to everyone — a place where faith meets your mother tongue, and where newcomers are welcomed like family.
				</p>
				<div class="mt-3 space-y-1.5 text-sm text-gray-600">
					<p class="flex items-center gap-2">
						<i class="fa-regular fa-clock text-green-600 w-4"></i>
						Gathers <strong class="font-semibold text-gray-800">Sundays at 10:30 am</strong>
					</p>
					<a href="https://www.google.com/maps/search/?api=1&query=514%20S%20Kansas%20Ave%2C%20Olathe%2C%20KS%2066061" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
				</div>
			</div>
<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<h3 class="font-bold text-gray-900">Olathe Bible Church</h3>
				<p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
					<i class="fa-solid fa-location-dot text-sky-500"></i> Olathe, KS
				</p>
				<p class="text-sm text-gray-600 mt-2">Welcoming to international families · English services · Active newcomer support and community programs</p>
					<a href="https://www.google.com/maps/search/?api=1&query=Olathe%20Bible%20Church%20Olathe%20KS" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
			</div>

			<div class="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-shadow">
				<h3 class="font-bold text-gray-900">Village Presbyterian Church</h3>
				<p class="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
					<i class="fa-solid fa-location-dot text-sky-500"></i> Prairie Village, KS
				</p>
				<p class="text-sm text-gray-600 mt-2">Large international community · Newcomer support programs · English services with translation resources</p>
					<a href="https://www.google.com/maps/search/?api=1&query=Village%20Presbyterian%20Church%20Prairie%20Village%20KS" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 mt-2 text-sm text-green-600 font-medium hover:underline">
						<i class="fa-solid fa-diamond-turn-right text-xs"></i> Directions
					</a>
			</div>

			<p class="text-sm text-gray-400 italic pl-2">
				Know of a church that welcomes Algerians? <a href="/{page.params.lang}/contact" class="text-green-600 hover:underline font-medium">Let us know</a>.
			</p>
		</div>
	</div>

</div>
