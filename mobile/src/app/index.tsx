import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentRef } from "react";
import {
  ActivityIndicator,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import WebView from "react-native-webview";
import type {
  WebViewMessageEvent,
  WebViewNavigation,
  WebViewProps,
} from "react-native-webview";
import * as SplashScreen from "expo-splash-screen";
import { APP_START_URL, SITE_URL } from "@/lib/config";
import {
  registerForPushNotificationsAsync,
  syncPushRegistration,
} from "@/lib/push";
import {
  parseBridgeMessage,
  PROFILE_BRIDGE_JS,
} from "@/lib/webview-bridge";

// RN 0.88 + react-native-webview typings conflict under React 19.
const AppWebView = WebView as unknown as React.ComponentType<
  WebViewProps & { ref?: React.Ref<ComponentRef<typeof WebView>> }
>;

const ALLOWED_HOST_SUFFIXES = [
  "maru-delivery.netlify.app",
  "alfabank.ru",
  "supabase.co",
];

function isAllowedUrl(url: string): boolean {
  if (url.startsWith(SITE_URL)) return true;
  try {
    const host = new URL(url).hostname;
    return ALLOWED_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`),
    );
  } catch {
    return false;
  }
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const webRef = useRef<ComponentRef<typeof WebView> | null>(null);
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const lastSyncedPhone = useRef("");

  const syncPhone = useCallback(
    async (phone: string) => {
      if (!pushToken || !phone || phone === lastSyncedPhone.current) return;
      try {
        await syncPushRegistration({ token: pushToken, phone });
        lastSyncedPhone.current = phone;
      } catch (err) {
        console.warn("[push] sync failed", err);
      }
    },
    [pushToken],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const token = await registerForPushNotificationsAsync();
      if (cancelled) return;
      setPushToken(token);
      if (token) {
        try {
          await syncPushRegistration({ token });
        } catch (err) {
          console.warn("[push] initial register failed", err);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onMessage = useCallback(
    (event: WebViewMessageEvent) => {
      const message = parseBridgeMessage(event.nativeEvent.data);
      if (!message) return;
      if (message.type === "profile" && typeof message.phone === "string") {
        void syncPhone(message.phone);
      }
    },
    [syncPhone],
  );

  const onShouldStart = useCallback((request: WebViewNavigation) => {
    const { url } = request;
    if (url.startsWith("tel:") || url.startsWith("mailto:")) {
      void Linking.openURL(url);
      return false;
    }
    if (url.startsWith("about:") || url.startsWith("blob:")) return true;
    if (!isAllowedUrl(url)) {
      void Linking.openURL(url);
      return false;
    }
    return true;
  }, []);

  const containerStyle = useMemo(
    () => [
      styles.root,
      {
        paddingTop: insets.top,
        paddingBottom: Platform.OS === "ios" ? 0 : insets.bottom,
      },
    ],
    [insets.bottom, insets.top],
  );

  return (
    <View style={containerStyle}>
      {error ? (
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Не удалось открыть меню</Text>
          <Text style={styles.errorBody}>{error}</Text>
          <Pressable
            style={styles.retry}
            onPress={() => {
              setError("");
              setLoading(true);
              webRef.current?.reload();
            }}
          >
            <Text style={styles.retryText}>Повторить</Text>
          </Pressable>
        </View>
      ) : (
        <AppWebView
          ref={webRef}
          source={{ uri: APP_START_URL }}
          style={styles.webview}
          onLoadEnd={() => {
            setLoading(false);
            void SplashScreen.hideAsync();
          }}
          onError={(event: { nativeEvent: { description?: string } }) => {
            setLoading(false);
            setError(event.nativeEvent.description || "Ошибка сети");
            void SplashScreen.hideAsync();
          }}
          onHttpError={(event: { nativeEvent: { statusCode: number } }) => {
            if (event.nativeEvent.statusCode >= 500) {
              setError(`Сайт временно недоступен (${event.nativeEvent.statusCode})`);
            }
          }}
          onMessage={onMessage}
          injectedJavaScript={PROFILE_BRIDGE_JS}
          injectedJavaScriptBeforeContentLoaded={PROFILE_BRIDGE_JS}
          onShouldStartLoadWithRequest={onShouldStart}
          allowsBackForwardNavigationGestures
          sharedCookiesEnabled
          thirdPartyCookiesEnabled
          setSupportMultipleWindows={false}
          pullToRefreshEnabled
          applicationNameForUserAgent="MaruPickupApp"
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
        />
      )}

      {loading && !error ? (
        <View style={styles.loader} pointerEvents="none">
          <ActivityIndicator color="#3b82f6" size="large" />
          <Text style={styles.loaderText}>МАРУ</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000000",
  },
  webview: {
    flex: 1,
    backgroundColor: "#000000",
  },
  loader: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000000",
    gap: 14,
  },
  loaderText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: -1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
    gap: 10,
  },
  errorTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  errorBody: {
    color: "rgba(255,255,255,0.55)",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
  },
  retry: {
    marginTop: 12,
    backgroundColor: "#3b82f6",
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
  },
  retryText: {
    color: "#fff",
    fontWeight: "700",
  },
});
