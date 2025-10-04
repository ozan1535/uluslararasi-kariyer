import { WebView } from "react-native-webview";
import { useRef } from "react";
import { StyleSheet } from "react-native";
import Constants from "expo-constants";

export default function App() {
  const webviewRef = useRef(null);

  return (
    <WebView
      ref={webviewRef}
      style={styles.container}
      source={{ uri: "https://www.uluslararasi-kariyer.com/" }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Constants.statusBarHeight,
  },
});
