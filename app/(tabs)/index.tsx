import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

const { height } = Dimensions.get("window");

export default function Home() {
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1500595046743-cd271d694d30",
        }}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.55)", "rgba(0,0,0,0.9)"]}
          style={styles.overlay}
        >
          <View style={styles.content}>
            <Text style={styles.title}>AnimalTrace</Text>

            <Text style={styles.subtitle}>
              Smart Livestock Identification & Recovery
            </Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push("/scan")}
            >
              <Text style={styles.primaryText}>Scan Cattle QR</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => router.push("/report")}
            >
              <Text style={styles.secondaryText}>
                Report Missing Cattle
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ImageBackground>

      {/* Bottom Info Bar */}
      <View style={styles.bottomBar}>
        <Text style={styles.bottomText}>
          Secure • AI Powered • Rural Ready
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  content: {
    alignItems: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 17,
    color: "#e5e5e5",
    textAlign: "center",
    marginBottom: 50,
  },
  primaryButton: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 28,
    width: "100%",
    alignItems: "center",
    marginBottom: 15,
  },
  primaryText: {
    color: "#000000",
    fontWeight: "600",
    fontSize: 16,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    padding: 18,
    borderRadius: 28,
    width: "100%",
    alignItems: "center",
  },
  secondaryText: {
    color: "#ffffff",
    fontWeight: "500",
    fontSize: 16,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: height * 0.07,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomText: {
    color: "#e5e5e5",
    fontSize: 13,
  },
});
