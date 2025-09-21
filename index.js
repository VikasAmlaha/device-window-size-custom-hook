import React from 'react';
import ReactDom from 'react-dom'
import useWindowSize from './useWindowSize';

function WindowSizeComponent() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h1>Window Size of this device:</h1>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
    </div>
  );
}

ReactDom.render(
  <WindowSizeComponent />, 
  document.getElementById('root')
);
