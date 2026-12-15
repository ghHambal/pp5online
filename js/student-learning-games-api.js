import { supabase } from './supabase.js'

const GAME_FIELDS = 'id, game_key, kind, title, subtitle, icon_key, settings, source_code, is_published, is_active, created_at, updated_at'

export async function getLearningGames({ student = false } = {}) {
  let query = supabase.from('student_learning_games').select(GAME_FIELDS).order('created_at', { ascending: true })
  if (student) query = query.eq('is_active', true).eq('is_published', true)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function getLearningGameQuestions(gameId, { activeOnly = true } = {}) {
  let query = supabase.from('student_learning_game_questions')
    .select('id, game_id, payload, sort_order, is_active, created_at, updated_at')
    .eq('game_id', gameId)
    .order('sort_order', { ascending: true })
  if (activeOnly) query = query.eq('is_active', true)
  const { data, error } = await query
  if (error) throw error
  return data ?? []
}

export async function createLearningGame(payload) {
  const { data, error } = await supabase.from('student_learning_games').insert(payload).select(GAME_FIELDS).single()
  if (error) throw error
  return data
}

export async function updateLearningGame(id, payload) {
  const { data, error } = await supabase.from('student_learning_games').update(payload).eq('id', id).select(GAME_FIELDS).single()
  if (error) throw error
  return data
}

export async function createLearningGameQuestion(gameId, payload, sortOrder) {
  const { data, error } = await supabase.from('student_learning_game_questions')
    .insert({ game_id: gameId, payload, sort_order: sortOrder })
    .select('id, game_id, payload, sort_order, is_active, created_at, updated_at').single()
  if (error) throw error
  return data
}

export async function createLearningGameQuestions(gameId, rows, startOrder = 0) {
  if (!rows?.length) return
  const { error } = await supabase.from('student_learning_game_questions').insert(
    rows.map((payload, index) => ({ game_id: gameId, payload, sort_order: startOrder + index }))
  )
  if (error) throw error
}

export async function updateLearningGameQuestion(id, payload, sortOrder) {
  const { data, error } = await supabase.from('student_learning_game_questions')
    .update({ payload, sort_order: sortOrder })
    .eq('id', id)
    .select('id, game_id, payload, sort_order, is_active, created_at, updated_at').single()
  if (error) throw error
  return data
}

export async function removeLearningGameQuestion(id) {
  const { error } = await supabase.from('student_learning_game_questions').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

export async function restoreLearningGameQuestion(id) {
  const { error } = await supabase.from('student_learning_game_questions').update({ is_active: true }).eq('id', id)
  if (error) throw error
}

export async function uploadLearningGameIcon(gameKey, file) {
  if (!file || file.type !== 'image/png') throw new Error('เลือกไฟล์ PNG เท่านั้น')
  if (file.size > 512 * 1024) throw new Error('รูปต้องมีขนาดไม่เกิน 512 KB')
  const signature = new Uint8Array(await file.slice(0, 8).arrayBuffer())
  const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10]
  if (!pngSignature.every((byte, index) => signature[index] === byte)) throw new Error('ไฟล์นี้ไม่ใช่ PNG ที่ถูกต้อง')
  const safeKey = String(gameKey || '').replace(/[^a-z0-9_-]/gi, '')
  if (!safeKey) throw new Error('รหัสเกมไม่ถูกต้อง')
  const fileName = `${safeKey}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.png`
  const { error } = await supabase.storage.from('student-learning-game-icons').upload(fileName, file, { contentType: 'image/png', upsert: false })
  if (error) throw error
  const { data } = supabase.storage.from('student-learning-game-icons').getPublicUrl(fileName)
  return data.publicUrl
}
