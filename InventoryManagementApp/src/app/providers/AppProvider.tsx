import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { NavigationContainer } from '@react-navigation/native'
import QueryProvider from './QueryProvider'
import RootNavigator from '../navigation/RootNavigator'

const AppProvider = () => {
  return (
    <QueryProvider>
      <GestureHandlerRootView>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </GestureHandlerRootView>
    </QueryProvider>
  )
}

export default AppProvider

const styles = StyleSheet.create({})