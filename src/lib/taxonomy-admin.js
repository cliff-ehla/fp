import { collection, doc, getDocs, runTransaction, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '$lib/firebase.js';

/** Strapi-style ASCII slug, matching the slugs used by /author/[slug] and /tag pages. */
export function slugify(value) {
	return String(value || '')
		.normalize('NFKD')
		.toLowerCase()
		.replace(/[^a-z0-9\s_-]/g, '')
		.trim()
		.replace(/[\s_-]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

/** created_at / updated_at strings in this dataset are HKT (UTC+8). */
export function hkStamp(date = new Date()) {
	return new Date(date.getTime() + 8 * 3600 * 1000).toISOString().replace('T', ' ').replace('Z', '');
}

export async function loadTaxonomy(name) {
	const snap = await getDocs(collection(db, name));
	return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/**
 * Documents in the Strapi-derived collections use numeric string ids, so pick
 * max+1. The transaction re-checks the id before writing so two admins adding
 * at the same time cannot overwrite each other.
 */
export function createTaxonomyDoc(collectionName, rows, payload) {
	return runTransaction(db, async (tx) => {
		let id = Math.max(0, ...rows.map((r) => Number(r.id) || 0)) + 1;
		let ref = doc(db, collectionName, String(id));
		while ((await tx.get(ref)).exists()) {
			id += 1;
			ref = doc(db, collectionName, String(id));
		}
		const stamp = hkStamp();
		tx.set(ref, {
			id: String(id),
			...payload,
			created_at: stamp,
			updated_at: stamp,
			createdAt: serverTimestamp(),
			updatedAt: serverTimestamp()
		});
		return String(id);
	});
}

export async function updateTaxonomyDoc(collectionName, id, payload) {
	await updateDoc(doc(db, collectionName, id), {
		...payload,
		updated_at: hkStamp(),
		updatedAt: serverTimestamp()
	});
}
