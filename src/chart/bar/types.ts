/*
* Licensed to the Apache Software Foundation (ASF) under one
* or more contributor license agreements.  See the NOTICE file
* distributed with this work for additional information
* regarding copyright ownership.  The ASF licenses this file
* to you under the Apache License, Version 2.0 (the
* "License"); you may not use this file except in compliance
* with the License.  You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing,
* software distributed under the License is distributed on an
* "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
* KIND, either express or implied.  See the License for the
* specific language governing permissions and limitations
* under the License.
*/

import type { Rect } from '../../util/graphic';

export type BuiltinSymbolType =
    | 'circle'
    | 'rect'
    | 'roundRect'
    | 'square'
    | 'diamond'
    | 'pin'
    | 'arrow'
    | 'triangle'
    | 'line'
    | 'none';

export type EmptyPrefixSymbolType =
    | 'emptyCircle'
    | 'emptyRect'
    | 'emptyRoundRect'
    | 'emptySquare'
    | 'emptyDiamond'
    | 'emptyPin'
    | 'emptyArrow'
    | 'emptyTriangle'
    | 'emptyLine';

type PathPrefix = `path://${string}`;
type ImagePrefix = `image://${string}`;

export type SymbolType = BuiltinSymbolType | EmptyPrefixSymbolType | PathPrefix | ImagePrefix;

export type CSSCursorType =
    | 'auto'
    | 'default'
    | 'none'
    | 'context-menu'
    | 'help'
    | 'pointer'
    | 'progress'
    | 'wait'
    | 'cell'
    | 'crosshair'
    | 'text'
    | 'vertical-text'
    | 'alias'
    | 'copy'
    | 'move'
    | 'no-drop'
    | 'not-allowed'
    | 'grab'
    | 'grabbing'
    | 'e-resize'
    | 'n-resize'
    | 'ne-resize'
    | 'nw-resize'
    | 's-resize'
    | 'se-resize'
    | 'sw-resize'
    | 'w-resize'
    | 'ew-resize'
    | 'ns-resize'
    | 'nesw-resize'
    | 'nwse-resize'
    | 'col-resize'
    | 'row-resize'
    | 'all-scroll'
    | 'zoom-in'
    | 'zoom-out';

type CustomCursorURL = `url(${string})`;
type CustomCursorWithFallback = `${CustomCursorURL} ${number} ${number}, ${CSSCursorType}`;

export type CursorType = CSSCursorType | CustomCursorURL | CustomCursorWithFallback;

export type CoordinateSystemType = 'cartesian2d' | 'polar';

export interface BarRectWithDataIndex extends Rect {
    __dataIndex: number
}
