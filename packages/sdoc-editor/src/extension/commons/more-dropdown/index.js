import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UncontrolledPopover } from 'reactstrap';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import Tooltip from '../../../components/tooltip';

const MoreDropdown = ({
  buttonId = 'sdoc-more-text-operations',
  isRichEditor = true,
  className = 'sdoc-menu-group-item',
  disabled,
  children,
  closeOnArrowKey = false,
}) => {
  const popoverRef = useRef(null);
  const validClassName = classnames(className, 'sdoc-more-text-button', {
    'disabled': disabled,
    'rich-icon-btn': isRichEditor,
    'rich-icon-btn-disabled': isRichEditor && disabled,
    'rich-icon-btn-hover': isRichEditor && !disabled,
    'btn btn-icon btn-secondary btn-active': !isRichEditor,
  });
  const { t } = useTranslation('sdoc-editor');

  const [isShowMenu, setIsShowMenu] = useState(false);

  useEffect(() => {
    if (!closeOnArrowKey || !isShowMenu) return;

    const handleKeyDown = (event) => {
      if (event.isComposing) return;
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      popoverRef.current?.toggle();
      setIsShowMenu(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeOnArrowKey, isShowMenu]);

  const toggle = useCallback((event) => {
    popoverRef.current.toggle();
    setIsShowMenu(!isShowMenu);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isShowMenu]);

  return (
    <>
      <button className={validClassName} type="button" aria-label='more' id={buttonId}>
        <i className="sdocfont sdoc-more"></i>
        {!isShowMenu && (
          <Tooltip target={buttonId}>
            {t('More_operation')}
          </Tooltip>
        )}
      </button>
      <UncontrolledPopover
        target={buttonId}
        className="sdoc-dropdown-menu"
        popperClassName="sdoc-popover-box-shadow"
        trigger="legacy"
        placement="bottom-end"
        hideArrow={true}
        toggle={toggle}
        fade={false}
        ref={popoverRef}
      >
        <div className="sdoc-menu-group">
          {children}
        </div>
      </UncontrolledPopover>
    </>

  );
};

MoreDropdown.propTypes = {
  buttonId: PropTypes.string,
  disabled: PropTypes.bool,
  isRichEditor: PropTypes.bool,
  children: PropTypes.array.isRequired,
  classnames: PropTypes.string,
  closeOnArrowKey: PropTypes.bool,
};

export default MoreDropdown;
