import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '../../services/api/queryClient'

const QueryProvider = ({ children }) => {
  return (
    <View>
      <Text>QueryProvider</Text>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </View>
  )
}

export default QueryProvider

const styles = StyleSheet.create({})