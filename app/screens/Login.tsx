import { useState } from "react"
import { TouchableOpacity, FlatList, View, Image } from "react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"

export const Login = () => {
  const [pin, setPin] = useState<number[]>([])

  const slapLogo = require("@assets/images/slap-logo.png")

  const pinLength = 4

  const diaPad = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "del"]

  function DiaPad({ onPress }: { onPress: (item: (typeof diaPad)[number]) => void }) {
    return (
      <FlatList
        data={diaPad}
        numColumns={3}
        contentContainerClassName="gap-2 border"
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              data-selected={typeof item === "number"}
              disabled={item === ""}
              className="w-20 h-20 m-2 data-[selected=true]:border rounded-full items-center justify-center"
              onPress={() => onPress(item)}
            >
              <Text className="font-extrabold">{item}</Text>
            </TouchableOpacity>
          )
        }}
      />
    )
  }

  return (
    <Screen safeAreaEdges={["top", "bottom"]}>
      <View className="border border-amber-400 h-full">
        <View className="items-center m-4">
          <Image source={slapLogo} className="h-12 w-36" />
        </View>
        <View className="m-8">
          <View className="items-center">
            <Text className="text-bold">Enter PIN</Text>
          </View>
          <View className="flex-row gap-4 justify-center h-10 items-center">
            {[...Array(pinLength).keys()].map((i) => {
              const isSelected = i < pin.length
              return (
                <View
                  key={i}
                  data-selected={isSelected}
                  className="w-4 h-4 rounded-full data-[selected=true]:bg-amber-400 border"
                ></View>
              )
            })}
          </View>
        </View>
        <View className="w-full border border-amber-900 self-center items-center">
          <DiaPad
            onPress={(item) => {
              if (item === "del") {
                setPin((prevPin) => prevPin.slice(0, prevPin.length - 1))
              } else if (typeof item === "number") {
                if (pin.length === pinLength) return
                setPin((prevPin) => [...prevPin, item])
              }
            }}
          />
        </View>
      </View>
    </Screen>
  )
}
