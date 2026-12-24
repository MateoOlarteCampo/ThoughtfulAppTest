import { useState } from 'react';
import type { TextBlock } from '../../lib/labelText';
import Button from '../Button/Button';
import { Body } from '../Typography/Typography';
import { StyledBlocks, StyledBullet, StyledBulletText } from './styles';

const PREVIEW = 6;

/** La ficha está en inglés: así el lector de pantalla la pronuncia bien (web e iOS). */
const ENGLISH: object = { lang: 'en', accessibilityLanguage: 'en' };

/** Texto de la ficha. Las secciones muy largas empiezan recortadas. */
const LabelBlocks = ({ blocks }: { blocks: TextBlock[] }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = blocks.length > PREVIEW + 2;
  const visible = isLong && !expanded ? blocks.slice(0, PREVIEW) : blocks;

  return (
    <StyledBlocks>
      {visible.map((block, index) =>
        block.type === 'bullet' ? (
          <StyledBullet key={index}>
            <Body aria-hidden>•</Body>
            <StyledBulletText {...ENGLISH}>{block.text}</StyledBulletText>
          </StyledBullet>
        ) : (
          <Body key={index} {...ENGLISH}>
            {block.text}
          </Body>
        ),
      )}
      {isLong && (
        <Button
          variant="quiet"
          label={expanded ? 'Mostrar menos' : 'Leer la sección completa'}
          onPress={() => setExpanded(!expanded)}
        />
      )}
    </StyledBlocks>
  );
};

export default LabelBlocks;
