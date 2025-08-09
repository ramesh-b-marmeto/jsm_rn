import { icons } from '@/constants/icons'
import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

const Profile = () => {
  return (
    <View className='bg-primary flex-1 px-10'>
      <View className='flex- items-center justify-center flex-1 flex-col gap-5'>
        <Image source={icons.person} tintColor='#fff' />
        <Text className='text-gray-300 text-base'>
          Profile
        </Text>
      </View>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({})