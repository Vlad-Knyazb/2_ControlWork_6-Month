import { useState, useEffect } from 'react'
import { Card, Button, Spin, message, Alert } from 'antd'
import { HeartOutlined, HeartFilled } from '@ant-design/icons'
import axios from 'axios'
import usePokemonStore from '../store/pokemonStore'

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  
  const { catchPokemon, isPokemonCaught } = usePokemonStore()
  
  const loadPokemons = async () => {
    if (loading || !hasMore) return
    
    setLoading(true)
    try {
      const limit = 12
      const offset = (page - 1) * limit
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
      )
      
      const pokemonDetails = await Promise.all(
        response.data.results.map(async (pokemon) => {
          const detailRes = await axios.get(pokemon.url)
          return {
            id: detailRes.data.id,
            name: detailRes.data.name,
            image: detailRes.data.sprites.front_default,
            types: detailRes.data.types.map(t => t.type.name),
            stats: {
              hp: detailRes.data.stats[0].base_stat,
              attack: detailRes.data.stats[1].base_stat,
              defense: detailRes.data.stats[2].base_stat,
              speed: detailRes.data.stats[5].base_stat,
            }
          }
        })
      )
      
      setPokemons(prev => [...prev, ...pokemonDetails])
      setHasMore(response.data.next !== null)
      setPage(prev => prev + 1)
    } catch (err) {
      console.error('Ошибка загрузки покемонов:', err)
      message.error(`Ошибка загрузки: ${err.message || 'Неизвестная ошибка'}`)
    } finally {
      setLoading(false)
    }
  }
  
  useEffect(() => {
    loadPokemons()
  })
  
  const handleScroll = (e) => {
    const bottom = e.target.documentElement.scrollHeight - window.innerHeight <= e.target.documentElement.scrollTop + 100
    if (bottom && !loading && hasMore) {
      loadPokemons()
    }
  }
  
  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [loading, hasMore])
  
  const handleCatch = (pokemon) => {
    if (catchPokemon(pokemon)) {
      message.success(`${pokemon.name} пойман!`)
    } else {
      message.warning(`${pokemon.name} уже в коллекции`)
    }
  }
  
  return (
    <div>
      <h2>Список покемонов</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {pokemons.map(pokemon => {
          const caught = isPokemonCaught(pokemon.id);
          return (
            <Card
              key={pokemon.id}
              hoverable
              cover={
                <img 
                  src={pokemon.image} 
                  alt={pokemon.name}
                  style={{ padding: 20, height: 150, objectFit: 'contain' }}
                />
              }
              actions={[
                <Button 
                  type={caught ? "default" : "primary"}
                  icon={caught ? <HeartFilled /> : <HeartOutlined />}
                  onClick={() => handleCatch(pokemon)}
                  disabled={caught}
                  block
                >
                  {caught ? 'Пойман' : 'Поймать'}
                </Button>
              ]}
            >
              <Card.Meta
                title={pokemon.name.toUpperCase()}
                description={`HP: ${pokemon.stats.hp} | ATK: ${pokemon.stats.attack}`}
              />
            </Card>
          )
        })}
      </div>
      {loading && (
        <div style={{ textAlign: 'center', padding: 20 }}>
          <Spin />
        </div>
      )}
      {!hasMore && pokemons.length > 0 && (
        <Alert message="Все покемоны загружены" type="info" showIcon style={{ marginTop: 20 }} />
      )}
    </div>
  )
}

export default PokemonList