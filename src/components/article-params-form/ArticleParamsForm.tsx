import { clsx } from 'clsx';
import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
  backgroundColors,
  contentWidthArr,
  type OptionType,
  type ArticleStateType,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  /* Обработка кликов */
  const [isOpen, setIsOpen] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null); // для того чтобы исключить стрелку из клика вне формы
  const handleArrowClick = (): void => {
    setIsOpen((previousIsOpen) => !previousIsOpen);
  };
  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent): void => {
      const aside = asideRef.current;
      const target = event.target;

      if (!aside || !(target instanceof Node)) return;

      const clickedInsideAside = aside.contains(target);
      const clickedOnArrow = arrowRef.current?.contains(target);

      if (!clickedInsideAside && !clickedOnArrow) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick, { capture: true });

    return (): void => {
      document.removeEventListener('click', handleOutsideClick, { capture: true });
    };
  }, [isOpen]);

  /* Элементы формы */
  const [selectedFont, setSelectedFont] = useState<OptionType>(
    defaultArticleState.fontFamilyOption
  );
  const [selectedFontSize, setSelectedFontSize] = useState<OptionType>(
    defaultArticleState.fontSizeOption
  );
  const [selectedFontColor, setSelectedFontColor] = useState<OptionType>(
    defaultArticleState.fontColor
  );
  const [selectedBackgroundColor, setSelectedBackgroundColor] = useState<OptionType>(
    defaultArticleState.backgroundColor
  );
  const [selectedContentWidth, setSelectedContentWidth] = useState<OptionType>(
    defaultArticleState.contentWidth
  );
  /* Собираем все настройки в обработчике отправки */
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    onApply({
      fontFamilyOption: selectedFont,
      fontSizeOption: selectedFontSize,
      fontColor: selectedFontColor,
      backgroundColor: selectedBackgroundColor,
      contentWidth: selectedContentWidth,
    });
  };
  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSelectedFont(defaultArticleState.fontFamilyOption);
    setSelectedFontSize(defaultArticleState.fontSizeOption);
    setSelectedFontColor(defaultArticleState.fontColor);
    setSelectedBackgroundColor(defaultArticleState.backgroundColor);
    setSelectedContentWidth(defaultArticleState.contentWidth);
    onApply(defaultArticleState);
  };
  return (
    <>
      <div ref={arrowRef}>
        <ArrowButton isOpen={isOpen} onClick={handleArrowClick} />
      </div>
      <aside
        ref={asideRef}
        className={clsx(styles.container, isOpen && styles.container_open)}
      >
        <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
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
            onChange={setSelectedBackgroundColor}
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
