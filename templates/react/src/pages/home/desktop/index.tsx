import { useTheme } from '@emotion/react';
import { VStack, Text } from '@/components/cores';

const Desktop = () => {
  const t = useTheme();

  return (
    <VStack w="100%" h="100%" bg={t.colors.bgWeak} gap={0}>
      <Text {...t.fonts.mm} color={t.colors.ctStrong}>
        Desktop
      </Text>
    </VStack>
  );
};

export default Desktop;
