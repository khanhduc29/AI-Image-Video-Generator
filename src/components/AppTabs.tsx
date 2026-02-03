import { Tabs, Paper } from "@mantine/core";
import { IconPhoto, IconVideo } from "@tabler/icons-react";
import { ImageGenerateForm } from "./image/ImageGenerateForm";
import { ImageTable } from "./image/ImageTable";
import { VideoGenerateForm } from "./video/VideoGenerateForm";
import { VideoTable } from "./video/VideoTable";
import { mockImages } from "../data/mockImages";
import { mockVideos } from "../data/mockVideos";

export function AppTabs() {
  return (
    <Paper shadow="md" radius="lg" p="md">
      <Tabs
        defaultValue="image"
        radius="xl"
        styles={{
          root: {
            backgroundColor: "transparent",
          },

          list: {
            backgroundColor: "#0f111a",
            borderRadius: 999,
            padding: 4,
            border: "1px solid #1f2233",
            gap: 4,
          },

          tab: {
            height: 40,
            padding: "0 18px",
            borderRadius: 999,
            fontSize: 14,
            fontWeight: 500,
            color: "#9ca3af",
            backgroundColor: "transparent",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "all .2s ease",

            "&:hover": {
              backgroundColor: "#1f2233",
              color: "#e5e7eb",
            },

            "&[data-active]": {
              backgroundColor: "#ffffff",
              color: "#111827",
              boxShadow: "0 1px 3px rgba(0,0,0,.25)",

              /* icon cũng đổi màu theo */
              "& svg": {
                color: "#111827",
              },
            },
          },

          tabLabel: {
            display: "flex",
            alignItems: "center",
            gap: 8,
          },
        }}
      >
        <Tabs.List>
          <Tabs.Tab
            value="image"
            leftSection={<IconPhoto size={16} />}
          >
            Tạo ảnh
          </Tabs.Tab>

          <Tabs.Tab
            value="video"
            leftSection={<IconVideo size={16} />}
          >
            Tạo video
          </Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="image" pt="md">
          <ImageGenerateForm />
          <ImageTable data={mockImages} />
        </Tabs.Panel>

        <Tabs.Panel value="video" pt="md">
          <VideoGenerateForm />
          <VideoTable data={mockVideos} />
        </Tabs.Panel>
      </Tabs>
    </Paper>
  );
}
