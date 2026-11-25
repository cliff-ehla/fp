<script>
	const programs = [
		{
			en: 'Regular Open Door',
			zh: '定期打開門',
			img: '/fp5icon/admin_night-removebg-preview.png',
			dark: true
		},
		{
			en: 'Clubs & Series',
			zh: '閉門研習｜實作系列',
			img: '/fp5icon/F_Club_LaserFrames.jpg'
		},
		{
			en: 'OPEN CALL',
			zh: '公開徵集',
			img: '/fp5icon/F_OpenCall_More-than-foundfootage.png'
		},
		{
			en: 'PLAY ROOM + Artefact Corner',
			zh: '玩樂場',
			img: '/fp5icon/synth_onsite_rental-removebg-preview.png',
			dark: true
		},
		{
			en: 'FP (Collective) SOLOs',
			zh: '據㸃成員個展',
			img: '/fp5icon/Mnemonic-Catastrophe_Hugo-removebg-preview.png',
			dark: true
		},
		{
			en: 'Accumulation',
			zh: '集少成多',
			img: '/fp5icon/F_Floating-Plat-at-FP_ChineseS.jpg'
		}
	]
</script>

<svelte:head>
	<title>FP5.0 — A Learning Centre, A Hub for Experiments</title>
	<meta name="description" content="Floating Projects 2026–2029. Six keywords — commoning, co-individuation, contributive economics, reactivation, media archaeology, and data culture — and the programmes and clubs now forming." />
	<meta property="og:title" content="FP5.0 — A Learning Centre, A Hub for Experiments" />
	<meta property="og:description" content="Floating Projects 2026–2029. Six keywords — commoning, co-individuation, contributive economics, reactivation, media archaeology, and data culture — and the programmes and clubs now forming." />
	<meta property="og:url" content="https://floatingprojectscollective.net/fp5" />
	<meta property="og:type" content="website" />
</svelte:head>

