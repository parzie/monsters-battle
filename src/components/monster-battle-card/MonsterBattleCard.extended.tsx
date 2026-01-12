import React from 'react';

import { Monster } from '../../models/interfaces/monster.interface';
import {
  BattleMonsterCard,
  BattleMonsterTitle,
  Image,
  Label,
  ProgressBar,
  Separator,
} from './MonsterBattleCard.extended.styled';

type MonsterCardProps = {
  monster?: Monster | null;
  title?: string;
};

const MonsterBattleCard: React.FC<MonsterCardProps> = ({ monster, title }) => {
  return (
    <BattleMonsterCard centralized={!monster}>
      {monster && <Image src={monster.imageUrl} alt={monster.name} />}
      <BattleMonsterTitle>{monster?.name || title}</BattleMonsterTitle>
      <Separator />
      {monster && (
        <>
          <Label>HP</Label>
          <ProgressBar value={monster.hp} variant="determinate" />
          <Label>Attack</Label>
          <ProgressBar value={monster.attack} variant="determinate" />
          <Label>Defense</Label>
          <ProgressBar value={monster.defense} variant="determinate" />
          <Label>Speed</Label>
          <ProgressBar value={monster.speed} variant="determinate" />
        </>
      )}
    </BattleMonsterCard>
  );
};

export { MonsterBattleCard };
