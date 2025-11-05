import React, { useState, useMemo } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Modal,
  useWindowDimensions,
  Alert,
} from "react-native";
import Slider from "@react-native-community/slider";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";
import { Canvas, Path } from "@shopify/react-native-skia";
import colors from "../utils/colors";
import { useStyles } from "../utils/styles";
import SpringButton from "../components/SpringButton";

interface IPath {
  segments: string[];
  color?: string;
  strokeWidth?: number;
}

export default function Draw() {
  const AppStyle = useStyles();
  const { width, height } = useWindowDimensions();
  const [paths, setPaths] = useState<IPath[]>([]);
  const [redoStack, setRedoStack] = useState<IPath[]>([]);
  const [brushColor, setBrushColor] = useState("#06d6a0");
  const [brushWidth, setBrushWidth] = useState(5);
  const [brushType, setBrushType] = useState<"simple" | "rectangle" | "circle">("simple");
  const [backgroundColor, setBackgroundColor] = useState(colors.creamColorCode);
  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => setModalVisible(!isModalVisible);

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .onStart((g) => {
          setRedoStack([]);

          const newPath: IPath = {
            segments: [`M ${g.x} ${g.y}`],
            color: brushColor,
            strokeWidth: brushWidth,
          };

          setPaths((prevPaths) => [...prevPaths, newPath]);
        })
        .onUpdate((g) => {
          setPaths((prevPaths) => {
            const updatedPaths = [...prevPaths];
            const lastPath = updatedPaths[updatedPaths.length - 1];

            if (lastPath) {
              if (brushType === "rectangle") {
                const size = 20;
                const x = g.x - size / 2;
                const y = g.y - size / 2;
                lastPath.segments.push(`M ${x} ${y}`);
                lastPath.segments.push(`L ${x + size} ${y}`);
                lastPath.segments.push(`L ${x + size} ${y + size}`);
                lastPath.segments.push(`L ${x} ${y + size}`);
                lastPath.segments.push(`Z`);
              } else if (brushType === "circle") {
                const radius = 10;
                lastPath.segments.push(`M ${g.x - radius} ${g.y}`);
                lastPath.segments.push(`A ${radius} ${radius} 0 1 1 ${g.x + radius} ${g.y}`);
                lastPath.segments.push(`A ${radius} ${radius} 0 1 1 ${g.x - radius} ${g.y}`);
              } else {
                lastPath.segments.push(`L ${g.x} ${g.y}`);
              }
            }

            return updatedPaths;
          });
        })
        .minDistance(1),
    [brushColor, brushWidth, brushType]
  );

  const handleUndo = () => {
    setPaths((prevPaths) => {
      if (prevPaths.length > 0) {
        const lastPath = prevPaths[prevPaths.length - 1];
        setRedoStack((prevRedoStack) => [...prevRedoStack, lastPath]);
        return prevPaths.slice(0, -1);
      }
      return prevPaths;
    });
  };

  const handleRedo = () => {
    setRedoStack((prevRedoStack) => {
      if (prevRedoStack.length > 0) {
        const lastRedoPath = prevRedoStack[prevRedoStack.length - 1];
        setPaths((prevPaths) => [...prevPaths, lastRedoPath]);
        return prevRedoStack.slice(0, -1);
      }
      return prevRedoStack;
    });
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GestureDetector gesture={pan}>
        <View style={[styles.canvasContainer, { backgroundColor }]}>
          <Canvas style={{ flex: 1 }}>
            {paths.map((p, index) => (
              <Path
                key={index}
                path={p.segments.join(" ")}
                strokeWidth={p.strokeWidth}
                style="stroke"
                color={p.color}
              />
            ))}
          </Canvas>
        </View>
      </GestureDetector>

      <Modal visible={isModalVisible} transparent={true} animationType="slide" onRequestClose={toggleModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={[styles.modalTitle, AppStyle.chewyRegular]}>Drawing Settings</Text>

            <Text style={[styles.sectionLabel, AppStyle.chewyRegular]}>Brush Type:</Text>
            <View style={styles.colorPicker}>
              {["simple", "rectangle", "circle"].map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.typeButton,
                    { backgroundColor: brushType === type ? "#ddd" : "#fff" },
                  ]}
                  onPress={() => setBrushType(type as any)}
                >
                  <Text style={[AppStyle.chewyRegular,AppStyle.colorShadedBlack,{
                    textTransform:'capitalize',

                  }]}>{type.slice(0,3)}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.sectionLabel, AppStyle.chewyRegular]}>Brush Color:</Text>
            <View style={styles.colorPicker}>
              {["#06d6a0", "#ef476f", "#118ab2", "#ffd166", "#073b4c"].map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[styles.colorButton, { backgroundColor: color }]}
                  onPress={() => setBrushColor(color)}
                />
              ))}
            </View>

            <Text style={[styles.sectionLabel, AppStyle.chewyRegular]}>Background Color:</Text>
            <View style={styles.colorPicker}>
              {["#FFFFFF", "#EAEAEA", "#FFD700", "#90EE90", "#ADD8E6"].map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[styles.colorButton, { backgroundColor: color }]}
                  onPress={() => {
                    if (color === brushColor) {
                      Alert.alert("Invalid Selection", "Background cannot be the same as brush color.");
                    } else {
                      setBackgroundColor(color);
                    }
                  }}
                />
              ))}
            </View>

            <Text style={[styles.sectionLabel, AppStyle.chewyRegular]}>Brush Width:</Text>
            <Slider
              style={styles.slider}
              minimumValue={1}
              maximumValue={20}
              step={1}
              value={brushWidth}
              onValueChange={setBrushWidth}
              minimumTrackTintColor={brushColor}
              thumbTintColor={brushColor}
            />

            <SpringButton
              text="Close"
              onPress={toggleModal}
              styleView={[
                AppStyle.commonAlignSelf,
                { backgroundColor: colors.darkViloite6200Color, width: width * 0.3, marginTop: 10 },
              ]}
              textStyle={[{ textAlign: "center" }]}
            />
          </View>
        </View>
      </Modal>

      <View style={[styles.topButtonContainer, { marginBottom: height * 0.07 }]}>
        <TouchableOpacity onPress={toggleModal} style={styles.settingsButton}>
          <Icon name="brush" size={25} color="black" />
          <Text style={[styles.topButtonText, AppStyle.chewyRegular]}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleUndo}
          disabled={paths.length === 0}
          style={[styles.topButton, paths.length === 0 && styles.disabledButton]}
        >
          <Icon name="undo" size={25} color={paths.length === 0 ? "#ccc" : "blue"} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleRedo}
          disabled={redoStack.length === 0}
          style={[styles.topButton, redoStack.length === 0 && styles.disabledButton]}
        >
          <Icon name="redo" size={25} color={redoStack.length === 0 ? "#ccc" : "green"} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setPaths([]);
            setRedoStack([]);
          }}
        >
          <Icon name="delete" size={25} color="red" />
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  canvasContainer: { flex: 8 },
  modalOverlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0, 0, 0, 0.5)" },
  modalContent: { width: "90%", backgroundColor: "white", borderRadius: 10, padding: 20 },
  modalTitle: { fontSize: 18, marginBottom: 10, color: colors.blackColor },
  sectionLabel: { fontSize: 14, marginBottom: 5, color: colors.blackColor },
  colorPicker: { flexDirection: "row", justifyContent: "space-around", marginBottom: 10 },
  colorButton: { width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: "#000" },
  typeButton: { padding: 10, borderRadius: 5, borderWidth: 1, borderColor: "#000" },
  slider: { width: "100%" },
  topButtonContainer: { flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingTop: 10 },
  topButton: { alignItems: "center", padding: 10 },
  topButtonText: { fontSize: 12, color: "#000", marginTop: 5 },
  disabledButton: {
    opacity:0.5
  },
  settingsButton: { alignItems: "center" },
});
