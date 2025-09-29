import React from 'react'
import {Provider} from 'react-redux'
import store from './Store'
import Ui from './Ui'
const Main = () => {
  return (

        <Provider store={store}>
 <Ui/>
        </Provider>
     

  )
}

export default Main
