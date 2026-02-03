import {
  Table,
  ActionIcon,
  Group,
  Text,
  Paper,
} from "@mantine/core";
import { IconEye, IconDownload, IconTrash } from "@tabler/icons-react";
import { useState } from "react";
import type { ImageItem } from "../../data/mockImages";
import { ImagePreviewModal } from "./ImagePreviewModal";

interface Props {
  data: ImageItem[];
}

export function ImageTable({ data }: Props) {
  const [preview, setPreview] = useState<ImageItem | null>(null);

  return (
    <Paper mt="lg" p="md">
      <Text fw={600} mb="sm">🖼 Ảnh đã tạo</Text>

      <Table highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Tên</Table.Th>
            <Table.Th>Thời gian</Table.Th>
            <Table.Th ta="right">Hành động</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {data.map((img) => (
            <Table.Tr key={img.id}>
              <Table.Td>{img.name}</Table.Td>
              <Table.Td>
                <Text size="sm" c="dimmed">
                  {img.createdAt}
                </Text>
              </Table.Td>
              <Table.Td ta="right">
                <Group justify="flex-end" gap="xs">
                  <ActionIcon onClick={() => setPreview(img)}>
                    <IconEye size={18} />
                  </ActionIcon>

                  <ActionIcon
                    component="a"
                    href={img.url}
                    download
                  >
                    <IconDownload size={18} />
                  </ActionIcon>

                  <ActionIcon color="red">
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <ImagePreviewModal
        opened={!!preview}
        item={preview}
        onClose={() => setPreview(null)}
      />
    </Paper>
  );
}
