import { clsx } from 'clsx';
import { useState } from 'react';
import {
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
  backgroundColors,
  contentWidthArr,
  type OptionType,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import styles from './ArticleParamsForm.module.scss';

export const ArticleParamsForm = (): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  const handleArrowClick = (): void => {
    setIsOpen((previousIsOpen) => !previousIsOpen);
  };
  const [selectedFont, setSelectedFont] = useState<OptionType>(
    defaultArticleState.fontFamilyOption
  );
  const [selectedFontSize, setSelectedFontSize] = useState<OptionType>(
    defaultArticleState.fontSizeOption
  );
  const [selectedFontColor, setSelectedFontColor] = useState<OptionType>(
    defaultArticleState.fontColor
  );
  const [selectedBackgroundColor, setBackgroundColor] = useState<OptionType>(
    defaultArticleState.backgroundColor
  );
  const [selectedContentWidth, setSelectedContentWidth] = useState<OptionType>(
    defaultArticleState.contentWidth
  );

  return (
    <>
      <ArrowButton isOpen={isOpen} onClick={handleArrowClick} />
      <aside className={clsx(styles.container, isOpen && styles.container_open)}>
        <form className={styles.form}>
          <Text as="h2" weight={800} size={31} uppercase>
            Задайте параметры
          </Text>
          <Select
            selected={selectedFont}
            onChange={setSelectedFont}
            options={fontFamilyOptions}
            title="Шрифт"
          />
          <RadioGroup
            selected={selectedFontSize}
            name="fontSize"
            onChange={setSelectedFontSize}
            options={fontSizeOptions}
            title="Размер шрифта"
          />
          <Select
            selected={selectedFontColor}
            onChange={setSelectedFontColor}
            options={fontColors}
            title="Цвет шрифта"
          />
          <Separator />
          <Select
            selected={selectedBackgroundColor}
            onChange={setBackgroundColor}
            options={backgroundColors}
            title="Цвет фона"
          />
          <Select
            selected={selectedContentWidth}
            onChange={setSelectedContentWidth}
            options={contentWidthArr}
            title="Ширина контента"
          />
          <div className={styles.bottomContainer}>
            <Button title="Сбросить" htmlType="reset" type="clear" />
            <Button title="Применить" htmlType="submit" type="apply" />
          </div>
        </form>
      </aside>
    </>
  );
};
