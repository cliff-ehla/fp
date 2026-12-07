<script>
	import { onMount } from 'svelte';
	import { onAuthStateChanged } from 'firebase/auth';
	import { auth } from '$lib/firebase.js';
	import { isAdminEmail } from '$lib/fp5.js';
	import MediaLibraryModal from '$lib/components/MediaLibraryModal.svelte';
	import { createTaxonomyDoc, loadTaxonomy, slugify, updateTaxonomyDoc } from '$lib/taxonomy-admin.js';

	const emptyForm = () => ({
		name: '', slug: '', title: '', profile: '', image: '',
		external_url: '', wp_url: '',
		is_member: false, active_player: false, active_player_order: '',
		founding_member: false, founding_member_order: '', oversea_affiliate: false,
		membership_start: '', membership_end: ''
	});

	let isAdmin = false;
	let loading = true;
	let rows = [];
	let search = '';
	let showForm = false;
	let editingId = null;
	let saving = false;
	let error = '';
	let note = '';
	let showMediaPicker = false;
	let form = emptyForm();
	let slugEdited = false;

	const LIMIT = 100;

	$: if (!slugEdited) form.slug = slugify(form.name);
	$: filtered = rows
		.filter((r) => (r.name || '').toLowerCase().includes(search.toLowerCase())
			|| (r.slug || '').toLowerCase().includes(search.toLowerCase()))
		.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

	onMount(() => onAuthStateChanged(auth, async (user) => {
		if (user && isAdminEmail(user.email)) {
			isAdmin = true;
			await loadRows();
		} else {
			isAdmin = false;
			window.location.href = '/admin';
		}
		loading = false;
	}));

	async function loadRows() {
		try {
			rows = await loadTaxonomy('authors');
		} catch (e) {
			error = 'Could not load authors: ' + (e.message || e);
		}
	}

	function openNew() {
		form = emptyForm();
		slugEdited = false;
		editingId = null;
		error = '';
		note = '';
		showForm = true;
	}

	function openEdit(row) {
		form = {
			name: row.name || '',
			slug: row.slug || '',
			title: row.title || '',
			profile: row.profile || '',
			image: row.image || '',
			external_url: row.external_url || '',
			wp_url: row.wp_url || '',
			is_member: !!row.is_member,
			active_player: !!row.active_player,
			active_player_order: row.active_player_order ?? '',
			founding_member: !!row.founding_member,
			founding_member_order: row.founding_member_order ?? '',
			oversea_affiliate: !!row.oversea_affiliate,
			membership_start: row.membership_start || '',
			membership_end: row.membership_end || ''
		};
		slugEdited = true;
		editingId = row.id;
		error = '';
		note = '';
		showForm = true;
	}

	function payload() {
		return {
			name: form.name.trim(),
			slug: form.slug.trim(),
			title: form.title.trim() || null,
			profile: form.profile,
			image: form.image.trim() || null,
			external_url: form.external_url.trim() || null,
			wp_url: form.wp_url.trim() || null,
			is_member: !!form.is_member,
			active_player: !!form.active_player,
			active_player_order: form.active_player_order === '' ? null : Number(form.active_player_order),
			founding_member: !!form.founding_member,
			founding_member_order: form.founding_member_order === '' ? null : Number(form.founding_member_order),
			oversea_affiliate: !!form.oversea_affiliate,
			membership_start: form.membership_start || null,
			membership_end: form.membership_end || null
		};
	}

	async function save() {
		error = '';
		note = '';
		const data = payload();
		if (!data.name) return (error = 'Name is required.');
		if (!data.slug) return (error = 'Slug is required — Chinese-only names need a manual slug.');
		const clash = rows.find((r) => r.slug === data.slug && r.id !== editingId);
		if (clash) return (error = `Slug "${data.slug}" is already used by ${clash.name}.`);
		saving = true;
		try {
			if (editingId) {
				await updateTaxonomyDoc('authors', editingId, data);
				note = `Updated ${data.name}.`;
			} else {
				const id = await createTaxonomyDoc('authors', rows, data);
				note = `Added ${data.name} (id ${id}).`;
			}
			await loadRows();
			showForm = false;
			form = emptyForm();
			slugEdited = false;
			editingId = null;
		} catch (e) {
			error = 'Save failed: ' + (e.message || e);
			console.error(e);
		} finally {
			saving = false;
		}
	}
</script>

