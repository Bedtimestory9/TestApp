import { TouchableOpacity, FlatList, View } from "react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"

export const Login = () => {
  const diaPad = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"]

  function DiaPad() {
    return (
      <FlatList
        data={diaPad}
        numColumns={3}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity>
              <Text>{item}</Text>
            </TouchableOpacity>
          )
        }}
      />
    )
  }

  return (
    <Screen safeAreaEdges={["top", "bottom"]}>
      <View className="self-center border items-center">
        <DiaPad />
      </View>
    </Screen>
  )
}
