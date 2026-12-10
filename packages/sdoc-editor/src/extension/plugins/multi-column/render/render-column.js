import React, { useContext } from 'react';
import { Editor, Path } from '@seafile/slate';
import { ReactEditor, useSlateStatic } from '@seafile/slate-react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { isMobile } from '../../../../utils/common-utils';
import { MultiColumnContext } from './index';

const Column = ({ attributes, element, children }) => {
  const editor = useSlateStatic();
  const multiColumns = useContext(MultiColumnContext);

  const path = ReactEditor.findPath(editor, element);
  const parentPath = Path.parent(path);
  const [parentNode] = Editor.node(editor, parentPath);
  const columns = multiColumns || parentNode?.column;
  const matchingColumn = columns?.find(column => column.key === element.id);
  const columnWidth = matchingColumn ? matchingColumn.width : (element.width || 0);

  return (
    <div
      {...attributes}
      className={classnames('sdoc-multicolumn-column', attributes.className)}
      data-id={element.id}
      style={isMobile ? undefined : { width: `${columnWidth}px` }}
    >
      <div className='sdoc-column-container'>
        {children}
      </div>
    </div>
  );
};

Column.propTypes = {
  isComposing: PropTypes.bool,
  attributes: PropTypes.object,
  children: PropTypes.oneOfType([PropTypes.node, PropTypes.array]),
};

function renderColumn(props) {
  // When read only

  return (
    <Column {...props} />
  );
}

export default renderColumn;
