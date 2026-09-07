<!--
SPDX-FileCopyrightText: 2026 kotoverse
SPDX-License-Identifier: MIT
-->

# Complete function reference

This generated inventory covers every named function, arrow function, class method, constructor, and named object method in the canonical source. Anonymous callbacks are described at their call sites rather than assigned artificial API names. Public stability is defined by [API.md](API.md); every other entry is implementation detail and may change in any release.

| Callable | Visibility | Responsibility | Location |
| --- | --- | --- | --- |
| `IS_ANDROID_CHROME(()` | Internal | Implements is android chrome behavior. | [source](../src/cleanselection.js#L107) |
| `getVisualViewportMetrics()` | Internal | Implements get visual viewport metrics behavior. | [source](../src/cleanselection.js#L118) |
| `addCssLengths(...values)` | Internal | Implements add css lengths behavior. | [source](../src/cleanselection.js#L139) |
| `getPopupClassTokens(popupClassName = '')` | Internal | Implements get popup class tokens behavior. | [source](../src/cleanselection.js#L288) |
| `applyPopupClassTokens(element, classTokens)` | Internal | Implements apply popup class tokens behavior. | [source](../src/cleanselection.js#L295) |
| `createPopupShell(popupClassName = '')` | Public | Provides create popup shell behavior. | [source](../src/cleanselection.js#L301) |
| `createDefaultPopupDom(popupClassName = '')` | Public | Provides create default popup dom behavior. | [source](../src/cleanselection.js#L319) |
| `ensureRegistryState(registryRef)` | Internal | Implements ensure registry state behavior. | [source](../src/cleanselection.js#L341) |
| `compareElementsInDom(a, b)` | Internal | Implements compare elements in dom behavior. | [source](../src/cleanselection.js#L355) |
| `getSelectionFragmentEdge(selection, edge = 'start')` | Internal | Implements get selection fragment edge behavior. | [source](../src/cleanselection.js#L366) |
| `compareSelectionsInDocument(a, b)` | Internal | Implements compare selections in document behavior. | [source](../src/cleanselection.js#L375) |
| `collectRegistrySelections(registryState, copiedOnly = false)` | Internal | Implements collect registry selections behavior. | [source](../src/cleanselection.js#L395) |
| `normalizeTouchEraseBarConfig(value)` | Internal | Implements normalize touch erase bar config behavior. | [source](../src/cleanselection.js#L413) |
| `normalizeCssLength(value, fallback)` | Internal | Implements normalize css length behavior. | [source](../src/cleanselection.js#L438) |
| `normalizeTouchEraseBarLayout(value)` | Internal | Implements normalize touch erase bar layout behavior. | [source](../src/cleanselection.js#L450) |
| `normalizeInteractiveElementRules(value)` | Internal | Implements normalize interactive element rules behavior. | [source](../src/cleanselection.js#L504) |
| `TouchEraseBarManager.constructor()` | Internal | Initializes a TouchEraseBarManager instance. | [source](../src/cleanselection.js#L546) |
| `TouchEraseBarManager.register(instance)` | Internal | Implements register behavior. | [source](../src/cleanselection.js#L574) |
| `TouchEraseBarManager.ensureHost()` | Internal | Implements ensure host behavior. | [source](../src/cleanselection.js#L580) |
| `TouchEraseBarManager.getEnabledInstances()` | Internal | Implements get enabled instances behavior. | [source](../src/cleanselection.js#L700) |
| `TouchEraseBarManager.supportsUi(config)` | Internal | Implements supports ui behavior. | [source](../src/cleanselection.js#L714) |
| `TouchEraseBarManager.getMediaQuery(queryText)` | Internal | Implements get media query behavior. | [source](../src/cleanselection.js#L719) |
| `TouchEraseBarManager.isInstanceVisible(instance)` | Internal | Implements is instance visible behavior. | [source](../src/cleanselection.js#L729) |
| `TouchEraseBarManager.hasAnyEraseTarget(instances)` | Internal | Implements has any erase target behavior. | [source](../src/cleanselection.js#L738) |
| `TouchEraseBarManager.applyConfig(config)` | Internal | Implements apply config behavior. | [source](../src/cleanselection.js#L742) |
| `TouchEraseBarManager.applyLayout(layout)` | Internal | Implements apply layout behavior. | [source](../src/cleanselection.js#L769) |
| `TouchEraseBarManager.inlineStart(value)` | Internal | Implements inline start behavior. | [source](../src/cleanselection.js#L779) |
| `TouchEraseBarManager.inlineEnd(value)` | Internal | Implements inline end behavior. | [source](../src/cleanselection.js#L780) |
| `TouchEraseBarManager.sync()` | Internal | Implements sync behavior. | [source](../src/cleanselection.js#L834) |
| `TouchEraseBarManager.requiresSelection(instances, barConfig = null)` | Internal | Implements requires selection behavior. | [source](../src/cleanselection.js#L869) |
| `TouchEraseBarManager.setVisible(visible, config, resetModeWhenHidden = true)` | Internal | Implements set visible behavior. | [source](../src/cleanselection.js#L875) |
| `TouchEraseBarManager.setMode(mode)` | Internal | Implements set mode behavior. | [source](../src/cleanselection.js#L899) |
| `TouchEraseBarManager.renderMode()` | Internal | Implements render mode behavior. | [source](../src/cleanselection.js#L911) |
| `TouchEraseBarManager.getState()` | Internal | Implements get state behavior. | [source](../src/cleanselection.js#L935) |
| `TouchEraseBarManager.subscribe(listener)` | Internal | Implements subscribe behavior. | [source](../src/cleanselection.js#L946) |
| `TouchEraseBarManager.publishState()` | Internal | Implements publish state behavior. | [source](../src/cleanselection.js#L954) |
| `TouchEraseBarManager.findTargetInstance(clientX, clientY)` | Internal | Implements find target instance behavior. | [source](../src/cleanselection.js#L969) |
| `TouchEraseBarManager.cancelPendingStarts(pointerId)` | Internal | Implements cancel pending starts behavior. | [source](../src/cleanselection.js#L1003) |
| `TouchEraseBarManager.handlePointerDown(event)` | Internal | Implements handle pointer down behavior. | [source](../src/cleanselection.js#L1015) |
| `TouchEraseBarManager.handlePointerMove(event)` | Internal | Implements handle pointer move behavior. | [source](../src/cleanselection.js#L1039) |
| `TouchEraseBarManager.handlePointerEnd(event)` | Internal | Implements handle pointer end behavior. | [source](../src/cleanselection.js#L1047) |
| `CleanSelection.attach(element, opts = {})` | Public | Provides attach behavior. | [source](../src/cleanselection.js#L1069) |
| `CleanSelection.constructor(element, opts)` | Public | Initializes a CleanSelection instance. | [source](../src/cleanselection.js#L1075) |
| `CleanSelection._setupCanvases()` | Internal | Implements setup canvases behavior. | [source](../src/cleanselection.js#L1208) |
| `CleanSelection._getConfiguredExternalPadding()` | Internal | Implements get configured external padding behavior. | [source](../src/cleanselection.js#L1268) |
| `CleanSelection._hasExternalVirtualPadding()` | Internal | Implements has external virtual padding behavior. | [source](../src/cleanselection.js#L1273) |
| `CleanSelection._getRenderPadding()` | Internal | Implements get render padding behavior. | [source](../src/cleanselection.js#L1277) |
| `CleanSelection._refreshCanvasPadding()` | Internal | Implements refresh canvas padding behavior. | [source](../src/cleanselection.js#L1284) |
| `CleanSelection._measureContentSize()` | Internal | Implements measure content size behavior. | [source](../src/cleanselection.js#L1290) |
| `CleanSelection._resizeCanvases()` | Internal | Implements resize canvases behavior. | [source](../src/cleanselection.js#L1327) |
| `CleanSelection._updateInteractionSurface()` | Internal | Implements update interaction surface behavior. | [source](../src/cleanselection.js#L1350) |
| `CleanSelection._clearFog()` | Internal | Implements clear fog behavior. | [source](../src/cleanselection.js#L1401) |
| `CleanSelection._startFogFade()` | Internal | Implements start fog fade behavior. | [source](../src/cleanselection.js#L1406) |
| `CleanSelection._getRestingUserSelectValue()` | Internal | Implements get resting user select value behavior. | [source](../src/cleanselection.js#L1420) |
| `CleanSelection._applyRestingInteractionStyles()` | Internal | Implements apply resting interaction styles behavior. | [source](../src/cleanselection.js#L1424) |
| `CleanSelection._applyCursorStyle()` | Internal | Implements apply cursor style behavior. | [source](../src/cleanselection.js#L1431) |
| `CleanSelection._setTouchEraseInputMode(active)` | Internal | Implements set touch erase input mode behavior. | [source](../src/cleanselection.js#L1448) |
| `CleanSelection._resetStrokeState()` | Internal | Implements reset stroke state behavior. | [source](../src/cleanselection.js#L1459) |
| `CleanSelection._clearSelectionState()` | Internal | Implements clear selection state behavior. | [source](../src/cleanselection.js#L1468) |
| `CleanSelection._shouldPreserveSelectionsOnResize()` | Internal | Implements should preserve selections on resize behavior. | [source](../src/cleanselection.js#L1478) |
| `CleanSelection._buildSelectionTextRuns(selection)` | Internal | Implements build selection text runs behavior. | [source](../src/cleanselection.js#L1484) |
| `CleanSelection._resolveSelectionTextRuns(runs)` | Internal | Implements resolve selection text runs behavior. | [source](../src/cleanselection.js#L1528) |
| `CleanSelection._remapSelectionReleasePoint(releasePoint, previousBounds, nextBounds)` | Internal | Implements remap selection release point behavior. | [source](../src/cleanselection.js#L1565) |
| `CleanSelection._discardSelectionAfterReflow(selection)` | Internal | Implements discard selection after reflow behavior. | [source](../src/cleanselection.js#L1581) |
| `CleanSelection._snapshotSelectionsForReflow()` | Internal | Implements snapshot selections for reflow behavior. | [source](../src/cleanselection.js#L1590) |
| `CleanSelection._restoreSelectionsAfterReflow(snapshot)` | Internal | Implements restore selections after reflow behavior. | [source](../src/cleanselection.js#L1614) |
| `CleanSelection._scheduleRefresh()` | Internal | Implements schedule refresh behavior. | [source](../src/cleanselection.js#L1678) |
| `CleanSelection._observe()` | Internal | Implements observe behavior. | [source](../src/cleanselection.js#L1705) |
| `CleanSelection.readElementSize()` | Internal | Implements read element size behavior. | [source](../src/cleanselection.js#L1706) |
| `CleanSelection.refreshForElementResize()` | Internal | Implements refresh for element resize behavior. | [source](../src/cleanselection.js#L1711) |
| `CleanSelection._segmentText(text)` | Internal | Implements segment text behavior. | [source](../src/cleanselection.js#L1739) |
| `CleanSelection._measureFragmentRect(range)` | Internal | Implements measure fragment rect behavior. | [source](../src/cleanselection.js#L1764) |
| `CleanSelection._collectFragments()` | Internal | Implements collect fragments behavior. | [source](../src/cleanselection.js#L1814) |
| `CleanSelection._indexFragments()` | Internal | Implements index fragments behavior. | [source](../src/cleanselection.js#L1870) |
| `CleanSelection._getDetectionCandidates(y, reach)` | Internal | Implements get detection candidates behavior. | [source](../src/cleanselection.js#L1890) |
| `CleanSelection._isSelectableTextNode(node)` | Internal | Implements is selectable text node behavior. | [source](../src/cleanselection.js#L1913) |
| `CleanSelection._bindEvents()` | Internal | Implements bind events behavior. | [source](../src/cleanselection.js#L1941) |
| `CleanSelection._canUseErase()` | Internal | Implements can use erase behavior. | [source](../src/cleanselection.js#L1969) |
| `CleanSelection._getTouchEraseBarConfig()` | Internal | Implements get touch erase bar config behavior. | [source](../src/cleanselection.js#L1973) |
| `CleanSelection._getTouchEraseControlConfig()` | Internal | Implements get touch erase control config behavior. | [source](../src/cleanselection.js#L1979) |
| `CleanSelection._usesTouchEraseControl()` | Internal | Implements uses touch erase control behavior. | [source](../src/cleanselection.js#L1991) |
| `CleanSelection._usesExternalTouchEraseControl()` | Internal | Implements uses external touch erase control behavior. | [source](../src/cleanselection.js#L1995) |
| `CleanSelection._usesTouchEraseBar()` | Internal | Implements uses touch erase bar behavior. | [source](../src/cleanselection.js#L1999) |
| `CleanSelection._getExternalErasePointContext(event, localPoint = null, phase = 'move')` | Internal | Implements get external erase point context behavior. | [source](../src/cleanselection.js#L2003) |
| `CleanSelection._notifyExternalErasePoint(event, localPoint = null, phase = 'move')` | Internal | Implements notify external erase point behavior. | [source](../src/cleanselection.js#L2017) |
| `CleanSelection._hasAnyEraseTarget()` | Internal | Implements has any erase target behavior. | [source](../src/cleanselection.js#L2038) |
| `CleanSelection._syncTouchEraseBarRegistration()` | Internal | Implements sync touch erase bar registration behavior. | [source](../src/cleanselection.js#L2055) |
| `CleanSelection._isErasePointerEvent(event)` | Internal | Implements is erase pointer event behavior. | [source](../src/cleanselection.js#L2069) |
| `CleanSelection._isEraseMode()` | Internal | Implements is erase mode behavior. | [source](../src/cleanselection.js#L2078) |
| `CleanSelection._handleContextMenu(event)` | Internal | Implements handle context menu behavior. | [source](../src/cleanselection.js#L2082) |
| `CleanSelection._getInteractiveMatch(event)` | Internal | Implements get interactive match behavior. | [source](../src/cleanselection.js#L2097) |
| `CleanSelection._eventBelongsToElement(event, element)` | Internal | Implements event belongs to element behavior. | [source](../src/cleanselection.js#L2123) |
| `CleanSelection._handleInteractiveDragStart(event)` | Internal | Implements handle interactive drag start behavior. | [source](../src/cleanselection.js#L2133) |
| `CleanSelection._handleInteractiveClick(event)` | Internal | Implements handle interactive click behavior. | [source](../src/cleanselection.js#L2140) |
| `CleanSelection.activate()` | Internal | Implements activate behavior. | [source](../src/cleanselection.js#L2166) |
| `CleanSelection.cancel()` | Internal | Implements cancel behavior. | [source](../src/cleanselection.js#L2178) |
| `CleanSelection._start(e, allowExternalStart = false)` | Internal | Implements start behavior. | [source](../src/cleanselection.js#L2198) |
| `CleanSelection._startTouchErase(event, allowExternalStart = false)` | Internal | Implements start touch erase behavior. | [source](../src/cleanselection.js#L2246) |
| `CleanSelection.preventDefault()` | Internal | Implements prevent default behavior. | [source](../src/cleanselection.js#L2253) |
| `CleanSelection.composedPath()` | Internal | Implements composed path behavior. | [source](../src/cleanselection.js#L2254) |
| `CleanSelection._beginDrawing()` | Internal | Implements begin drawing behavior. | [source](../src/cleanselection.js#L2268) |
| `CleanSelection._getTouchIntent(point)` | Internal | Implements get touch intent behavior. | [source](../src/cleanselection.js#L2306) |
| `CleanSelection._cancelPendingPointer()` | Internal | Implements cancel pending pointer behavior. | [source](../src/cleanselection.js#L2349) |
| `CleanSelection._move(e)` | Internal | Implements move behavior. | [source](../src/cleanselection.js#L2369) |
| `CleanSelection._end(e)` | Internal | Implements end behavior. | [source](../src/cleanselection.js#L2410) |
| `CleanSelection._getContentBounds()` | Internal | Implements get content bounds behavior. | [source](../src/cleanselection.js#L2457) |
| `CleanSelection._getGestureBounds()` | Internal | Implements get gesture bounds behavior. | [source](../src/cleanselection.js#L2466) |
| `CleanSelection._isPointInsideBounds(point, bounds)` | Internal | Implements is point inside bounds behavior. | [source](../src/cleanselection.js#L2479) |
| `CleanSelection._getLocalPointFromClient(clientX, clientY)` | Internal | Implements get local point from client behavior. | [source](../src/cleanselection.js#L2490) |
| `CleanSelection._getClientRectDistance(clientX, clientY, rect)` | Internal | Implements get client rect distance behavior. | [source](../src/cleanselection.js#L2499) |
| `CleanSelection._isEventInsideAirbrushPopup(e)` | Internal | Implements is event inside airbrush popup behavior. | [source](../src/cleanselection.js#L2505) |
| `CleanSelection._containsClientPointInActualBounds(clientX, clientY)` | Internal | Implements contains client point in actual bounds behavior. | [source](../src/cleanselection.js#L2516) |
| `CleanSelection._canClaimExternalStartFromClientPoint(clientX, clientY)` | Internal | Implements can claim external start from client point behavior. | [source](../src/cleanselection.js#L2527) |
| `CleanSelection._ownsExternalStart(e)` | Internal | Implements owns external start behavior. | [source](../src/cleanselection.js#L2551) |
| `CleanSelection._getPoint(e, clamp = false, mode = 'default')` | Internal | Implements get point behavior. | [source](../src/cleanselection.js#L2604) |
| `CleanSelection._stampAlong(a, b)` | Internal | Implements stamp along behavior. | [source](../src/cleanselection.js#L2641) |
| `CleanSelection._stamp(x, y)` | Internal | Implements stamp behavior. | [source](../src/cleanselection.js#L2663) |
| `CleanSelection._detect(x, y)` | Internal | Implements detect behavior. | [source](../src/cleanselection.js#L2695) |
| `CleanSelection._finalizeSelection()` | Internal | Implements finalize selection behavior. | [source](../src/cleanselection.js#L2723) |
| `CleanSelection._normalizeErasedFragments(validFragments)` | Internal | Implements normalize erased fragments behavior. | [source](../src/cleanselection.js#L2787) |
| `CleanSelection.flushRun()` | Internal | Implements flush run behavior. | [source](../src/cleanselection.js#L2797) |
| `CleanSelection._computeLargestFragment()` | Internal | Implements compute largest fragment behavior. | [source](../src/cleanselection.js#L2833) |
| `CleanSelection._getFragmentScore(index)` | Internal | Implements get fragment score behavior. | [source](../src/cleanselection.js#L2846) |
| `CleanSelection._getFragmentDistanceToPoint(index, point)` | Internal | Implements get fragment distance to point behavior. | [source](../src/cleanselection.js#L2850) |
| `CleanSelection._extendStrokeBounds(x, y, radius)` | Internal | Implements extend stroke bounds behavior. | [source](../src/cleanselection.js#L2859) |
| `CleanSelection._getFogGeometrySnapshot()` | Internal | Implements get fog geometry snapshot behavior. | [source](../src/cleanselection.js#L2883) |
| `CleanSelection._getFogSnapshotAlpha(snapshot, x, y)` | Internal | Implements get fog snapshot alpha behavior. | [source](../src/cleanselection.js#L2916) |
| `CleanSelection._getLineResolverProfile()` | Internal | Implements get line resolver profile behavior. | [source](../src/cleanselection.js#L3009) |
| `CleanSelection._groupSortedIndicesByVisualLine(indices)` | Internal | Implements group sorted indices by visual line behavior. | [source](../src/cleanselection.js#L3103) |
| `CleanSelection._resolveTouchAnchoredFragmentSpan(indices)` | Internal | Implements resolve touch anchored fragment span behavior. | [source](../src/cleanselection.js#L3292) |
| `CleanSelection._selectLongestContinuousFragmentRun(validFragments)` | Internal | Implements select longest continuous fragment run behavior. | [source](../src/cleanselection.js#L3317) |
| `CleanSelection._normalizeSelectionContinuity(validFragments)` | Internal | Implements normalize selection continuity behavior. | [source](../src/cleanselection.js#L3360) |
| `CleanSelection._pickClosestAnchorIndex(point, indices)` | Internal | Implements pick closest anchor index behavior. | [source](../src/cleanselection.js#L3368) |
| `CleanSelection._pickAnchorIndex(point, indices)` | Internal | Implements pick anchor index behavior. | [source](../src/cleanselection.js#L3389) |
| `CleanSelection._resolveCoveredFragmentSpan(indices)` | Internal | Implements resolve covered fragment span behavior. | [source](../src/cleanselection.js#L3417) |
| `CleanSelection._buildFinalRects(fragments)` | Internal | Implements build final rects behavior. | [source](../src/cleanselection.js#L3442) |
| `CleanSelection._buildFinalStamps(fragments)` | Internal | Implements build final stamps behavior. | [source](../src/cleanselection.js#L3478) |
| `CleanSelection._normalizeRect(rect)` | Internal | Implements normalize rect behavior. | [source](../src/cleanselection.js#L3541) |
| `CleanSelection._buildPreviewText(validFragments)` | Internal | Implements build preview text behavior. | [source](../src/cleanselection.js#L3557) |
| `CleanSelection._isWordCoreText(text)` | Internal | Implements is word core text behavior. | [source](../src/cleanselection.js#L3597) |
| `CleanSelection._isWhitespaceText(text)` | Internal | Implements is whitespace text behavior. | [source](../src/cleanselection.js#L3611) |
| `CleanSelection._isSameVisualLineIndex(leftIndex, rightIndex)` | Internal | Implements is same visual line index behavior. | [source](../src/cleanselection.js#L3615) |
| `CleanSelection._isWordJoinerIndex(index)` | Internal | Implements is word joiner index behavior. | [source](../src/cleanselection.js#L3626) |
| `CleanSelection._isWordLikeIndex(index)` | Internal | Implements is word like index behavior. | [source](../src/cleanselection.js#L3645) |
| `CleanSelection._expandSelectionToWholeWords(start, end)` | Internal | Implements expand selection to whole words behavior. | [source](../src/cleanselection.js#L3652) |
| `CleanSelection._countSymmetricPairInRange(char, start, end)` | Internal | Implements count symmetric pair in range behavior. | [source](../src/cleanselection.js#L3682) |
| `CleanSelection._countAsymmetricPairBalance(open, close, start, end)` | Internal | Implements count asymmetric pair balance behavior. | [source](../src/cleanselection.js#L3697) |
| `CleanSelection._shouldIncludeLeadingPair(index, start, end)` | Internal | Implements should include leading pair behavior. | [source](../src/cleanselection.js#L3714) |
| `CleanSelection._shouldIncludeTrailingPair(index, start, end)` | Internal | Implements should include trailing pair behavior. | [source](../src/cleanselection.js#L3728) |
| `CleanSelection._expandSelectionWithPairs(start, end)` | Internal | Implements expand selection with pairs behavior. | [source](../src/cleanselection.js#L3742) |
| `CleanSelection._trimDetachedEdgeFragment(start, end, direction)` | Internal | Implements trim detached edge fragment behavior. | [source](../src/cleanselection.js#L3771) |
| `CleanSelection._trimDetachedEdgePunctuation(start, end)` | Internal | Implements trim detached edge punctuation behavior. | [source](../src/cleanselection.js#L3818) |
| `CleanSelection._expandFinalFragments(validFragments)` | Internal | Implements expand final fragments behavior. | [source](../src/cleanselection.js#L3828) |
| `CleanSelection._buildSelectionBounds(rects)` | Internal | Implements build selection bounds behavior. | [source](../src/cleanselection.js#L3884) |
| `CleanSelection._buildSelectionState(validFragments, finalRects)` | Internal | Implements build selection state behavior. | [source](../src/cleanselection.js#L3912) |
| `CleanSelection._compareLocalSelections(a, b)` | Internal | Implements compare local selections behavior. | [source](../src/cleanselection.js#L3935) |
| `CleanSelection._broadcastRegistryUpdate()` | Internal | Implements broadcast registry update behavior. | [source](../src/cleanselection.js#L3939) |
| `CleanSelection._syncRegistrySelections()` | Internal | Implements sync registry selections behavior. | [source](../src/cleanselection.js#L3952) |
| `CleanSelection._setSelectionCopied(selection, copied)` | Internal | Implements set selection copied behavior. | [source](../src/cleanselection.js#L3973) |
| `CleanSelection._buildPopupContext(selection)` | Internal | Implements build popup context behavior. | [source](../src/cleanselection.js#L3987) |
| `CleanSelection._createDefaultPopupController(selection)` | Internal | Implements create default popup controller behavior. | [source](../src/cleanselection.js#L4018) |
| `CleanSelection._normalizeCustomPopupController(selection, popupRenderer, controllerCandidate)` | Internal | Implements normalize custom popup controller behavior. | [source](../src/cleanselection.js#L4054) |
| `controller.update(context)` | Internal | Implements controller.update behavior. | [source](../src/cleanselection.js#L4065) |
| `controller.destroy(context)` | Internal | Implements controller.destroy behavior. | [source](../src/cleanselection.js#L4069) |
| `CleanSelection._resolvePopupController(selection)` | Internal | Implements resolve popup controller behavior. | [source](../src/cleanselection.js#L4080) |
| `CleanSelection._createSelectionPopup(selection)` | Internal | Implements create selection popup behavior. | [source](../src/cleanselection.js#L4108) |
| `CleanSelection._destroySelectionPopup(selection)` | Internal | Implements destroy selection popup behavior. | [source](../src/cleanselection.js#L4126) |
| `CleanSelection._createSelectionRecord(validFragments, order = null)` | Internal | Implements create selection record behavior. | [source](../src/cleanselection.js#L4153) |
| `CleanSelection._updateSelectionRecord(selection, validFragments)` | Internal | Implements update selection record behavior. | [source](../src/cleanselection.js#L4196) |
| `CleanSelection._findSelectionById(selectionId)` | Internal | Implements find selection by id behavior. | [source](../src/cleanselection.js#L4220) |
| `CleanSelection._getSelectionPageBounds(selection)` | Internal | Implements get selection page bounds behavior. | [source](../src/cleanselection.js#L4225) |
| `CleanSelection._isPageRectVisible(bounds)` | Internal | Implements is page rect visible behavior. | [source](../src/cleanselection.js#L4245) |
| `CleanSelection._getReleasePagePoint(selection)` | Internal | Implements get release page point behavior. | [source](../src/cleanselection.js#L4263) |
| `CleanSelection._getPopupOffsetGap()` | Internal | Implements get popup offset gap behavior. | [source](../src/cleanselection.js#L4274) |
| `CleanSelection._positionAllPopups()` | Internal | Implements position all popups behavior. | [source](../src/cleanselection.js#L4281) |
| `CleanSelection._positionPopup(selection)` | Internal | Implements position popup behavior. | [source](../src/cleanselection.js#L4287) |
| `CleanSelection._resolvePopupPlacement(selection, bounds, popupWidth, popupHeight)` | Internal | Implements resolve popup placement behavior. | [source](../src/cleanselection.js#L4315) |
| `CleanSelection.clamp(value, min, max)` | Internal | Implements clamp behavior. | [source](../src/cleanselection.js#L4329) |
| `CleanSelection.fits(position)` | Internal | Implements fits behavior. | [source](../src/cleanselection.js#L4371) |
| `CleanSelection._hasCopiedSelectionsInScope()` | Internal | Implements has copied selections in scope behavior. | [source](../src/cleanselection.js#L4408) |
| `CleanSelection._getCopyButtonLabel(selection)` | Internal | Implements get copy button label behavior. | [source](../src/cleanselection.js#L4416) |
| `CleanSelection._getPopupDelay()` | Internal | Implements get popup delay behavior. | [source](../src/cleanselection.js#L4423) |
| `CleanSelection._clearPopupTimer(selection)` | Internal | Implements clear popup timer behavior. | [source](../src/cleanselection.js#L4428) |
| `CleanSelection._schedulePopup(selection)` | Internal | Implements schedule popup behavior. | [source](../src/cleanselection.js#L4439) |
| `CleanSelection.revealWhenIdle()` | Internal | Implements reveal when idle behavior. | [source](../src/cleanselection.js#L4454) |
| `CleanSelection._showPopup(selection)` | Internal | Implements show popup behavior. | [source](../src/cleanselection.js#L4474) |
| `CleanSelection._hidePopup(selection)` | Internal | Implements hide popup behavior. | [source](../src/cleanselection.js#L4491) |
| `CleanSelection._hideAllPopups({ exceptSelection = null, cancelPending = false } = {})` | Internal | Implements hide all popups behavior. | [source](../src/cleanselection.js#L4497) |
| `CleanSelection._syncPopupState(selection)` | Internal | Implements sync popup state behavior. | [source](../src/cleanselection.js#L4515) |
| `CleanSelection._syncAllPopupStates()` | Internal | Implements sync all popup states behavior. | [source](../src/cleanselection.js#L4533) |
| `CleanSelection._rectDistance(rectA, rectB)` | Internal | Implements rect distance behavior. | [source](../src/cleanselection.js#L4539) |
| `CleanSelection._distanceBetweenRectSets(rectsA, rectsB)` | Internal | Implements distance between rect sets behavior. | [source](../src/cleanselection.js#L4548) |
| `CleanSelection._getStrokeMergeTolerance()` | Internal | Implements get stroke merge tolerance behavior. | [source](../src/cleanselection.js#L4560) |
| `CleanSelection._getStrokeMergeDomGap()` | Internal | Implements get stroke merge dom gap behavior. | [source](../src/cleanselection.js#L4564) |
| `CleanSelection._getFragmentRangeFromIndices(indices)` | Internal | Implements get fragment range from indices behavior. | [source](../src/cleanselection.js#L4568) |
| `CleanSelection._getFragmentRangeFromFragments(fragments)` | Internal | Implements get fragment range from fragments behavior. | [source](../src/cleanselection.js#L4577) |
| `CleanSelection._getFragmentRangeGap(rangeA, rangeB)` | Internal | Implements get fragment range gap behavior. | [source](../src/cleanselection.js#L4586) |
| `CleanSelection._hasWhitespaceOnlyBridge(rangeA, rangeB)` | Internal | Implements has whitespace only bridge behavior. | [source](../src/cleanselection.js#L4593) |
| `CleanSelection._findMergeTarget(candidateRects, validFragments = [])` | Internal | Implements find merge target behavior. | [source](../src/cleanselection.js#L4613) |
| `CleanSelection._findEraseTargets(eraseIndices)` | Internal | Implements find erase targets behavior. | [source](../src/cleanselection.js#L4674) |
| `CleanSelection._subtractSelectionFragments(selection, eraseIndices)` | Internal | Implements subtract selection fragments behavior. | [source](../src/cleanselection.js#L4685) |
| `CleanSelection._finalizeEraseSelection(validFragments)` | Internal | Implements finalize erase selection behavior. | [source](../src/cleanselection.js#L4700) |
| `CleanSelection._mergeSelectionFragments(selection, validFragments)` | Internal | Implements merge selection fragments behavior. | [source](../src/cleanselection.js#L4740) |
| `CleanSelection._addSelection(selection)` | Internal | Implements add selection behavior. | [source](../src/cleanselection.js#L4762) |
| `CleanSelection._removeSelection(selection)` | Internal | Implements remove selection behavior. | [source](../src/cleanselection.js#L4771) |
| `CleanSelection._dismissSelection(selection)` | Internal | Implements dismiss selection behavior. | [source](../src/cleanselection.js#L4788) |
| `CleanSelection._dismissAllSelections()` | Internal | Implements dismiss all selections behavior. | [source](../src/cleanselection.js#L4807) |
| `CleanSelection._dismissOtherSelections(exceptSelection)` | Internal | Implements dismiss other selections behavior. | [source](../src/cleanselection.js#L4813) |
| `CleanSelection._getLocalSelections(copiedOnly = false)` | Internal | Implements get local selections behavior. | [source](../src/cleanselection.js#L4821) |
| `CleanSelection._getWrapperConfig(selectionCount)` | Internal | Implements get wrapper config behavior. | [source](../src/cleanselection.js#L4829) |
| `CleanSelection._applyWrapper(text, wrapper)` | Internal | Implements apply wrapper behavior. | [source](../src/cleanselection.js#L4855) |
| `CleanSelection._buildClipboardText(selections)` | Internal | Implements build clipboard text behavior. | [source](../src/cleanselection.js#L4859) |
| `CleanSelection._writeClipboardText(text)` | Internal | Implements write clipboard text behavior. | [source](../src/cleanselection.js#L4868) |
| `CleanSelection.fallbackCopy()` | Internal | Implements fallback copy behavior. | [source](../src/cleanselection.js#L4869) |
| `CleanSelection.copySelection(selectionId = this.currentSelection?.id)` | Internal | Implements copy selection behavior. | [source](../src/cleanselection.js#L4928) |
| `CleanSelection._getSelectionsInScope(copiedOnly = false)` | Internal | Implements get selections in scope behavior. | [source](../src/cleanselection.js#L4968) |
| `CleanSelection._getSelectionOwner(selection)` | Internal | Implements get selection owner behavior. | [source](../src/cleanselection.js#L4974) |
| `CleanSelection.copyAllSelections()` | Internal | Implements copy all selections behavior. | [source](../src/cleanselection.js#L4978) |
| `CleanSelection.clearAllSelections()` | Public | Provides clear all selections behavior. | [source](../src/cleanselection.js#L5019) |
| `CleanSelection.cancelSelection(selectionId = this.currentSelection?.id)` | Public | Provides cancel selection behavior. | [source](../src/cleanselection.js#L5027) |
| `CleanSelection.destroy()` | Public | Provides destroy behavior. | [source](../src/cleanselection.js#L5037) |
| `CleanSelection.updateOptions(nextOpts = {})` | Public | Provides update options behavior. | [source](../src/cleanselection.js#L5095) |
| `CleanSelection.getSelectionState()` | Public | Provides get selection state behavior. | [source](../src/cleanselection.js#L5120) |
| `CleanSelection._render()` | Internal | Implements render behavior. | [source](../src/cleanselection.js#L5153) |
| `CleanSelection._drawFinalSelection(selection)` | Internal | Implements draw final selection behavior. | [source](../src/cleanselection.js#L5219) |
| `CleanSelection._sprayFinalCloud(ctx, stamps, { scale, expansion, alpha, edge, color })` | Internal | Implements spray final cloud behavior. | [source](../src/cleanselection.js#L5243) |
| `CleanSelection._getSelectionRenderColor(selection)` | Internal | Implements get selection render color behavior. | [source](../src/cleanselection.js#L5261) |
| `CleanSelection._signedNoise(a, b, c)` | Internal | Implements signed noise behavior. | [source](../src/cleanselection.js#L5273) |
| `CleanSelection._getActiveBrushColor()` | Internal | Implements get active brush color behavior. | [source](../src/cleanselection.js#L5278) |
| `CleanSelection._rgba(a, color = this.opts.color)` | Internal | Implements rgba behavior. | [source](../src/cleanselection.js#L5282) |
| `getTouchEraseModeManager()` | Internal | Implements get touch erase mode manager behavior. | [source](../src/cleanselection.js#L5288) |
| `object.setMode(mode)` | Public | Provides set mode behavior. | [source](../src/cleanselection.js#L5297) |
| `object.getMode()` | Public | Provides get mode behavior. | [source](../src/cleanselection.js#L5302) |
| `object.getState()` | Public | Provides get state behavior. | [source](../src/cleanselection.js#L5306) |
| `object.subscribe(listener)` | Public | Provides subscribe behavior. | [source](../src/cleanselection.js#L5310) |
| `CleanSelection.getModeController()` | Public | Provides clean selection.get mode controller behavior. | [source](../src/cleanselection.js#L5325) |

Total documented named callables: **236**.