<div class="min-h-screen bg-[#181826] text-gray-200 py-8 px-6 sm:px-8 lg:px-10 font-sans">
	{#if loading}
		<div class="flex items-center justify-center h-full text-gray-400 mt-20">Loading...</div>
	{:else if isAdmin}
		<div class="max-w-[1100px] mx-auto">
			<a href="/admin" class="text-sm text-[#7b79ff] hover:text-[#9b99ff] flex items-center gap-2 mb-4">
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
				Back
			</a>

			<div class="flex justify-between items-end mb-6 gap-4 flex-wrap">
				<div>
					<h1 class="text-[2rem] font-bold text-white mb-1">Authors</h1>
					<p class="text-sm text-gray-400">{rows.length} authors · used by posts, events and the collective roster</p>
				</div>
				<button class="px-4 py-2 bg-[#4945ff] hover:bg-[#6663ff] text-white rounded text-sm font-medium" on:click={openNew}>
					+ Add author
				</button>
			</div>

			{#if note}<div class="mb-4 px-4 py-3 rounded bg-green-900/40 border border-green-700 text-green-200 text-sm">{note}</div>{/if}
			{#if error}<div class="mb-4 px-4 py-3 rounded bg-red-900/40 border border-red-700 text-red-200 text-sm">{error}</div>{/if}

			{#if showForm}
				<div class="mb-8 bg-[#212134] border border-[#4a4a6a] rounded-lg p-6">
					<h2 class="text-lg font-semibold text-white mb-5">{editingId ? 'Edit author' : 'New author'}</h2>
					<form on:submit|preventDefault={save} class="space-y-6">
						<div>
							<h3 class="text-xs font-bold text-gray-400 uppercase mb-3">Identity</h3>
							<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
								<label class="block text-sm">
									<span class="block text-gray-400 mb-1">Name *</span>
									<input bind:value={form.name} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" placeholder="Jen Yoohyun Lee" />
								</label>
								<label class="block text-sm">
									<span class="block text-gray-400 mb-1">Slug * <span class="text-gray-500 font-normal">(auto-generated; used in /author/…)</span></span>
									<input bind:value={form.slug} on:input={() => slugEdited = true} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" />
								</label>
								<label class="block text-sm md:col-span-2">
									<span class="block text-gray-400 mb-1">Title</span>
									<input bind:value={form.title} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" placeholder="member since April 2026" />
								</label>
							</div>
						</div>

						<div>
							<h3 class="text-xs font-bold text-gray-400 uppercase mb-3">Roster (collective page)</h3>
							<div class="flex flex-wrap gap-6 mb-4">
								<label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={form.is_member} class="accent-[#7b79ff]" /> is_member</label>
								<label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={form.active_player} class="accent-[#7b79ff]" /> Active player</label>
								<label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={form.founding_member} class="accent-[#7b79ff]" /> Founding member</label>
								<label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={form.oversea_affiliate} class="accent-[#7b79ff]" /> Oversea affiliate</label>
							</div>
							<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
								<label class="block text-sm"><span class="block text-gray-400 mb-1">Active order</span><input type="number" bind:value={form.active_player_order} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
								<label class="block text-sm"><span class="block text-gray-400 mb-1">Founding order</span><input type="number" bind:value={form.founding_member_order} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
								<label class="block text-sm"><span class="block text-gray-400 mb-1">Member since</span><input type="date" bind:value={form.membership_start} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
								<label class="block text-sm"><span class="block text-gray-400 mb-1">Member until</span><input type="date" bind:value={form.membership_end} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
							</div>
						</div>

						<div>
							<h3 class="text-xs font-bold text-gray-400 uppercase mb-3">Profile &amp; links</h3>
							<label class="block text-sm mb-4">
								<span class="block text-gray-400 mb-1">Profile <span class="text-gray-500 font-normal">(HTML allowed)</span></span>
								<textarea bind:value={form.profile} rows="5" class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm"></textarea>
							</label>
							<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
								<label class="block text-sm md:col-span-2">
									<span class="block text-gray-400 mb-1">Image URL</span>
									<div class="flex gap-2">
										<input bind:value={form.image} class="flex-1 bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" />
										<button type="button" on:click={() => showMediaPicker = true} class="px-3 py-2 bg-[#32324d] hover:bg-[#4a4a6a] border border-[#4a4a6a] rounded text-sm whitespace-nowrap">Media library</button>
									</div>
								</label>
								<label class="block text-sm"><span class="block text-gray-400 mb-1">External URL</span><input bind:value={form.external_url} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
								<label class="block text-sm md:col-span-3"><span class="block text-gray-400 mb-1">Legacy WordPress image path</span><input bind:value={form.wp_url} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" /></label>
							</div>
						</div>

						<div class="flex gap-3 pt-2 border-t border-[#4a4a6a]">
							<button type="submit" disabled={saving} class="px-5 py-2 bg-[#4945ff] hover:bg-[#6663ff] text-white rounded text-sm font-medium disabled:opacity-50">
								{saving ? 'Saving…' : (editingId ? 'Save changes' : 'Add author')}
							</button>
							<button type="button" on:click={() => showForm = false} class="px-5 py-2 bg-[#32324d] hover:bg-[#4a4a6a] rounded text-sm">Cancel</button>
						</div>
					</form>
				</div>
			{/if}

			<div class="mb-4 flex items-center gap-3 flex-wrap">
				<input bind:value={search} placeholder="Search authors by name or slug…" class="w-full md:w-96 bg-[#212134] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" />
				<span class="text-xs text-gray-500">{filtered.length} shown{filtered.length > LIMIT ? ` (first ${LIMIT})` : ''}</span>
			</div>

			<div class="bg-[#212134] border border-[#4a4a6a] rounded-lg overflow-hidden">
				{#if filtered.length === 0}
					<div class="p-6 text-sm text-gray-500">No authors found.</div>
				{:else}
					{#each filtered.slice(0, LIMIT) as row (row.id)}
						<div class="flex items-center justify-between gap-4 px-4 py-3 border-b border-[#4a4a6a] last:border-b-0 hover:bg-[#2a2a40]">
							<div class="min-w-0">
								<div class="text-sm text-white truncate">{row.name}</div>
								<div class="text-xs text-gray-500 truncate">/{row.slug} · id {row.id}{row.is_member ? ' · collective member' : ''}</div>
							</div>
							<button on:click={() => openEdit(row)} class="text-sm text-[#7b79ff] hover:text-[#9b99ff] whitespace-nowrap">Edit</button>
						</div>
					{/each}
				{/if}
			</div>
		</div>
	{/if}
</div>

{#if showMediaPicker}
	<MediaLibraryModal
		on:select={(e) => { form.image = e.detail.url; showMediaPicker = false; }}
		on:close={() => showMediaPicker = false}
	/>
{/if}
