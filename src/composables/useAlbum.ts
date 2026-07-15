import { computed, ref } from 'vue'
import { stickers as stickerData, type Sticker } from '@/data/stickers'
import { useAuth } from '@/composables/useAuth'

const searchQuery = ref('')
const selectedTeam = ref('')
const selectedRarity = ref('')
const selectedPosition = ref('')

export function useAlbum() {
  const { currentUser } = useAuth()
  const stickers = ref<Sticker[]>(stickerData)

  const teams = computed(() => [...new Set(stickers.value.map(sticker => sticker.team))])
  const rarities = computed(() => [...new Set(stickers.value.map(sticker => sticker.rarity))])
  const positions = computed(() => [...new Set(stickers.value.map(sticker => sticker.position))])

  const filteredStickers = computed(() => {
    return stickers.value.filter(sticker => {
      const query = searchQuery.value.trim().toLowerCase()
      const matchesQuery = !query || sticker.name.toLowerCase().includes(query) || sticker.team.toLowerCase().includes(query)
      const matchesTeam = !selectedTeam.value || sticker.team === selectedTeam.value
      const matchesRarity = !selectedRarity.value || sticker.rarity === selectedRarity.value
      const matchesPosition = !selectedPosition.value || sticker.position === selectedPosition.value
      return matchesQuery && matchesTeam && matchesRarity && matchesPosition
    })
  })

  const groupedStickers = computed(() => {
    return Object.entries(
      filteredStickers.value.reduce((acc, sticker) => {
        if (!acc[sticker.team]) {
          acc[sticker.team] = []
        }
        acc[sticker.team].push(sticker)
        return acc
      }, {} as Record<string, Sticker[]>)
    ).map(([team, stickers]) => ({ team, stickers }))
  })

  const collectedStickers = computed(() => {
    if (!currentUser.value) {
      return []
    }

    return stickers.value.filter(sticker => currentUser.value?.collection.includes(sticker.id))
  })

  function toggleStickerCollected(stickerId: string) {
    if (!currentUser.value) {
      return
    }

    const collection = currentUser.value.collection
    const index = collection.indexOf(stickerId)

    if (index >= 0) {
      collection.splice(index, 1)
    } else {
      collection.push(stickerId)
    }
  }

  function search(query: string) {
    searchQuery.value = query
  }

  function pesquisar(query: string) {
    search(query)
  }

  function marcarColetada(stickerId: string) {
    toggleStickerCollected(stickerId)
  }

  function isStickerCollected(stickerId: string) {
    return currentUser.value?.collection.includes(stickerId) ?? false
  }

  function clearFilters() {
    searchQuery.value = ''
    selectedTeam.value = ''
    selectedRarity.value = ''
    selectedPosition.value = ''
  }

  return {
    stickers,
    searchQuery,
    selectedTeam,
    selectedRarity,
    selectedPosition,
    teams,
    rarities,
    positions,
    filteredStickers,
    groupedStickers,
    collectedStickers,
    toggleStickerCollected,
    marcarColetada,
    search,
    pesquisar,
    isStickerCollected,
    clearFilters
  }
}
