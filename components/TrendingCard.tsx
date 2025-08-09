import { images } from '@/constants/images';
import MaskedView from '@react-native-masked-view/masked-view';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const TrendingCard = ({movie : { movieId , title , posterUrl } , index}:any) => {
  return (
    <Link href={`/movies/${movieId}`} asChild>
      <TouchableOpacity className='w-32 relative pl-5 pb-8'>
        <Image source={{ uri : posterUrl }} className='w-36 h-48 rounded-lg' resizeMode='cover'/>
        <View className="absolute bottom-10 -left-1.5 px-2 py- rounded-full">
          <MaskedView maskElement={
            <Text className='font-bold text-white text-7xl'>{index + 1}</Text>
          }>
            <Image source={images.rankingGradient} className='size-16' resizeMode='cover' />

          </MaskedView>
        </View>
        <View className='flex-1 absolute bottom-2 left-14'>
          <Text className='flex-1 z-10 text-sm font-bold mt-2 text-light-200 text-red' numberOfLines={1}>
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  )
}

export default TrendingCard