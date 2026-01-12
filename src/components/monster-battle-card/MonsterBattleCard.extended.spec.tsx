import React from 'react';
import '@testing-library/jest-dom';

import monstersData from '../../../data/monsters.json';
import { render, screen } from '@testing-library/react';
import { MonsterBattleCard } from './MonsterBattleCard.extended';

describe('MonsterBattleCardExtended', () => {
  it('renders the monster card correctly with a monster', () => {
    render(
      <MonsterBattleCard
        monster={monstersData.monsters[0]}
        title={monstersData.monsters[0].name}
      />,
    );

    const titleElement = screen.getByText(monstersData.monsters[0].name);
    expect(titleElement).toBeInTheDocument();
  });
});
