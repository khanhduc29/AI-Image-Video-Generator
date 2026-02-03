import {
  Table,
  ActionIcon,
  Group,
  Text,
  Paper,
} from "@mantine/core";
import {
  IconEye,
  IconDownload,
  IconTrash,
} from "@tabler/icons-react";
import { useState } from "react";
import type { VideoItem } from "../../data/mockVideos";
import { VideoPreviewModal } from "./VideoPreviewModal";

interface Props {
  data: VideoItem[];
}

export function VideoTable({ data }: Props) {
  const [preview, setPreview] = useState<VideoItem | null>(null);

  return (
    <Paper mt="lg" p="md">
      <Text fw={600} mb="sm">🎬 Video đã tạo</Text>

      <Table highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Tên</Table.Th>
            <Table.Th>Thời gian</Table.Th>
            <Table.Th ta="right">Hành động</Table.Th>
          </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
          {data.map((video) => (
            <Table.Tr key={video.id}>
              <Table.Td>{video.name}</Table.Td>

              <Table.Td>
                <Text size="sm" c="dimmed">
                  {video.createdAt}
                </Text>
              </Table.Td>

              <Table.Td ta="right">
                <Group justify="flex-end" gap="xs">
                  <ActionIcon onClick={() => setPreview(video)}>
                    <IconEye size={18} />
                  </ActionIcon>

                  <ActionIcon
                    component="a"
                    href={video.url}
                    download
                  >
                    <IconDownload size={18} />
                  </ActionIcon>

                  <ActionIcon
                    color="red"
                    onClick={() => {
                      if (confirm("Xóa video này?")) {
                        // TODO: gọi API delete video
                      }
                    }}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      <VideoPreviewModal
        opened={!!preview}
        item={preview}
        onClose={() => setPreview(null)}
      />
    </Paper>
  );
}
