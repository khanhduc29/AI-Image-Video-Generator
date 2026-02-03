import { Button, Group, Select, Stack, Textarea, Switch } from "@mantine/core";
import { useForm } from "@mantine/form";

export function VideoGenerateForm() {
  const form = useForm({
    initialValues: {
      prompt: "",
      duration: "8",
      aspectRatio: "16:9",
      style: "Cinematic",
      voice: false,
    },
  });

  return (
    <form>
      <Stack>
        <Textarea
          label="Prompt mô tả video"
          placeholder="Video giới thiệu quán cà phê cá Koi phong cách điện ảnh..."
          minRows={10}
          required
          {...form.getInputProps("prompt")}
          radius="md"
          styles={{
            input: {
              height: 180, // 👈 chiều cao cố định
              overflowY: "auto", // 👈 scroll khi dài
              resize: "none", // 👈 không cho kéo
              fontSize: 15,
              lineHeight: 1.6,
              padding: "12px 14px",
              backgroundColor: "#0f111a",
              border: "1px solid #1f2233",
              transition: "border-color .2s ease, box-shadow .2s ease",

              "&::placeholder": {
                color: "#6b7280",
              },

              "&:focus": {
                borderColor: "#8b5cf6",
                boxShadow: "0 0 0 1px rgba(139,92,246,.6)",
              },
            },

            label: {
              fontWeight: 500,
              marginBottom: 6,
            },
          }}
        />

        <Group grow>
          <Select
            label="Thời lượng (giây)"
            data={["3", "5", "8", "10", "15"]}
            {...form.getInputProps("duration")}
          />

          <Select
            label="Tỷ lệ"
            data={["16:9", "9:16", "1:1"]}
            {...form.getInputProps("aspectRatio")}
          />
        </Group>

        <Select
          label="Phong cách"
          data={[
            "Cinematic",
            "Realistic",
            "Advertising",
            "Anime",
            "Documentary",
          ]}
          {...form.getInputProps("style")}
        />

        <Switch
          label="Thêm voice đọc"
          {...form.getInputProps("voice", { type: "checkbox" })}
        />

        <Button size="md">🎬 Tạo video</Button>
      </Stack>
    </form>
  );
}
