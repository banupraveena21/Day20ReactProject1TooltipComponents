import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import Tooltip from './components/ToolTip'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="space-y-6 text-center">
        <h1 className="text-2xl font-bold">React Tooltip Example</h1>

        <Tooltip text="This is a tooltip on top">
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Hover Me (Top)
          </button>
        </Tooltip>

        <Tooltip text="Tooltip on right" position="right">
          <span className="text-blue-700 underline cursor-pointer">
            Hover over this text (Right)
          </span>
        </Tooltip>

        <Tooltip text="Tooltip on bottom" position="bottom">
          <div className="bg-yellow-300 p-2 inline-block rounded">
            Hover box (Bottom)
          </div>
        </Tooltip>

        <Tooltip text="Tooltip on left" position="left">
          <i className="text-gray-700 italic cursor-help">Hover icon (Left)</i>
        </Tooltip>
      </div>
    </div>
  );
}

export default App;
