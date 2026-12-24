import styled from 'styled-components/native';

const StyledList = styled.View`
  gap: 8px;
`;

const StyledRow = styled.View<{ $height: number }>`
  height: ${({ $height }) => $height}px;
  border-radius: 16px;
  background-color: ${({ theme }) => theme.colors.tint};
`;

interface ISkeleton {
  label: string;
  rows?: number;
  height?: number;
}

const Skeleton = ({ label, rows = 5, height = 92 }: ISkeleton) => (
  <StyledList role="status" aria-label={label} aria-busy>
    {Array.from({ length: rows }, (_, index) => (
      <StyledRow key={index} $height={height} />
    ))}
  </StyledList>
);

export default Skeleton;
