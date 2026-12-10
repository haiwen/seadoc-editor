import React from 'react';

function renderTableRow(props) {
  const { attributes, element, children } = props;
  return (
    <React.Fragment>
      <div hidden data-id={element.id} {...attributes}></div>
      {children}
    </React.Fragment>
  );
}

export default renderTableRow;
