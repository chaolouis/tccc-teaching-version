import {
  Text as NativeText,
  Platform,
  StyleSheet,
  type TextProps,
} from "react-native";

type AppTextProps = TextProps & { className?: string };

const KAI_FONT =
  Platform.OS === "web"
    ? '"DFKai-SB", "BiauKai", "標楷體", "KaiTi", "Noto Serif TC", serif'
    : "serif";

const TAILWIND_FONT_SIZES: Record<string, number> = {
  "text-xs": 12,
  "text-sm": 14,
  "text-base": 16,
  "text-lg": 18,
  "text-xl": 20,
  "text-2xl": 24,
  "text-3xl": 30,
  "text-4xl": 36,
  "text-5xl": 48,
  "text-6xl": 60,
};

export function AppText({ style, className, ...props }: AppTextProps) {
  const flattened = StyleSheet.flatten(style);
  const classSize = className
    ?.split(/\s+/)
    .map((classNamePart) => TAILWIND_FONT_SIZES[classNamePart])
    .find((size) => size !== undefined);
  const baseFontSize =
    typeof flattened?.fontSize === "number"
      ? flattened.fontSize
      : (classSize ?? 14);
  const adjustedStyle = {
    fontFamily: KAI_FONT,
    fontSize: baseFontSize + 1,
    ...(typeof flattened?.lineHeight === "number"
      ? { lineHeight: flattened.lineHeight + 1 }
      : {}),
  };

  return (
    <NativeText
      {...props}
      className={className}
      style={[style, adjustedStyle]}
    />
  );
}
