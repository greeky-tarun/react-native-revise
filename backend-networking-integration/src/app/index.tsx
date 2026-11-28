// import { useState } from "react";
// import {
//   Button,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from "react-native";

// export default function Index() {
//   const [id, setId] = useState("");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [output, setOutput] = useState("Tap a button to call an API route.");

//   async function callApi(url: string, options?: RequestInit) {
//     try {
//       const res = await fetch(url, options);
//       const data = await res.json();
//       setOutput(JSON.stringify(data, null, 2));
//     } catch (error) {
//       setOutput(String(error));
//     }
//   }

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <TextInput
//         style={styles.input}
//         placeholder="ID (for GET by id, PATCH, DELETE)"
//         value={id}
//         onChangeText={setId}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Name (for POST, PATCH)"
//         value={name}
//         onChangeText={setName}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Email (for POST, PATCH)"
//         value={email}
//         onChangeText={setEmail}
//       />

//       <View style={styles.buttons}>
//         <Button
//           title="GET /api/users"
//           onPress={() => callApi("/api/users")}
//         />
//         <Button
//           title="POST /api/users"
//           onPress={() =>
//             callApi("/api/users", {
//               method: "POST",
//               headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({ name, email }),
//             })
//           }
//         />
//         <Button
//           title="GET /api/users/:id"
//           onPress={() => callApi(`/api/users/${id}`)}
//         />
//         <Button
//           title="PATCH /api/users/:id"
//           onPress={() =>
//             callApi(`/api/users/${id}`, {
//               method: "PATCH",
//               headers: { "Content-Type": "application/json" },
//               body: JSON.stringify({ name, email }),
//             })
//           }
//         />
//         <Button
//           title="DELETE /api/users/:id"
//           onPress={() => callApi(`/api/users/${id}`, { method: "DELETE" })}
//         />
//       </View>

//       <Text style={styles.label}>Output:</Text>
//       <Text style={styles.output}>{output}</Text>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//     gap: 10,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 6,
//     padding: 10,
//   },
//   buttons: {
//     gap: 8,
//   },
//   label: {
//     fontWeight: "bold",
//     marginTop: 8,
//   },
//   output: {
//     backgroundColor: "#f4f4f4",
//     padding: 12,
//     borderRadius: 6,
//     fontFamily: "monospace",
//   },
// });

import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";

const indexScreen = () => {
  useEffect(() => {
    async function pingBackend() {
      const res = await fetch("http://10.68.68.4:8081/api/v1/hello");
      const data = await res.json;
      console.log(data);
    }
    pingBackend();
  }, []);
  return (
    <View>
      <Text>indexScreen</Text>
    </View>
  );
};

export default indexScreen;

const styles = StyleSheet.create({});
