import {ThreeDots} from 'react-loader-spinner'
import NxtWatchContext from '../../context/NxtWatchContext'
import {LoaderContainer} from './styledComponents'

const LoaderView = () => (
  <NxtWatchContext.Consumer>
    {value => {
      const {isLightTheme} = value
      return (
        <LoaderContainer data-testid="loader">
          <ThreeDots
            height="50"
            width="50"
            color={isLightTheme ? '#000000' : '#ffffff'}
            ariaLabel="loading"
            visible={true}
          />
        </LoaderContainer>
      )
    }}
  </NxtWatchContext.Consumer>
)

export default LoaderView
