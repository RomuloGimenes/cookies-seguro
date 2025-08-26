import {Button, StyleSheet, Text, View} from "react-native";


export default function Home() {

    return (
        <View style={styles.container}>
            <Text>Olá...</Text>
            <Button title="sair" onPress={ }/>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      justifyContent: "center",
      gap: 16  
    }
})