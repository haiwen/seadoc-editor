import { Editor, Path, Point, Range, Text, Transforms } from '@seafile/slate';
import isHotkey from 'is-hotkey';
import { BLOCKQUOTE, LIST_ITEM, PARAGRAPH, TEXT_STYLE_MAP } from '../../constants';
import { getSelectedNodeByType, generateDefaultText, isCursorAtBlockStart, generateDefaultParagraph } from '../../core';
import { isSingleListItem } from '../list/helpers';

const withParagraph = (editor) => {
  const { handleTab, insertText, deleteBackward, onHotKeyDown, insertFragment, insertBreak } = editor;
  const newEditor = editor;

  newEditor.handleTab = (event) => {
    const { selection } = newEditor;
    if (!selection) {
      handleTab && handleTab(event);
      return;
    }
    if (!Range.isCollapsed(selection)) {
      handleTab && handleTab(event);
      return;
    }

    const excludedParent = Editor.above(newEditor, {
      at: selection,
      match: n => [LIST_ITEM, BLOCKQUOTE].includes(n.type),
      mode: 'lowest'
    });

    if (excludedParent) {
      return handleTab && handleTab(event);
    }

    const [selectedParagraphEntry] = Editor.nodes(newEditor, {
      at: selection,
      match: n => n.type === PARAGRAPH,
      mode: 'lowest'
    });

    if (selectedParagraphEntry) {
      event.preventDefault();
      const [, path] = selectedParagraphEntry;
      const point = Editor.point(newEditor, selection);
      const isStart = Editor.isStart(newEditor, point, path);

      if (isStart) {
        let indent;
        if (isHotkey('shift+tab', event)) {
          indent = false;
        }
        if (isHotkey('tab', event)) {
          indent = true;
        }
        Transforms.setNodes(newEditor, { indent: indent }, { at: path });
      } else {
        if (isHotkey('tab', event)) insertText('  ');
      }
      return;
    }
    return handleTab && handleTab(event);
  };

  newEditor.deleteBackward = (unit) => {
    const { selection } = newEditor;
    if (!selection) return;

    const [selectedParagraphEntry] = Editor.nodes(newEditor, {
      at: selection,
      match: n => n.type === PARAGRAPH,
      mode: 'lowest'
    });
    const [selectedNode = {}, path = []] = selectedParagraphEntry || [];
    const { indent } = selectedNode;
    if (Range.isCollapsed(selection) && indent && path.length) {
      const point = Editor.point(newEditor, selection);
      const isStart = Editor.isStart(newEditor, point, path);
      if (isStart) {
        Transforms.setNodes(newEditor, { indent: false }, { at: path });
        return;
      }
    }

    return deleteBackward(unit);
  };

  newEditor.onHotKeyDown = (event) => {
    const selectedParagraph = getSelectedNodeByType(editor, PARAGRAPH);

    if (selectedParagraph) {
      const { selection } = newEditor;
      if (Range.isCollapsed(selection)) {

        if (isHotkey('ArrowRight', event)) {
          const lastLeaf = selectedParagraph.children.slice(-1)[0];
          // When the last character of a paragraph is code text, right-click to move the cursor and insert a new text node
          // Avoid being unable to enter new text when the code text is at the end of the paragraph
          if (lastLeaf?.code) {
            const { focus } = selection;
            const [, lastPoint] = Editor.edges(newEditor, [focus.path[0]]);
            if (Point.equals(focus, lastPoint)) {
              event.preventDefault();
              Editor.insertFragment(newEditor, [generateDefaultText(' ')]);
              return;
            }
          }
        }

        if (isHotkey('Enter', event)) {
          const lastLeaf = selectedParagraph.children.slice(-1)[0];
          // The last text node style in a paragraph is code. When pressing Enter, insert an empty node first and then split the node.
          // Avoid empty inline nodes at the beginning of new lines
          if (lastLeaf?.code) {
            const { focus } = selection;
            const [, leafPath] = Editor.leaf(newEditor, selection);
            const [, lastPoint] = Editor.edges(newEditor, leafPath);
            if (Point.equals(focus, lastPoint)) {
              event.preventDefault();
              Editor.insertFragment(newEditor, [generateDefaultText(' ')]);
              Transforms.splitNodes(newEditor, { always: true });
              return;
            }
          }

          // when print enter clear text style
          if (lastLeaf?.bold || lastLeaf?.italic) {
            lastLeaf?.bold && Editor.removeMark(editor, 'bold');
            lastLeaf?.italic && Editor.removeMark(editor, 'italic');
            return;
          }
        }
      }
    }

    return onHotKeyDown && onHotKeyDown(event);
  };

  newEditor.insertBreak = () => {
    const { selection } = newEditor;
    if (!selection) return insertBreak();

    const paragraphEntry = Editor.above(newEditor, {
      at: Range.start(selection),
      match: node => node.type === PARAGRAPH,
    });
    if (!paragraphEntry) return insertBreak();

    const [, paragraphPath] = paragraphEntry;
    if (isCursorAtBlockStart(newEditor) && Editor.parent(newEditor, paragraphPath)[0].type !== LIST_ITEM) {
      Transforms.insertNodes(newEditor, generateDefaultParagraph(), { at: paragraphPath });
      return;
    }

    if (!Range.isCollapsed(selection) || paragraphPath.length !== 1) return insertBreak();

    const atEnd = Editor.isEnd(newEditor, selection.anchor, paragraphPath);
    const atStart = Editor.isStart(newEditor, selection.anchor, paragraphPath);
    insertBreak();
    if (atStart || atEnd) {
      Transforms.unsetNodes(newEditor, [TEXT_STYLE_MAP.FONT, TEXT_STYLE_MAP.FONT_SIZE], {
        at: atEnd ? Path.next(paragraphPath) : paragraphPath,
        match: node => Text.isText(node) && node.text === '',
      });
    }
  };

  newEditor.insertFragment = (data) => {
    const paragraphBlock = getSelectedNodeByType(editor, PARAGRAPH);
    const onlyOneListItem = data.length === 1 && isSingleListItem(data[0]);
    if (paragraphBlock && onlyOneListItem) {
      const listItem = data[0].children[0];
      const paragraphNodes = listItem.children;
      editor.insertFragment(paragraphNodes);
      return;
    }
    insertFragment(data);
  };

  return newEditor;
};

export default withParagraph;
