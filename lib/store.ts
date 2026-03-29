// Armazenamento Firebase Firestore
import { initializeApp, getApps } from 'firebase/app'
import {
  getFirestore, collection, doc,
  getDocs, addDoc, updateDoc, deleteDoc,
  setDoc, getDoc, orderBy, query
} from 'firebase/firestore'

// ─── Configuração Firebase ────────────────────────────────────────────────────

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
const db  = getFirestore(app)

// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface Cantico {
  id: string
  name: string
  type?: string
  letra?: string
  audioUrl: string
  videoUrl: string
  price: number
}

export interface Leitura {
  id: string
  name: string
  type: string
  significado: string
  audioUrl: string
  videoUrl: string
  price: number
}

export interface Buque {
  id: string
  name: string
  descricao: string
  fotoUrl: string
  valor: number
}

export interface ItemDecoracao {
  id: string
  name: string
  descricao: string
  fotoUrl: string
  valor: number
  categoria: 'tapete' | 'coluna' | 'cachepô' | 'outro'
}

export interface PacoteConfig {
  basico: number
  elaborado: number
}

// ─── Cânticos ────────────────────────────────────────────────────────────────

export async function getCanticos(): Promise<Cantico[]> {
  const q = query(collection(db, 'canticos'), orderBy('name'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Cantico))
}

export async function addCantico(data: Omit<Cantico, 'id'>): Promise<Cantico> {
  const ref = await addDoc(collection(db, 'canticos'), data)
  return { id: ref.id, ...data }
}

export async function updateCantico(id: string, data: Omit<Cantico, 'id'>) {
  await updateDoc(doc(db, 'canticos', id), { ...data })
}

export async function deleteCantico(id: string) {
  await deleteDoc(doc(db, 'canticos', id))
}

// ─── Leituras ─────────────────────────────────────────────────────────────────

export async function getLeituras(): Promise<Leitura[]> {
  const q = query(collection(db, 'leituras'), orderBy('name'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Leitura))
}

export async function addLeitura(data: Omit<Leitura, 'id'>): Promise<Leitura> {
  const ref = await addDoc(collection(db, 'leituras'), data)
  return { id: ref.id, ...data }
}

export async function updateLeitura(id: string, data: Omit<Leitura, 'id'>) {
  await updateDoc(doc(db, 'leituras', id), { ...data })
}

export async function deleteLeitura(id: string) {
  await deleteDoc(doc(db, 'leituras', id))
}

// ─── Buquês ───────────────────────────────────────────────────────────────────

export async function getBuques(): Promise<Buque[]> {
  const snap = await getDocs(collection(db, 'buques'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Buque))
}

export async function addBuque(data: Omit<Buque, 'id'>): Promise<Buque> {
  const ref = await addDoc(collection(db, 'buques'), data)
  return { id: ref.id, ...data }
}

export async function updateBuque(id: string, data: Omit<Buque, 'id'>) {
  await updateDoc(doc(db, 'buques', id), { ...data })
}

export async function deleteBuque(id: string) {
  await deleteDoc(doc(db, 'buques', id))
}

// ─── Itens de Decoração ───────────────────────────────────────────────────────

export async function getItensDecoracao(): Promise<ItemDecoracao[]> {
  const snap = await getDocs(collection(db, 'itensDecoracao'))
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as ItemDecoracao))
}

export async function addItemDecoracao(data: Omit<ItemDecoracao, 'id'>): Promise<ItemDecoracao> {
  const ref = await addDoc(collection(db, 'itensDecoracao'), data)
  return { id: ref.id, ...data }
}

export async function updateItemDecoracao(id: string, data: Omit<ItemDecoracao, 'id'>) {
  await updateDoc(doc(db, 'itensDecoracao', id), { ...data })
}

export async function deleteItemDecoracao(id: string) {
  await deleteDoc(doc(db, 'itensDecoracao', id))
}

// ─── Pacotes ──────────────────────────────────────────────────────────────────

export async function getPacoteConfig(): Promise<PacoteConfig> {
  const snap = await getDoc(doc(db, 'config', 'pacotes'))
  if (snap.exists()) return snap.data() as PacoteConfig
  return { basico: 850, elaborado: 1350 }
}

export async function savePacoteConfig(config: PacoteConfig) {
  await setDoc(doc(db, 'config', 'pacotes'), config)
}