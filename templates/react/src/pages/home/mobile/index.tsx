import { useTheme } from '@emotion/react';
import { VStack, Text, Input } from '@/components/cores';

const Mobile = () => {
  const t = useTheme();

  return (
    <VStack w="100%" h="100%" bg={t.colors.bgWeak}>
      <Text {...t.fonts.mm} color={t.colors.ctStrong}>
        Mobile
      </Text>
      <Input hint="Input" {...t.fonts.ml} />
    </VStack>
  );
};

export default Mobile;
