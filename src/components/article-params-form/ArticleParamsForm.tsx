import { clsx } from 'clsx';
import { useState, useRef, type FormEvent } from 'react';
import {
  defaultArticleState,
  fontColors,
  fontFamilyOptions,
  fontSizeOptions,
  backgroundColors,
  contentWidthArr,
  type ArticleStateType,
} from 'src/constants/articleProps';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';

import { useSidebarOutsideClickClose } from './hooks/useSidebarOutsideClickClose';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
  onApply: (settings: ArticleStateType) => void;
};

export const ArticleParamsForm = ({
  onApply,
}: ArticleParamsFormProps): React.JSX.Element => {
  /* Обработка кликов */
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  const [formSettings, setFormSettings] =
    useState<ArticleStateType>(defaultArticleState);

  useSidebarOutsideClickClose({
    isSidebarOpen,
    rootRef,
    setIsSidebarOpen,
  });
  const handleArrowClick = (): void => {
    setIsSidebarOpen((previousIsSidebarOpen) => !previousIsSidebarOpen);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onApply(formSettings);
  };
  const handleReset = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setFormSettings(defaultArticleState);
    onApply(defaultArticleState);
  };
  return (
    <>
      <div ref={rootRef}>
        <ArrowButton isOpen={isSidebarOpen} onClick={handleArrowClick} />
        <aside
          className={clsx(styles.container, isSidebarOpen && styles.container_open)}
        >
          <form className={styles.form} onSubmit={handleSubmit} onReset={handleReset}>
            <Text as="h2" weight={800} size={31} uppercase>
              Задайте параметры
            </Text>
            <Select
              selected={formSettings.fontFamilyOption}
              onChange={(option) =>
                setFormSettings((previousSettings) => ({
                  ...previousSettings,
                  fontFamilyOption: option,
                }))
              }
              options={fontFamilyOptions}
              title="Шрифт"
            />
            <RadioGroup
              selected={formSettings.fontSizeOption}
              name="fontSize"
              onChange={(option) =>
                setFormSettings((previousSettings) => ({
                  ...previousSettings,
                  fontSizeOption: option,
                }))
              }
              options={fontSizeOptions}
              title="Размер шрифта"
            />
            <Select
              selected={formSettings.fontColor}
              onChange={(option) =>
                setFormSettings((previousSettings) => ({
                  ...previousSettings,
                  fontColor: option,
                }))
              }
              options={fontColors}
              title="Цвет шрифта"
            />
            <Separator />
            <Select
              selected={formSettings.backgroundColor}
              onChange={(option) =>
                setFormSettings((previousSettings) => ({
                  ...previousSettings,
                  backgroundColor: option,
                }))
              }
              options={backgroundColors}
              title="Цвет фона"
            />
            <Select
              selected={formSettings.contentWidth}
              onChange={(option) =>
                setFormSettings((previousSettings) => ({
                  ...previousSettings,
                  contentWidth: option,
                }))
              }
              options={contentWidthArr}
              title="Ширина контента"
            />
            <div className={styles.bottomContainer}>
              <Button title="Сбросить" htmlType="reset" type="clear" />
              <Button title="Применить" htmlType="submit" type="apply" />
            </div>
          </form>
        </aside>
      </div>
    </>
  );
};