<article class="mx-auto max-w-screen-md px-4 py-10 text-gray-800 leading-relaxed">
	<p class="text-sm tracking-wide text-gray-500">Floating Projects · 據點。句點</p>
	<h1 class="text-4xl font-light mt-2 mb-3">FP5.0</h1>
	<p class="text-xl text-gray-700">Floating Projects 2026–2029: A Learning Centre, A Hub for Experiments</p>

	<section class="mt-12">
		<h2 class="text-2xl font-medium mb-1">Six keywords <span class="text-gray-500 font-normal">六個關鍵詞</span></h2>
	</section>

	<section class="mt-8 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Commoning <span class="text-gray-500 font-normal">共有實踐，社群共造</span></h3>
		<ul class="mt-4 space-y-4">
			<li>
				<p>a social-economic process</p>
				<p class="text-gray-600">一個社會經濟過程</p>
			</li>
			<li>
				<p>the social process of people working together to cooperatively create, manage, and protect shared resources</p>
				<p class="text-gray-600">一個共同協作以創造、管理和保護共享資源的社會過程</p>
			</li>
			<li>
				<p>self-governed assets: tools, knowledge, space, skills and expertise</p>
				<p class="text-gray-600">自主管理的資產：工具、知識、空間、技能與專長</p>
			</li>
			<li>
				<p>stewardship over ownership</p>
				<p class="text-gray-600">受託守護重於所有權</p>
			</li>
			<li>
				<p>active practice</p>
				<p class="text-gray-600">積極練習、持續實踐</p>
			</li>
			<li>
				<p>open source: products and resources created and used in a shared way</p>
				<p class="text-gray-600">開源：共享創作背後的知識與資源</p>
			</li>
		</ul>
		<p class="mt-4 text-sm">
			Reference:
			<a class="underline" href="https://culturalfoundation.eu/stories/commoning-the-city-reinventing-togetherness/" target="_blank" rel="noreferrer">Commoning the city: Reinventing togetherness</a>
		</p>
	</section>

	<section class="mt-10 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Co-individuation <span class="text-gray-500 font-normal">共同個體化，協作生成</span></h3>
		<p class="mt-4">A progressive form of “commoning” — each active FP player is a centre of their own</p>
		<p class="text-gray-600">「共有」的進一步。每個成員都是一個中心</p>
		<ul class="mt-4 space-y-4">
			<li>
				<p>the individual as a dynamic subject</p>
				<p class="text-gray-600">個人 = 動態主體</p>
			</li>
			<li>
				<p>the meaning of the individual grows out of collaboration</p>
				<p class="text-gray-600">個體的意義源自於協作</p>
			</li>
			<li>
				<p>the “I” and the “we” are inseparable realities</p>
				<p class="text-gray-600">「我」與「我們」：不可分割的現實</p>
			</li>
			<li>
				<p>the “I” and the “We” co-individuate through a third element — technical systems or shared tools</p>
				<p class="text-gray-600">「我」與「我們」透過第三種要素 — 技術系統或共享工具 — 實現共同個體化</p>
			</li>
			<li>
				<p>shared background for “being” and “change”: tools, media and creative technics to expand what art entails</p>
				<p class="text-gray-600">「存在」與「變化」的共同背景：工具、媒介與創藝，以擴張「藝術」的所指</p>
			</li>
		</ul>
		<p class="mt-4 text-sm text-gray-600">Ref: Gilbert Simondon, Bernard Stiegler</p>
	</section>

	<section class="mt-10 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Contributive Economics <span class="text-gray-500 font-normal">貢獻經濟</span></h3>
		<p class="mt-4">Building on “commoning” and “co-individuation”</p>
		<p class="text-gray-600">基於「共有化」與「共個體化」</p>
		<ul class="mt-4 space-y-4">
			<li>
				<p>individuals are active contributors (blurring the line between consumer and producer)</p>
				<p class="text-gray-600">個人是積極的貢獻者（模糊了消費者與生產者之間的界線）</p>
			</li>
			<li>
				<p>income/support systems to achieve “guaranteed minimum” — separated from profit or charity-philanthropic model — to maximize individuals’ time spent in research, art, and community care.</p>
				<p class="text-gray-600">實現「最低收入保障」的收入與支持體系——有別於營利或慈善公益機制——把個人投入於研究、藝術及社區關懷活動的時間最大化。</p>
			</li>
			<li>
				<p>all “Active Players” are rent contributors to make our JCCAC studio service fellow friends and artists. Regular “membership” is replaced by 10 dedicated players plus various flexible “membership” — quarterly or (bi-)annually, based on a proposed project’s duration.</p>
				<p class="text-gray-600">「會員」就是能動者，租金的共同支付者。2026年10月，據點共有10位長年投入的成員。往後彈性的成員制會歡迎「有嘢想（一起）做」的朋友以季度或年度方式加入。</p>
			</li>
		</ul>
	</section>

	<section class="mt-10 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Reactivation of FP and personal resources <span class="text-gray-500 font-normal">重新活化群體與個人資源</span></h3>
		<p class="mt-4 text-gray-600">「資源」包括：</p>
		<ul class="mt-4 space-y-3">
			<li>
				<p>Media hardware</p>
				<p class="text-gray-600">媒體硬體</p>
			</li>
			<li>
				<p>media content</p>
				<p class="text-gray-600">媒體內容</p>
			</li>
			<li>
				<p>research portfolio</p>
				<p class="text-gray-600">研究成果</p>
			</li>
			<li>
				<p>personal collections</p>
				<p class="text-gray-600">個人收藏</p>
			</li>
			<li>
				<p>scholarship</p>
				<p class="text-gray-600">學術研究</p>
			</li>
			<li>
				<p>professional and technical expertise</p>
				<p class="text-gray-600">專業技術專長</p>
			</li>
			<li>
				<p>artistic sensibilities</p>
				<p class="text-gray-600">藝術素養</p>
			</li>
			<li>
				<p>personal dreams and interest</p>
				<p class="text-gray-600">個人興趣與夢想</p>
			</li>
			<li>
				<p>experiences in incubating, developing and giving birth to new collectives and independent art spaces</p>
				<p class="text-gray-600">孵化、發展及創造新型藝術團體與獨立藝術空間的經驗</p>
			</li>
			<li>
				<p>experiences in articulation and publishing</p>
				<p class="text-gray-600">發表、表述的經驗</p>
			</li>
		</ul>
	</section>

	<section class="mt-10 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Media Archaeology: Retro-Futurism <span class="text-gray-500 font-normal">媒體考古學：昨日之明天</span></h3>
		<ul class="mt-4 space-y-4">
			<li>
				<p>To explore how people in the past imagined the future</p>
				<p class="text-gray-600">探索過去的人們如何構想未來</p>
			</li>
			<li>
				<p>To adopt “retro-futurism” as a creative paradox: applying a vintage aesthetic to futuristic technology</p>
				<p class="text-gray-600">「昨日之明天」作為帶創造性的悖論：將過往或過時的美學應用於未來科技的構想</p>
			</li>
			<li>
				<p>Lectures &amp; workshop series: (1) media archaeology as historiographic and research method; (2) media archaeology as artistic method</p>
				<p class="text-gray-600">系列講座與工作坊：(1) 作為史學與研究方法的媒體考古學；(2) 作為藝術創作方法的媒體考古學。</p>
			</li>
			<li>
				<p>Reactivating old machines</p>
				<p class="text-gray-600">活化、重啟舊機器</p>
			</li>
			<li>
				<p>Excavation: uncovering facts of obsolete media</p>
				<p class="text-gray-600">發掘：揭露過時媒體的真相</p>
			</li>
			<li>
				<p>Exhibition as archiving</p>
				<p class="text-gray-600">「歸檔」作為展覽</p>
			</li>
		</ul>
	</section>

	<section class="mt-10 border-t border-gray-200 pt-6">
		<h3 class="text-xl font-medium">Navigating the Data Culture <span class="text-gray-500 font-normal">駕馭數據文化</span></h3>
		<p class="mt-2 text-gray-700">From Data Roots to Practical Machine Learning <span class="text-gray-500">從數據根基到實用機器學習</span></p>
		<p class="mt-2">Machine Learning for Artists <span class="text-gray-600">為藝術創作者而設</span></p>
		<ul class="mt-4 space-y-4">
			<li>
				<p>Understanding data — its history, nature, and roles in shaping our current AI milieu.</p>
				<p class="text-gray-600">理解「數據」——包括其歷史、本質，以及在塑造當今人工智慧生態中所扮演的角色</p>
			</li>
			<li>
				<p>Enable those with basic coding skills to move beyond the syntax to see where data takes us</p>
				<p class="text-gray-600">讓已具備基礎程式設計技能的創作人超越文法層面，探索數據文化的指向</p>
			</li>
			<li>
				<p>A hands-on journey bridges the philosophy of data with the practical tools of modern AI in an interactive Machine Learning workshop series</p>
				<p class="text-gray-600">透過一系列互動式機器學習工作坊，開啟一段將數據哲學與現代人工智慧實用工具結合的實踐之旅</p>
			</li>
		</ul>
		<ol class="mt-6 grid gap-3 sm:grid-cols-3">
			<li class="border border-gray-300 rounded p-3">
				<p class="text-xs tracking-wide text-gray-500">Waypoint 1</p>
				<p class="font-medium">Roots</p>
				<p class="text-sm text-gray-600">Data history &amp; nature</p>
			</li>
			<li class="border border-gray-300 rounded p-3">
				<p class="text-xs tracking-wide text-gray-500">Waypoint 2</p>
				<p class="font-medium">The Milieu</p>
				<p class="text-sm text-gray-600">Understanding AI Realities</p>
			</li>
			<li class="border border-gray-300 rounded p-3">
				<p class="text-xs tracking-wide text-gray-500">Waypoint 3</p>
				<p class="font-medium">Horizons</p>
				<p class="text-sm text-gray-600">Hands-on Machine Learning</p>
			</li>
		</ol>
	</section>

	<section class="mt-14 border-t border-gray-300 pt-8">
		<h2 class="text-2xl font-medium mb-4">Programs</h2>
		<ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
			{#each programs as program}
				<li class="border border-gray-300 rounded-lg overflow-hidden bg-white">
					<div class="h-44 flex items-center justify-center {program.dark ? 'bg-neutral-950' : 'bg-[#f6f3ec]'}">
						<img src={program.img} alt="" class="max-h-40 max-w-full object-contain" />
					</div>
					<p class="p-3">
						{program.en}
						<span class="text-gray-600">{program.zh}</span>
					</p>
				</li>
			{/each}
		</ul>
		<p class="mt-4">
			<a class="underline" href="/timeline">Full programme list</a>
			<span class="text-gray-600">完整節目地圖</span>
		</p>

		<div class="mt-8">
			<h3 class="text-xl font-medium">Accumulation <span class="text-gray-500 font-normal">集少成多</span></h3>
			<img src="/fp5icon/F_Floating-Plat-at-FP_ChineseS.jpg" alt="Floating Platform 據點浮台" class="mt-4 w-full max-w-sm rounded-lg border border-gray-200 bg-[#f6f3ec]" />
			<p class="mt-3">FLOATING PLATFORM「據㸃浮台」Sales corner at JCCAC L3-06D</p>
			<p class="mt-2">
				<a class="underline" href="/timeline#floating-platform">Floating Platform on the programme map</a>
			</p>
		</div>
	</section>

	<section class="mt-14 border-t border-gray-300 pt-8">
		<h2 class="text-2xl font-medium">Clubs &amp; Series <span class="text-gray-500 font-normal text-xl">閉門研習｜實作系列</span></h2>
		<p class="mt-2 text-gray-600">Clubs we are forming.</p>

		<div class="mt-6 border border-gray-300 rounded-lg p-5 bg-white">
			<img src="/fp5icon/F_Club_LaserFrames.jpg" alt="Media Afterlife 媒體來生" class="w-full max-w-sm rounded-lg bg-[#f6f3ec]" />
			<h3 class="text-xl font-medium mt-4">Media Afterlife <span class="text-gray-500 font-normal">媒體來生</span></h3>
			<p class="mt-3">In the form of a private cine club, visitors will register for an FP private club membership (see documents of our findings by research) to join the discussion and media sharing events. They may join by season to participate in all events.</p>
			<p class="mt-3">
				<a class="underline" href="/timeline#laserframes">Media Afterlife on the programme map</a>
			</p>
		</div>

		<div class="mt-4 border border-gray-300 rounded-lg p-5 bg-white">
			<img src="/fp5icon/F_Club_MA.jpg" alt="Club Media Archaeology" class="w-full max-w-sm rounded-lg bg-[#f6f3ec]" />
			<h3 class="text-xl font-medium mt-4">Club-MA <span class="text-gray-500 font-normal">媒體考古：研習與創作</span></h3>
			<p class="mt-3">Club Media Archaeology is another club within FP5.0. The program will proceed in 3 phases: (1) lectures on media archaeology in the form of tale-telling; (2) workshop with research activities and introspective look of one’s own artistic journeys; and (3) a group exhibition to spotlight our 2-year learning. Each phase will have 3–4 3-hour meetings. Club members may decide to join one or two or all three phases. Club-MA will be run by Linda Lai.</p>
			<p class="mt-3">
				<a class="underline" href="/timeline#club-ma">Club-MA on the programme map</a>
			</p>
		</div>
	</section>
</article>
