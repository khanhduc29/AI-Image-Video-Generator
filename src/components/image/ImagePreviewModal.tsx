import { Modal, Image } from "@mantine/core";
import type { ImageItem } from "../../data/mockImages";

interface Props {
  opened: boolean;
  onClose: () => void;
  item: ImageItem | null;
}

export function ImagePreviewModal({ opened, onClose, item }: Props) {
  if (!item) return null;

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      centered
      title={item.name}
    >
      <Image src={item.url} radius="md" />
    </Modal>
  );
}
