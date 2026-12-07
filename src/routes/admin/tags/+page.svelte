<script>
	import { onMount } from 'svelte';
	import { onAuthStateChanged } from 'firebase/auth';
	import { auth } from '$lib/firebase.js';
	import { isAdminEmail } from '$lib/fp5.js';
	import { createTaxonomyDoc, loadTaxonomy, slugify, updateTaxonomyDoc } from '$lib/taxonomy-admin.js';

	let isAdmin = false;
	let loading = true;
	let rows = [];
	let search = '';
	let showForm = false;
	let editingId = null;
	let saving = false;
	let error = '';
	let note = '';
	let name = '';
	let slug = '';
	let slugEdited = false;

	const LIMIT = 100;

	$: if (!slugEdited) slug = slugify(name);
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
			rows = await loadTaxonomy('tags');
		} catch (e) {
			error = 'Could not load tags: ' + (e.message || e);
		}
	}

	function openNew() {
		name = '';
		slug = '';
		slugEdited = false;
		editingId = null;
		error = '';
		note = '';
		showForm = true;
	}

	function openEdit(row) {
		name = row.name || '';
		slug = row.slug || '';
		slugEdited = true;
		editingId = row.id;
		error = '';
		note = '';
		showForm = true;
	}

	async function save() {
		error = '';
		note = '';
		const data = { name: name.trim(), slug: slug.trim() };
		if (!data.name) return (error = 'Name is required.');
		if (!data.slug) return (error = 'Slug is required — Chinese-only names need a manual slug.');
		const clash = rows.find((r) => r.slug === data.slug && r.id !== editingId);
		if (clash) return (error = `Slug "${data.slug}" is already used by ${clash.name}.`);
		saving = true;
		try {
			if (editingId) {
				await updateTaxonomyDoc('tags', editingId, data);
				note = `Updated ${data.name}.`;
			} else {
				const id = await createTaxonomyDoc('tags', rows, data);
				note = `Added ${data.name} (id ${id}).`;
			}
			await loadRows();
			showForm = false;
			name = '';
			slug = '';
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
					<h1 class="text-[2rem] font-bold text-white mb-1">Tags</h1>
					<p class="text-sm text-gray-400">{rows.length} tags · used by posts and events</p>
				</div>
				<button class="px-4 py-2 bg-[#4945ff] hover:bg-[#6663ff] text-white rounded text-sm font-medium" on:click={openNew}>
					+ Add tag
				</button>
			</div>

			{#if note}<div class="mb-4 px-4 py-3 rounded bg-green-900/40 border border-green-700 text-green-200 text-sm">{note}</div>{/if}
			{#if error}<div class="mb-4 px-4 py-3 rounded bg-red-900/40 border border-red-700 text-red-200 text-sm">{error}</div>{/if}

			{#if showForm}
				<div class="mb-8 bg-[#212134] border border-[#4a4a6a] rounded-lg p-6">
					<h2 class="text-lg font-semibold text-white mb-5">{editingId ? 'Edit tag' : 'New tag'}</h2>
					<form on:submit|preventDefault={save} class="space-y-5">
						<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
							<label class="block text-sm">
								<span class="block text-gray-400 mb-1">Name *</span>
								<input bind:value={name} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" placeholder="media archaeology" />
							</label>
							<label class="block text-sm">
								<span class="block text-gray-400 mb-1">Slug * <span class="text-gray-500 font-normal">(auto-generated)</span></span>
								<input bind:value={slug} on:input={() => slugEdited = true} class="w-full bg-[#32324d] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" />
							</label>
						</div>
						<div class="flex gap-3 pt-2 border-t border-[#4a4a6a]">
							<button type="submit" disabled={saving} class="px-5 py-2 bg-[#4945ff] hover:bg-[#6663ff] text-white rounded text-sm font-medium disabled:opacity-50">
								{saving ? 'Saving…' : (editingId ? 'Save changes' : 'Add tag')}
							</button>
							<button type="button" on:click={() => showForm = false} class="px-5 py-2 bg-[#32324d] hover:bg-[#4a4a6a] rounded text-sm">Cancel</button>
						</div>
					</form>
				</div>
			{/if}

			<div class="mb-4 flex items-center gap-3 flex-wrap">
				<input bind:value={search} placeholder="Search tags by name or slug…" class="w-full md:w-96 bg-[#212134] text-white border border-[#4a4a6a] rounded p-2.5 text-sm" />
				<span class="text-xs text-gray-500">{filtered.length} shown{filtered.length > LIMIT ? ` (first ${LIMIT})` : ''}</span>
			</div>

			<div class="bg-[#212134] border border-[#4a4a6a] rounded-lg overflow-hidden">
				{#if filtered.length === 0}
					<div class="p-6 text-sm text-gray-500">No tags found.</div>
				{:else}
					{#each filtered.slice(0, LIMIT) as row (row.id)}
						<div class="flex items-center justify-between gap-4 px-4 py-3 border-b border-[#4a4a6a] last:border-b-0 hover:bg-[#2a2a40]">
							<div class="min-w-0">
								<div class="text-sm text-white truncate">{row.name}</div>
								<div class="text-xs text-gray-500 truncate">/{row.slug} · id {row.id}</div>
							</div>
							<button on:click={() => openEdit(row)} class="text-sm text-[#7b79ff] hover:text-[#9b99ff] whitespace-nowrap">Edit</button>
						</div>
					{/each}
				{/if}
			</div>
		</div>
	{/if}
</div>
