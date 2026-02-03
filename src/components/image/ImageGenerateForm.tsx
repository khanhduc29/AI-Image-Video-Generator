import {
  Button,
  Group,
  Select,
  Stack,
  Textarea,
  NumberInput,
  Switch,
} from "@mantine/core";
import { useForm } from "@mantine/form";

export function ImageGenerateForm() {
  const form = useForm({
    initialValues: {
      prompt: "",
      style: "Realistic",
      aspectRatio: "1:1",
      quantity: 1,
      negativePrompt: "",
      upscale: false,
    },
  });

  return (
    <form>
      <Stack>
        <Textarea
          label="Prompt mô tả ảnh"
          placeholder="Quán cà phê cá Koi phong cách hiện đại, ánh sáng ấm..."
          required
          radius="md"
          {...form.getInputProps("prompt")}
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
            label="Phong cách"
            data={["Realistic", "Anime", "3D Render", "Cinematic"]}
            {...form.getInputProps("style")}
          />

          <Select
            label="Tỷ lệ"
            data={["1:1", "4:5", "16:9", "9:16"]}
            {...form.getInputProps("aspectRatio")}
          />
        </Group>

        <Group grow>
          <NumberInput
            label="Số lượng"
            min={1}
            max={8}
            {...form.getInputProps("quantity")}
          />

          <Switch
            label="Upscale chất lượng cao"
            mt={24}
            {...form.getInputProps("upscale", { type: "checkbox" })}
          />
        </Group>

        <Textarea
          label="Negative prompt"
          placeholder="blurry, watermark, low quality..."
          autosize
          minRows={2}
          maxRows={6}
          radius="md"
          {...form.getInputProps("negativePrompt")}
          styles={{
            input: {
              fontSize: 14,
              lineHeight: 1.5,
              padding: "10px 14px",
              backgroundColor: "#0f111a",
              border: "1px solid #1f2233",

              "&::placeholder": {
                color: "#6b7280",
              },

              "&:focus": {
                borderColor: "#8b5cf6",
              },
            },
          }}
        />

        <Button size="md">🎨 Tạo ảnh</Button>
      </Stack>
    </form>
  );
}
