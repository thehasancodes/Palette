import { Image } from "expo-image";
import { Pressable, StyleSheet } from "react-native";
import { theme } from "../constants/theme";
import { getImageSize, wp } from "../helpers/common";
const ImageCard = ({ item, index, columns, router }) => {
  const getImageHeight = () => {
    let { imageHeight: height, imageWidth: width } = item;
    return { height: getImageSize(height, width) };
  };

  const isLastInRow = (index + 1) % columns === 0;

  // Calculate the width for each card
  const getImageWidth = () => {
    const totalHorizontalPadding = wp(4) * 2; // padding from both sides (matches ImageGrid padding)
    const gap = wp(3);
    const totalGaps = (columns - 1) * gap;
    const availableWidth = wp(100) - totalHorizontalPadding - totalGaps;
    return availableWidth / columns;
  };

  return (
    <Pressable
      onPress={() =>
        router.push({ pathname: "home/image", params: { ...item } })
      }
      style={[
        styles.imageWrapper,
        { width: getImageWidth() },
        !isLastInRow && styles.spacing,
      ]}
    >
      <Image
        style={[styles.image, getImageHeight()]}
        source={item?.webformatURL}
        transition={100}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  image: {
    height: 300,
    width: "100%",
  },
  imageWrapper: {
    backgroundColor: theme.colors.grayBG,
    borderRadius: theme.radius.xl,
    borderCurve: "continuous",
    overflow: "hidden",
    marginBottom: wp(2),
  },
  spacing: {
    marginRight: wp(2),
  },
});

export default ImageCard;
