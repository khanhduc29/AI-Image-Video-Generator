import { Modal } from "@mantine/core";
import type { VideoItem } from "../../data/mockVideos";

interface Props {
  opened: boolean;
  onClose: () => void;
  item: VideoItem | null;
}

export function VideoPreviewModal({ opened, onClose, item }: Props) {
  if (!item) return null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      centered
      title={item.name}
    >
      <video
        src={item.url}
        controls
        style={{
          width: "100%",
          borderRadius: 8,
          background: "#000",
        }}
      />
    </Modal>
  );
}
