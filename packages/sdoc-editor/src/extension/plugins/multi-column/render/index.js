import React, { useRef, useState, useEffect } from 'react';
import { useReadOnly, useSlateStatic } from '@seafile/slate-react';
import classNames from 'classnames';
import PropTypes from 'prop-types';
import { isMobile } from '../../../../utils/common-utils';
import { LAST_COLUMN_MARGIN_RIGHT_WIDTH } from '../constants';
import { getCurrentPageWidth, updateColumnWidth } from '../helper';
import ResizeHandlers from '../resize-handlers';
import MultiColumnRoot from './multi-column-root';

import './index.css';

export const MultiColumnContext = React.createContext(null);

const MultiColumn = ({ className, attributes, children, element }) => {
  const editor = useSlateStatic();
  const multiColumn = useRef(null);
  const elementRef = useRef(element);
  elementRef.current = element;
  const [style, setStyle] = useState(element.style ? { ...element.style } : {});
  const multiColumnContainerClassName = classNames('sdoc-multicolumn-container', className);
  const [pageWidth, setPageWidth] = useState(isMobile ? 0 : getCurrentPageWidth(editor));
  const readOnly = useReadOnly();

  const handleResizeColumn = (newColumn) => {
    updateColumnWidth(editor, element, newColumn);
  };

  useEffect(() => {
    if (isMobile) return;
    setPageWidth(getCurrentPageWidth(editor));
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  , []);

  useEffect(() => {
    if (isMobile) return;
    const sdocEditorPage = document.getElementById('sdoc-editor');
    if (!sdocEditorPage) return;

    const resizeObserver = new ResizeObserver(entries => {
      const currentElement = elementRef.current;
      const newPageWidth = entries[0]?.contentRect.width;
      // Check if sdocPageWidth changes
      if (pageWidth && newPageWidth !== pageWidth) {
        const scaleFactor = (newPageWidth + LAST_COLUMN_MARGIN_RIGHT_WIDTH) / (pageWidth + LAST_COLUMN_MARGIN_RIGHT_WIDTH);
        const updatedColumns = currentElement.column.map(item => ({
          ...item,
          width: item.width * scaleFactor,
        }));

        const columnWidthList = updatedColumns.map(item => `${item.width}px`);
        const newStyle = { ...currentElement.style, gridTemplateColumns: columnWidthList.join(' ') };
        setStyle(newStyle);
        setPageWidth(newPageWidth);
        updateColumnWidth(editor, currentElement, updatedColumns);
      } else {
        const columnWidthList = currentElement.column.map(item => `${item.width}px`);
        const newStyle = { ...currentElement.style, gridTemplateColumns: columnWidthList.join(' ') };
        setStyle(newStyle);
      }
    });

    resizeObserver.observe(sdocEditorPage);
    return () => {
      resizeObserver.disconnect();
    };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageWidth, element.style, element.column]);

  return (
    <MultiColumnContext.Provider value={element.column}>
      <MultiColumnRoot attributes={attributes}>
        <div className={multiColumnContainerClassName} style={isMobile ? undefined : style} ref={multiColumn} data-id={element.id}>
          {children}
          {!isMobile && !readOnly && <ResizeHandlers
            element={element}
            handleResizeColumn={handleResizeColumn}
          />}
        </div>
      </MultiColumnRoot>
    </MultiColumnContext.Provider>
  );
};

MultiColumn.propTypes = {
  className: PropTypes.string,
  attributes: PropTypes.object,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.array]),
  element: PropTypes.object,
};

function renderMultiColumn(props) {
  return <MultiColumn {...props} />;
}

export default renderMultiColumn;
