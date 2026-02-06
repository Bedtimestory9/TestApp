import { useState } from "react"
import { TouchableOpacity, FlatList, View, Image } from "react-native"
import Animated, {
  withSequence,
  withTiming,
  withRepeat,
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated"
import Toast from "react-native-toast-message"

import { Icon } from "@/components/Icon"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"

export const Login = () => {
  const [pin, setPin] = useState<number[]>([])

  const slapLogo = require("@assets/images/slap-logo.png")

  const correctPin = [1, 2, 3, 4]
  const pinLength = 4

  const dialPad = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "del"]

  const showSuccessToast = () => {
    Toast.show({
      type: "success",
      text1: "Logged in",
      text2: "You have successfully logged in!",
      position: "bottom",
    })
  }

  const showFailToast = () => {
    Toast.show({
      type: "error",
      text1: "Failed to log in",
      text2: "Pin is incorrect.",
      position: "bottom",
    })
  }

  const offsetX = useSharedValue(0)

  const triggerShake = () => {
    offsetX.value = withSequence(
      withRepeat(withTiming(8, { duration: 60 }), 6, true),
      withTiming(0, { duration: 60 }),
    )
  }

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: offsetX.value,
        },
      ],
    }
  })

  function DialPad({ onPress }: { onPress: (item: (typeof dialPad)[number]) => void }) {
    return (
      <FlatList
        data={dialPad}
        numColumns={3}
        contentContainerClassName="gap-2"
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              data-selected={typeof item === "number"}
              testID={`dial-${item}`}
              disabled={item === ""}
              className="w-20 aspect-square m-2 data-[selected=true]:border border-[#CFC8C2] rounded-full items-center justify-center"
              onPress={() => onPress(item)}
            >
              {item === "del" ? (
                <Icon icon="caretLeft" />
              ) : (
                <Text preset="bold" size="lg">
                  {item}
                </Text>
              )}
            </TouchableOpacity>
          )
        }}
      />
    )
  }

  return (
    <Screen safeAreaEdges={["top", "bottom"]}>
      <View className="h-full">
        <View className="items-center my-8">
          <Image source={slapLogo} className="h-12 w-36" />
        </View>
        <View className="my-8">
          <View className="items-center mb-4">
            <Text preset="bold" size="lg">
              Enter PIN
            </Text>
          </View>
          <Animated.View
            style={animatedStyle}
            className="flex-row gap-4 justify-center h-10 items-center"
          >
            {[...Array(pinLength).keys()].map((i) => {
              const isSelected = i < pin.length
              return (
                <View
                  key={i}
                  testID={`pin-dot-${i}`}
                  data-selected={isSelected}
                  className="w-5 h-5 rounded-full data-[selected=true]:bg-[#12B981] border-2 border-[#BDB6B0]"
                ></View>
              )
            })}
          </Animated.View>
        </View>
        <View className="w-full self-center items-center">
          <DialPad
            onPress={(item) => {
              if (item === "del") {
                setPin((prevPin) => prevPin.slice(0, prevPin.length - 1))
              } else if (typeof item === "number") {
                setPin((prev) => {
                  if (prev.length >= pinLength) return prev

                  const next = [...prev, item]

                  if (next.length === pinLength) {
                    const isCorrect = next.every((digit, i) => digit === correctPin[i])

                    if (isCorrect) {
                      showSuccessToast()
                    } else {
                      triggerShake()
                      showFailToast()

                      setTimeout(() => {
                        setPin([])
                      }, 400)
                    }
                  }
                  return next
                })
              }
            }}
          />
        </View>
      </View>
      <Toast />
    </Screen>
  )
}
