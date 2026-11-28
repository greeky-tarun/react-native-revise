import { Text, View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";

export default function Index() {
  const [data, setData] = useState();
  useEffect(() => {
    async function fetchUserData() {
      try {
        const res = await fetch(
          "https://prod-main-api-704464-00tre1p1erm.compute.instacloud-edge.com/api/v1/public/randomusers",
        );
        const data = await res.json();
        console.log(data);
        setData(data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchUserData();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
