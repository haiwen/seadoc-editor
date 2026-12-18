import { createEditor } from '@seafile/slate';
import withParagraph from '../../../../src/extension/plugins/paragraph/plugin';

const createParagraphEditor = (offset) => {
  const editor = withParagraph(createEditor());
  editor.children = [{
    type: 'paragraph',
    children: [{ text: 'hello', font: 'Arial', font_size: 18 }],
  }];
  const point = { path: [0, 0], offset };
  editor.selection = { anchor: point, focus: point };
  return editor;
};

describe('paragraph insert break', () => {
  it.each([
    ['start', 0, 0],
    ['end', 5, 1],
  ])('uses the default font for a new paragraph at the %s', (position, offset, emptyIndex) => {
    const editor = createParagraphEditor(offset);
    editor.insertBreak();

    expect(editor.children).toHaveLength(2);
    const [emptyText] = editor.children[emptyIndex].children;
    expect(emptyText.text).toBe('');
    expect(emptyText).not.toHaveProperty('font');
    expect(emptyText).not.toHaveProperty('font_size');
    expect(editor.children[1 - emptyIndex].children[0]).toMatchObject({ text: 'hello', font: 'Arial', font_size: 18 });
  });

  it('preserves the font of text moved by a split in the middle', () => {
    const editor = createParagraphEditor(2);
    editor.insertBreak();

    expect(editor.children[1].children[0]).toMatchObject({ text: 'llo', font: 'Arial', font_size: 18 });
  });
});
