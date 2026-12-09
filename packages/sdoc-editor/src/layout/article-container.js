import React, { useCallback, useEffect, useRef, useState } from 'react';
import { DOCUMENT_PLUGIN_EDITOR, INTERNAL_EVENT, WIKI_EDITOR, FULL_WIDTH_MODE } from '../constants';
import { HeaderCollapseContext } from '../hooks/use-header-collapse-context';
import { useScrollContext } from '../hooks/use-scroll-context';
import { getStyleByDefaultMode } from '../utils/default-mode';
import EventBus from '../utils/event-bus';
import { getStyleByFullWidthMode } from '../utils/full-width-mode';
import LocalStorage from '../utils/local-storage-utils';

export default function ArticleContainer({ editor, children }) {
  const scrollRef = useScrollContext();
  const articleRef = useRef(null);
  const [containerStyle, setContainerStyle] = useState({});
  const [headerCollapseVersion, setHeaderCollapseVersion] = useState(0);

  useEffect(() => {
    if (!editor) return;
    const prevHandler = editor.onHeaderCollapseStateChange;
    editor.onHeaderCollapseStateChange = () => {
      setHeaderCollapseVersion(version => version + 1);
      prevHandler?.();
    };

    return () => {
      editor.onHeaderCollapseStateChange = prevHandler;
    };
  }, [editor]);

  useEffect(() => {
    const article = articleRef.current.children[0];
    const updateWidth = () => {
      editor.width = article.clientWidth;
    };
    updateWidth();
    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(article);
    return () => {
      resizeObserver.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleWindowResize = useCallback(({
    scrollIntoArticle = false,
    isFullWidth = LocalStorage.getItem(FULL_WIDTH_MODE),
  } = {}) => {
    // Full width mode
    if (isFullWidth && editor.editorType !== WIKI_EDITOR) {
      const containerStyle = getStyleByFullWidthMode(scrollRef, editor);
      setContainerStyle(containerStyle);
      return;
    }

    // Default mode
    const containerStyle = getStyleByDefaultMode(scrollRef, editor);
    setContainerStyle(containerStyle);

    if (scrollIntoArticle) {
      articleRef.current.scrollIntoView({ inline: 'start', block: 'nearest' });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor.editorType, scrollRef]);

  useEffect(() => {
    if (editor.editorType === DOCUMENT_PLUGIN_EDITOR) return;
    const eventBus = EventBus.getInstance();
    const unsubscribeOutline = eventBus.subscribe(INTERNAL_EVENT.OUTLINE_STATE_CHANGED, handleWindowResize);
    const unsubscribeResizeArticle = eventBus.subscribe(INTERNAL_EVENT.RESIZE_ARTICLE, handleWindowResize);
    return () => {
      unsubscribeOutline();
      unsubscribeResizeArticle();
    };
  }, [editor.editorType, handleWindowResize]);

  useEffect(() => {
    if (editor.editorType === DOCUMENT_PLUGIN_EDITOR) return;
    handleWindowResize();
    window.addEventListener('resize', handleWindowResize);
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const articleStyle = editor.getArticleStyle && editor.getArticleStyle();
  const articleContainerStyle = editor.editorType !== WIKI_EDITOR && editor.getArticleStyle ? { width: articleStyle.width } : containerStyle;

  return (
    <HeaderCollapseContext.Provider value={headerCollapseVersion}>
      <div className='sdoc-article-container' style={articleContainerStyle}>
        {React.Children.count(children) === 1 && (
          <div className='article sdoc-editor__article' style={articleStyle} id="sdoc-editor-print-wrapper" ref={articleRef}>{children}</div>
        )}
        {React.Children.count(children) > 1 && (
          <>
            <div className='article sdoc-editor__article' style={articleStyle} id="sdoc-editor-print-wrapper" ref={articleRef}>{children[0]}</div>
            {[...children.slice(1)]}
          </>
        )}
      </div>
    </HeaderCollapseContext.Provider>
  );
}
