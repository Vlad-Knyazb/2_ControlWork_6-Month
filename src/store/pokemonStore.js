import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const usePokemonStore = create(
  persist(
    (set, get) => ({
      caughtPokemons: [],
      
      catchPokemon: (pokemon) => {
        const { caughtPokemons } = get()
        if (!caughtPokemons.some(p => p.id === pokemon.id)) {
          set({ caughtPokemons: [...caughtPokemons, pokemon] })
          return true
        }
        return false
      },
      
      releasePokemon: (pokemonId) => {
        const { caughtPokemons } = get()
        set({ caughtPokemons: caughtPokemons.filter(p => p.id !== pokemonId) })
      },
      
      isPokemonCaught: (pokemonId) => {
        return get().caughtPokemons.some(p => p.id === pokemonId)
      },
    }),
    { name: 'pokemon-storage' }
  )
)

export default usePokemonStore