import { FlashList } from "@shopify/flash-list";
import { StyleSheet, View } from "react-native";
import { getColumnCount, wp } from "../helpers/common";
import ImageCard from "./imageCard";
const ImageGrid = ({ images, router }) => {
  const columns = getColumnCount();
  return (
    <View style={styles.container}>
      <FlashList
        data={images}
        masonry
        numColumns={columns}
        intialNumToRender={1000}
        contentContainerStyle={styles.listContainerStyle}
        renderItem={({ item, index }) => (
          <ImageCard
            item={item}
            router={router}
            index={index}
            columns={columns}
          />
        )}
        estimatedItemSize={200}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    minHeight: 3,
    width: wp(100),
  },
  listContainerStyle: {
    paddingHorizontal: wp(4),
  },
});
export default ImageGrid;
