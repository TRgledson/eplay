import { useDispatch } from 'react-redux'

import { Game } from '../../pages/Home'
import { parseToBrl } from '../../utils'
import { add, open } from '../../store/reducers/cart'

import Button from '../Button'
import Tag from '../Tag'

import * as S from './styled'

type Props = {
  game: Game
}

const Hero = ({ game }: Props) => {
  const dispatch = useDispatch()

  const addToCart = () => {
    dispatch(add(game))
    dispatch(open())
  }

  return (
    <S.Banner style={{ backgroundImage: `url(${game.media.cover})` }}>
      <div className="container">
        <div>
          <div>
            <Tag>{game.details.category}</Tag>
            <Tag>{game.details.system}</Tag>
          </div>
        </div>
        <S.Infos>
          <h2>{game.name}</h2>
          <p>
            {game.prices.discount && (
              <span>
                De <s>{parseToBrl(game.prices.old)}</s>
              </span>
            )}{' '}
            {game.prices.current && (
              <>
                <br />
                Por {parseToBrl(game.prices.current)}
              </>
            )}
          </p>
          {game.prices.current && (
            <Button
              type="button"
              title="Clique aqui para adicionar este jogo ao carrinho"
              variant="primary"
              onClick={addToCart}
            >
              Adicionar ao carrinho
            </Button>
          )}
        </S.Infos>
      </div>
    </S.Banner>
  )
}

export default Hero
