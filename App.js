import { WebView } from "react-native-webview";
import { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import Constants from "expo-constants";
import * as NavigationBar from "expo-navigation-bar";

export default function App() {
  const webviewRef = useRef(null);

  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden");
    NavigationBar.setVisibilityAsync("immersive");
  }, []);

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
