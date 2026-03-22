import { Card, Button, Empty, message, Popconfirm } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import usePokemonStore from '../store/pokemonStore'

const Collection = () => {
  const { caughtPokemons, releasePokemon } = usePokemonStore()
  
  if (caughtPokemons.length === 0) {
    return (
      <Empty description="У вас нет пойманных покемонов">
        <Button type="primary" href="/">Поймать покемонов</Button>
      </Empty>
    )
  }
  
  return (
    <div>
      <h2>Моя коллекция ({caughtPokemons.length})</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {caughtPokemons.map(pokemon => {
          const totalPower = (pokemon.stats.hp + pokemon.stats.attack + pokemon.stats.defense + pokemon.stats.speed) / 4
          
          return (
            <Card
              key={pokemon.id}
              cover={
                <img 
                  src={pokemon.image} 
                  alt={pokemon.name}
                  style={{ padding: 20, height: 150, objectFit: 'contain' }}
                />
              }
              actions={[
                <Popconfirm
                  title="Отпустить покемона"
                  description={`Вы уверены?`}
                  onConfirm={() => {
                    releasePokemon(pokemon.id);
                    message.success(`${pokemon.name} отпущен`)
                  }}
                  okText="Да"
                  cancelText="Нет"
                >
                  <Button icon={<DeleteOutlined />} danger block>
                    Отпустить
                  </Button>
                </Popconfirm>
              ]}
            >
              <Card.Meta
                title={pokemon.name.toUpperCase()}
                description={
                  <div>
                    <div>HP: {pokemon.stats.hp}</div>
                    <div>Attack: {pokemon.stats.attack}</div>
                    <div>Defense: {pokemon.stats.defense}</div>
                    <div>Speed: {pokemon.stats.speed}</div>
                    <div style={{ marginTop: 8, fontWeight: 'bold' }}>Сила: {totalPower.toFixed(1)}</div>
                  </div>
                }
              />
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export default Collection