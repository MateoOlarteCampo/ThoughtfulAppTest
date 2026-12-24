import { useId, useState } from 'react';
import type { TextInputProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import { StyledError, StyledField, StyledInput, StyledLabel } from './styles';

interface IField extends TextInputProps {
  label: string;
  error?: string;
}

const Field = ({ label, error, ...props }: IField) => {
  const { colors } = useTheme();
  const id = useId();
  const [focused, setFocused] = useState(false);

  return (
    <StyledField>
      <StyledLabel nativeID={id}>{label}</StyledLabel>
      <StyledInput
        aria-label={error ? `${label}. ${error}` : label}
        aria-invalid={Boolean(error)}
        // Enter guarda sin sacar el foco del campo, por si hay que corregirlo.
        submitBehavior="submit"
        blurOnSubmit={false}
        placeholderTextColor={colors.muted}
        $focused={focused}
        $invalid={Boolean(error)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        {...props}
      />
      {error && <StyledError role="alert">{error}</StyledError>}
    </StyledField>
  );
};

export default Field;
