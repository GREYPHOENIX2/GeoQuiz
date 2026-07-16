import { StyleSheet, Dimensions } from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

// ===== Responsive helpers =====
const scale = screenWidth / 412;
const responsiveFont = (size) => size * scale;

// Standardized sizes
const buttonWidth = screenWidth * 0.9;
const buttonHeight = screenHeight * 0.09;
const smallButtonHeight = screenHeight * 0.099;
const questionBoxWidth = screenWidth * 0.9;
const questionBoxHeight = screenHeight * 0.25;

const styles = StyleSheet.create({

  HomeContainer: {
    flex: 1,
    paddingTop: 10,
  },

  container: {
    flex: 1,
    backgroundColor: "#f7f1e8", // slightly cleaner light beige
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  // ================= BUTTONS =================

  Button: {
    width: buttonWidth,
    height: smallButtonHeight,
    borderColor: "#6b3e26", // deeper contrast brown
    borderWidth: 2,
    backgroundColor: "#b07d57", // warmer, less muddy brown
    borderRadius: 12,
    marginVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  QuizButton: {
    width: buttonWidth,
    height: buttonHeight,
    borderColor: "#5a3320", // stronger dark brown
    borderWidth: 2,
    backgroundColor: "#b07d57", // consistent but improved brown
    borderRadius: 25,
    marginVertical: 10,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  RestartButton: {
    width: buttonWidth,
    height: buttonHeight,
    backgroundColor: "#5a3320", // richer dark brown (less muddy)
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  quizbtnContainer: {
    width: "100%",
    alignItems: "center",
  },

  // ================= QUESTION BOX =================

  questionBox: {
    width: questionBoxWidth,
    height: questionBoxHeight,
    borderWidth: 2,
    borderColor: "#bfa58a", // softer but clearer border
    borderRadius: 20,
    backgroundColor: "#f3ece3", // cleaner light tone
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  RestartBox: {
    width: questionBoxWidth,
    height: questionBoxHeight,
    borderWidth: 2,
    borderColor: "#bfa58a",
    borderRadius: 20,
    backgroundColor: "#f3ece3",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
    marginTop: screenHeight * 0.1,
  },

  NumText: {
    fontSize: responsiveFont(18),
    marginBottom: 10,
  },

  // ================= TEXT =================

  text: {
    fontSize: responsiveFont(20),
    textAlign: "center",
    color: "#ffffff",
    fontWeight: "700",
  },

  Rtext: {
    fontSize: responsiveFont(20),
    color: "#ffffff",
    fontWeight: "700",
    letterSpacing: 1,
  },

  btntext: {
    fontSize: responsiveFont(22),
    color: "#ffffff",
    textAlign: "center",
  },

  btnReward: {
    fontSize: responsiveFont(14),
    color: "#ffffff",
    textAlign: "center",
  },

  questionBoxText: {
    fontSize: responsiveFont(20),
    textAlign: "center",
    color: "#3e2a1f", // slightly deeper for better readability
  },

  // ================= SPACING =================

  Dummy: {
    height: screenHeight * 0.05,
  },

  // ================= ADS =================

  adContain: {
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 6,
    width: "100%",
  },
});

export default styles;