import { icons } from '@/constants/icons'
import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

const Saved = () => {
  return (
    <View className='bg-primary flex-1 px-10'>
          <View className='flex- items-center justify-center flex-1 flex-col gap-5'>
            <Image source={icons.save} tintColor='#fff' />
            <Text className='text-gray-300 text-base'>
              Saved
            </Text>
          </View>
        </View>
  )
}

export default Saved

const styles = StyleSheet.create({})