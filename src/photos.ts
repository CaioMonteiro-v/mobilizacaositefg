/** Gera URL de foto: caminho local (public/fotos) ou avatar ilustrado estável por nome */
export function personPhoto(nome: string, custom?: string): string {
  if (custom?.trim()) return custom.trim()
  const seed = encodeURIComponent(nome.trim().toLowerCase())
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=fdecef,e3f0ea,f5d0d6`
}

/** Capa ilustrativa do município (substituível por /capas/nome.jpg) */
export function cityCover(cidade: string, custom?: string): string {
  if (custom?.trim()) return custom.trim()
  const seed = encodeURIComponent(cidade.trim().toLowerCase())
  return `https://api.dicebear.com/9.x/shapes/svg?seed=${seed}&backgroundColor=f5d0d6,e3f0ea,c5ddd2`
}
