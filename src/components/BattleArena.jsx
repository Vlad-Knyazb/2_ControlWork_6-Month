import { useState } from 'react'
import { Select, Card, Button, Alert, Divider, Tag } from 'antd'
import { TrophyOutlined } from '@ant-design/icons'
import usePokemonStore from '../store/pokemonStore'

const { Option } = Select

const BattleArena = () => {
  const { caughtPokemons } = usePokemonStore()
  const [pokemon1, setPokemon1] = useState(null)
  const [pokemon2, setPokemon2] = useState(null)
  const [winner, setWinner] = useState(null)
  
  const calculatePower = (pokemon) => {
    if (!pokemon) return 0
    const { hp, attack, defense, speed } = pokemon.stats
    return (hp + attack + defense + speed) / 4
  }
  
  const fight = () => {
    if (!pokemon1 || !pokemon2) return
    
    const power1 = calculatePower(pokemon1)
    const power2 = calculatePower(pokemon2)
    
    if (power1 > power2) setWinner(pokemon1)
    else if (power2 > power1) setWinner(pokemon2)
    else setWinner(null)
  }
  
  const reset = () => {
    setPokemon1(null)
    setPokemon2(null)
    setWinner(null)
  }
  
  if (caughtPokemons.length < 2) {
    return (
      <Alert
        message="Нужно минимум 2 покемона для битвы"
        description={`Сейчас у вас ${caughtPokemons.length} покемон(ов)`}
        type="warning"
        showIcon
      />
    )
  }
  
  return (
    <div>
      <h2>Боевая арена</h2>
      
      <Card>
        <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
          <Select
            placeholder="Покемон 1"
            style={{ flex: 1 }}
            value={pokemon1?.id}
            onChange={(id) => {
              setPokemon1(caughtPokemons.find(p => p.id === id))
              setWinner(null)
            }}
          >
            {caughtPokemons.map(p => (
              <Option key={p.id} value={p.id}>
                {p.name.toUpperCase()} (сила: {calculatePower(p).toFixed(1)})
              </Option>
            ))}
          </Select>
          
          <span style={{ fontSize: 24 }}>VS</span>
          
          <Select
            placeholder="Покемон 2"
            style={{ flex: 1 }}
            value={pokemon2?.id}
            onChange={(id) => {
              setPokemon2(caughtPokemons.find(p => p.id === id))
              setWinner(null)
            }}
          >
            {caughtPokemons.map(p => (
              <Option key={p.id} value={p.id}>
                {p.name.toUpperCase()} (сила: {calculatePower(p).toFixed(1)})
              </Option>
            ))}
          </Select>
        </div>
        
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <Button type="primary" size="large" icon={<TrophyOutlined />} onClick={fight}>
            Начать битву!
          </Button>
          <Button onClick={reset}>Сбросить</Button>
        </div>
      </Card>
      
      {winner !== undefined && pokemon1 && pokemon2 && (
        <>
          <Divider />
          
          {winner ? (
            <Alert
              message={`Победитель: ${winner.name.toUpperCase()}!`}
              description={`Сила: ${calculatePower(winner).toFixed(1)}`}
              type="success"
              showIcon
              style={{ marginBottom: 20 }}
            />
          ) : (
            <Alert
              message="Ничья!"
              description="Силы покемонов равны"
              type="info"
              showIcon
              style={{ marginBottom: 20 }}
            />
          )}
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <Card title={pokemon1.name.toUpperCase()}>
              <img src={pokemon1.image} alt={pokemon1.name} style={{ width: '100%', maxWidth: 150, margin: '0 auto', display: 'block' }} />
              <Divider />
              <div>
                <p>HP: {pokemon1.stats.hp}</p>
                <p>Attack: {pokemon1.stats.attack}</p>
                <p>Defense: {pokemon1.stats.defense}</p>
                <p>Speed: {pokemon1.stats.speed}</p>
                <Tag color="blue">Сила: {calculatePower(pokemon1).toFixed(1)}</Tag>
              </div>
            </Card>
            
            <Card title={pokemon2.name.toUpperCase()}>
              <img src={pokemon2.image} alt={pokemon2.name} style={{ width: '100%', maxWidth: 150, margin: '0 auto', display: 'block' }} />
              <Divider />
              <div>
                <p>HP: {pokemon2.stats.hp}</p>
                <p>Attack: {pokemon2.stats.attack}</p>
                <p>Defense: {pokemon2.stats.defense}</p>
                <p>Speed: {pokemon2.stats.speed}</p>
                <Tag color="blue">Сила: {calculatePower(pokemon2).toFixed(1)}</Tag>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

export default BattleArena