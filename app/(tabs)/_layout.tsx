import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'

const TabIcon = ({ focused, icon, title }: any) => {

  if (!focused) {
    return (
      <View className='size-full justify-center items-center mt-6 rounded-full'>
        <Image source={icon} className='size-4' tintColor="#A8B5DB" />
      </View>)
  }


  return <ImageBackground
    source={images.highlight}
    className='flex flex-1 flex-row justify-center mt-6
            items-center rounded-full overflow-hidden min-h-[58px] min-w-[112px]'
  >
    <Image source={icon} tintColor="#151312" className='size-5' />
    <Text className='text-sm ml-2'>{title}</Text>
  </ImageBackground>
}

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false ,
        tabBarItemStyle : {
          width: "100%",
          height : "100%",
          justifyContent : "center",
          alignItems: 'center'  
        },
        tabBarStyle : {
          backgroundColor : '#0f0D23',
          borderRadius : 50,
          marginHorizontal : 20,
          marginBottom : 52,
          height : 50,
          position : 'absolute',
          overflow: 'hidden',
          borderColor : '0f0d23',
          borderTopWidth : 1,
          borderWidth : 1
        }
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          headerShown: false, title: "Home",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.home} title="Home" />
        }}
      />
        <Tabs.Screen
          name='search'
          options={{
            headerShown: false, title: "Search",
            tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.search} title="Search" />
          }}
        />
      <Tabs.Screen
        name='profile'
        options={{
          headerShown: false, title: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.person} title="Profile" />
        }}
      />
      <Tabs.Screen
        name='saved'
        options={{
          headerShown: false, title: "Saved",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.save} title="Saved" />
        }}
      />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})