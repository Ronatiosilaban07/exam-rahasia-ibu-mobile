import { useAuth } from "@/context/Auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import WebView from "react-native-webview";
export default function WebViewScreen() {

    const webViewRef = useRef<WebView>(null);
    let navigation = useRouter()
    const [loading, setLoading] = useState(true);

    let {token, user} = useAuth()
    // inject sebelum web load
    const injectedJavaScript = `
        (function() {
            localStorage.setItem(
                "rahasia_bunda_token",
                "${token}"
            );
            localStorage.setItem(
                "isMobile",
                "true"
            );
            localStorage.setItem(
                "rahasia_bunda_auth",
                '${JSON.stringify(user)}'
            );

            true;
        })();
    `;

    const handleMessage = async (event: any) => {
        try {
            const data = JSON.parse(event.nativeEvent.data);
            console.log("Message from Web:", data);
            if (data.type === "LOGOUT") {
                await AsyncStorage.removeItem("token");
                await AsyncStorage.removeItem("user");

                Alert.alert("Logout", "Anda telah logout");

                navigation.replace("/screen/auth/login");

            }
        } catch (error) {
            console.log("WebView message error:", error);
        }
    };

  return (
    <SafeAreaView style={{ flex: 1 }}>

      {loading && (
        <ActivityIndicator
          size="large"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            zIndex: 999,
          }}
        />
      )}

      <WebView
        ref={webViewRef}
        source={{
          uri: "https://rahasia-ibu-app.netlify.app/recipes",
        }}
        injectedJavaScriptBeforeContentLoaded={
          injectedJavaScript
        }
        javaScriptEnabled={true}
        domStorageEnabled={true}
        originWhitelist={["*"]}
        onMessage={handleMessage}
        onLoadEnd={() => setLoading(false)}
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
      />

    </SafeAreaView>
  );
}
