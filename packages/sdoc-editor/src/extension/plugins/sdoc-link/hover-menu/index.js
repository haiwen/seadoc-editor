import React, { useCallback, useState, useEffect } from 'react';
import { withTranslation } from 'react-i18next';
import { Transforms } from '@seafile/slate';
import { ReactEditor, useReadOnly } from '@seafile/slate-react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import toaster from '../../../../components/toast';
import Tooltip from '../../../../components/tooltip';
import { INTERNAL_EVENT, WIKI_EDITOR } from '../../../../constants';
import { usePlugins } from '../../../../hooks/use-plugins';
import EventBus from '../../../../utils/event-bus';
import { ElementPopover } from '../../../commons';
import { WIKI_LINK } from '../../../constants/element-type';
import { SDOC_LINK_TYPE_CONFIG, SDOC_LINK_TYPE, SDOC_LINK_TYPES } from '../constants';
import { isInTable, onCopySdocLinkNode } from '../helpers';

import './index.css';

const propTypes = {
  editor: PropTypes.object.isRequired,
  menuPosition: PropTypes.object.isRequired,
  url: PropTypes.string.isRequired,
  element: PropTypes.object.isRequired,
  onUnwrapFileLinkNode: PropTypes.func
};

const SdocLinkHoverMenu = ({ editor, menuPosition, element, onUnwrapFileLinkNode, onHideInsertHoverMenu, t, url }) => {
  const { updateDisplayPlugin } = usePlugins();
  const readOnly = useReadOnly();
  const [isShowDisplayStylePopover, setIsShowDisplayStylePopover] = useState(false);
  const [isShowTooltip, setIsShowTooltip] = useState(false);

  useEffect(() => {
    setIsShowTooltip(true);
  }, []);

  const onCopy = useCallback((e) => {
    e.stopPropagation();
    onCopySdocLinkNode(editor, element);
    toaster.success(t('Copied'), { hasCloseButton: false, duration: 2 });
    onHideInsertHoverMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onShowProver = useCallback((e) => {
    e.stopPropagation();
    setIsShowDisplayStylePopover(!isShowDisplayStylePopover);
  }, [isShowDisplayStylePopover]);

  const onSelect = useCallback((event, value) => {
    event.stopPropagation();
    const path = ReactEditor.findPath(editor, element);
    if (path) {
      Transforms.setNodes(editor, { display_type: value }, { at: path });
    }
    onHideInsertHoverMenu();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor, element]);

  const handleOpenLinkPreview = useCallback((pluginName) => {
    console.log('dfasdfa');
    updateDisplayPlugin(pluginName, true);
    const { doc_uuid, title, type } = element;
    let data = { doc_uuid, title, type };
    if (editor.editorType === WIKI_EDITOR) {
      data = element;
    }

    const eventBus = EventBus.getInstance();
    eventBus.dispatch(INTERNAL_EVENT.TRANSFER_PREVIEW_FILE_ID, data);
    setTimeout(() => {
      onHideInsertHoverMenu();
    }, 0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateDisplayPlugin]);

  const handleClickOpenLink = useCallback((e) => {
    e.stopPropagation();
    if (element.type === WIKI_LINK && element.page_id) {
      e.preventDefault();
      const eventBus = EventBus.getInstance();
      eventBus.dispatch('open_wiki_page_id_link', { page_id: element.page_id });
    }
  }, [element]);

  const selectedType = element.display_type || SDOC_LINK_TYPE.TEXT_LINK;
  const newSdocFileTypes = SDOC_LINK_TYPES.filter(sdocLinkType => isInTable(editor, element) ? sdocLinkType !== SDOC_LINK_TYPE.CARD_LINK : true);

  return (
    <ElementPopover>
      <div className="sdoc-link-hover-menu-container" style={menuPosition}>
        <div className='sdoc-hover-menu-container'>
          <span className='sdoc-op-group-item'>
            <span role="button" className={classnames('sdoc-op-item', { 'ml-0': readOnly })}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="sdoc-link-op-menu-link" onClick={handleClickOpenLink}>{t('Open_link')}</a>
            </span>
          </span>
          {!readOnly && (
            <>
              <span className='sdoc-op-group-item'>
                <span id='sdoc_link_copy' role="button" className='sdoc-op-item' onClick={onCopy}>
                  <i className='sdocfont sdoc-copy'></i>
                </span>
                {isShowTooltip && (
                  <Tooltip target='sdoc_link_copy' placement='top' fade={true}>
                    {t('Copy')}
                  </Tooltip>
                )}
                <span
                  id='display_sdoc_link'
                  role="button"
                  className={`sdoc-op-item ${isShowDisplayStylePopover ? 'sdoc-link-style-icon-active' : '' }`}
                  onClick={onShowProver}
                >
                  <i className={classnames('mr-1', SDOC_LINK_TYPE_CONFIG[selectedType].icon)}></i>
                  <i className='sdocfont sdoc-arrow-down'></i>
                  {isShowDisplayStylePopover && (
                    <div className="sdoc-file-display-style-popover sdoc-dropdown-menu">
                      {newSdocFileTypes.map((sdocLinkType) => {
                        return (
                          <div
                            key={sdocLinkType}
                            date-type={sdocLinkType}
                            className="sdoc-dropdown-menu-item"
                            onClick={(event) => onSelect(event, sdocLinkType)}
                          >
                            <div className="sdoc-dropdown-item-content">
                              <i className={classnames('sdoc-dropdown-item-content-icon', SDOC_LINK_TYPE_CONFIG[sdocLinkType].icon)}></i>
                              <span>{t(SDOC_LINK_TYPE_CONFIG[sdocLinkType].text)}</span>
                            </div>
                            {selectedType === sdocLinkType && (<i className="sdocfont sdoc-check-mark sdoc-dropdown-item-right-icon"></i>)}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </span>
                {isShowTooltip && !isShowDisplayStylePopover && (
                  <Tooltip target='display_sdoc_link' placement='top' fade={true}>
                    {t('Select_style')}
                  </Tooltip>
                )}
              </span>
              <span className='sdoc-op-group-item'>
                <span id='delete_sdoc_link' role="button" className={'sdoc-op-item'} onClick={onUnwrapFileLinkNode}>
                  <i className='sdocfont sdoc-unlink'></i>
                </span>
                {isShowTooltip && (
                  <Tooltip target='delete_sdoc_link' placement='top' fade={true}>
                    {t('Remove_link')}
                  </Tooltip>
                )}
                <span id='sdoc_link_preview' role="button" className='sdoc-op-item' onClick={() => handleOpenLinkPreview('sdoc-file-preview')}>
                  <i className='sdocfont sdoc-eye'></i>
                </span>
                {isShowTooltip && (
                  <Tooltip target='sdoc_link_preview' placement='top' fade={true}>
                    {t('Preview')}
                  </Tooltip>
                )}
              </span>
            </>
          )}
        </div>
      </div>
    </ElementPopover>
  );
};

SdocLinkHoverMenu.propTypes = propTypes;

export default withTranslation('sdoc-editor')(SdocLinkHoverMenu);
