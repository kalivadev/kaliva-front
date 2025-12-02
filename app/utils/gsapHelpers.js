import gsap from "gsap";

/*
This helper function makes a group of elements animate along the y-axis in a seamless, responsive loop.

Features:
 - Uses yPercent so that even if the widths/heights change the animation stays accurate
 - Seamless looping (when an item goes off screen at the bottom, it snaps to the top and vice versa)
 - Optional config object for speed, paused, repeat, reversed, and paddingBottom
 - Returns a timeline that you can control (play(), pause(), reverse(), etc.)
*/
export function verticalLoop(items, config) {
	items = gsap.utils.toArray(items);
	config = config || {};
	let onChange = config.onChange,
		lastIndex = 0,
		tl = gsap.timeline({repeat: config.repeat, onUpdate: onChange && function() {
				let i = tl.closestIndex();
				if (lastIndex !== i) {
					lastIndex = i;
					onChange(items[i], i);
				}
			}, paused: config.paused, defaults: {ease: "none"}, onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100)}),
		length = items.length,
		startY = items[0].offsetTop,
		times = [],
		heights = [],
		spaceBefore = [],
		yPercents = [],
		curIndex = 0,
		center = config.center,
		clone = obj => {
			let result = {}, p;
			for (p in obj) {
				result[p] = obj[p];
			}
			return result;
		},
		pixelsPerSecond = (config.speed || 1) * 100,
		snap = config.snap === false ? v => v : gsap.utils.snap(config.snap || 1), // some browsers shift by a pixel to accommodate flex layouts, so for example if width is 20% the first element's width might be 242px, and the next 243px, alternating back and forth. So we snap to 5 percentage points to make things look smoother
		timeOffset = 0,
		container = center === true ? items[0].parentNode : gsap.utils.toArray(center)[0] || items[0].parentNode,
		totalHeight,
		getTotalHeight = () => {
			let length = items.length;
			return items[length-1].offsetTop + yPercents[length-1] / 100 * heights[length-1] - startY + spaceBefore[0] + items[length-1].offsetHeight * gsap.getProperty(items[length-1], "scaleY") + (parseFloat(config.paddingBottom) || 0);
		},
		populateHeights = () => {
			let b1 = container.getBoundingClientRect(), b2;
			items.forEach((el, i) => {
				heights[i] = parseFloat(gsap.getProperty(el, "height", "px"));
				yPercents[i] = snap(parseFloat(gsap.getProperty(el, "y", "px")) / heights[i] * 100 + gsap.getProperty(el, "yPercent"));
				b2 = el.getBoundingClientRect();
				spaceBefore[i] = b2.top - (i ? items[i-1].getBoundingClientRect().bottom : b1.top);
				b1 = b2;
			});
			gsap.set(items, { // convert "x" to "xPercent" to make things responsive, and populate the widths/xPercents Arrays to make lookups faster.
				yPercent: i => yPercents[i]
			});
			totalHeight = getTotalHeight();
		},
		timeWrap,
		populateTimeline = () => {
			populateHeights();
			tl.clear();
			for (let i = 0; i < length; i++) {
				let item = items[i],
					curY = yPercents[i] / 100 * heights[i],
					distanceToStart = item.offsetTop + curY - startY + spaceBefore[0],
					distanceToLoop = distanceToStart + totalHeight * gsap.getProperty(item, "scaleY");
				tl.to(item, {yPercent: snap((curY - distanceToLoop) / heights[i] * 100), duration: distanceToLoop / pixelsPerSecond}, 0)
				  .fromTo(item, {yPercent: snap((curY - distanceToLoop + totalHeight) / heights[i] * 100)}, {yPercent: yPercents[i], duration: (curY - distanceToLoop + totalHeight) / pixelsPerSecond, immediateRender: false}, distanceToLoop / pixelsPerSecond)
				  .add("label" + i, distanceToStart / pixelsPerSecond);
				times[i] = distanceToStart / pixelsPerSecond;
			}
			timeWrap = gsap.utils.wrap(0, tl.duration());
		},
		refresh = (deep) => {
			let progress = tl.progress();
			tl.progress(0, true);
			populateHeights();
			if (deep) {
				populateTimeline();
			}
			tl.progress(progress, true);
		};
	
	gsap.set(items, {y: 0});
	populateTimeline();
	gsap.set(items, {yPercent: i => yPercents[i]});
	
	window.addEventListener("resize", () => refresh(true));
	
	function toIndex(index, vars) {
		vars = clone(vars);
		(Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length); // always go in the shortest direction
		let newIndex = gsap.utils.wrap(0, length, index),
			time = times[newIndex];
		if (time > tl.time() !== index > curIndex) { // if we're wrapping the timeline's playhead, make the proper adjustments
			time += tl.duration() * (index > curIndex ? 1 : -1);
		}
		if (vars.revolutions) {
			time += tl.duration() * Math.round(vars.revolutions);
			delete vars.revolutions;
		}
		if (time < 0 || time > tl.duration()) {
			vars.modifiers = {time: timeWrap};
		}
		curIndex = newIndex;
		vars.overwrite = true;
		return tl.tweenTo(time, vars);
	}
	
	tl.next = vars => toIndex(curIndex+1, vars);
	tl.previous = vars => toIndex(curIndex-1, vars);
	tl.current = () => curIndex;
	tl.toIndex = (index, vars) => toIndex(index, vars);
	tl.closestIndex = () => {
		let time = timeWrap(tl.time());
		// Find the closest time in the times array
		let closest = 0,
			closestDiff = 9999999999;
		times.forEach((t, i) => {
			let diff = Math.abs(t - time);
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
			diff = Math.abs(t - time + tl.duration());
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
			diff = Math.abs(t - time - tl.duration());
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
		});
		return closest;
	};
	tl.times = times;
	tl.progress(1, true).progress(0, true); // pre-render for performance
	if (config.reversed) {
		tl.vars.onReverseComplete();
		tl.reverse();
	}
	if (config.draggable && typeof(Draggable) === "function") {
		let proxy = document.createElement("div"),
			wrap = gsap.utils.wrap(0, 1),
			ratio, startProgress, draggable, dragSnap,
			align = () => tl.progress(wrap(startProgress + (draggable.startY - draggable.y) * ratio));
		draggable = Draggable.create(proxy, {
			trigger: items[0].parentNode,
			type: "y",
			onPressInit() {
				gsap.killTweensOf(tl);
				startProgress = tl.progress();
				refresh();
				ratio = 1 / totalHeight;
				gsap.set(proxy, {y: startProgress / -ratio});
			},
			onDrag: align,
			onThrowUpdate: align,
			overshootTolerance: 0,
			inertia: true,
			snap(value) {
				// "snap" logic for draggable
				if (dragSnap) {
					return dragSnap(value);
				}
				// ...
			}
		})[0];
	}
	return tl;
}

/*
This helper function makes a group of elements animate along the x-axis in a seamless, responsive loop.

Features:
 - Uses xPercent so that even if the widths/heights change the animation stays accurate
 - Seamless looping (when an item goes off screen at the right, it snaps to the left and vice versa)
 - Optional config object for speed, paused, repeat, reversed, and paddingRight
 - Returns a timeline that you can control (play(), pause(), reverse(), etc.)
*/
export function horizontalLoop(items, config) {
	items = gsap.utils.toArray(items);
	config = config || {};
	let onChange = config.onChange,
		lastIndex = 0,
		tl = gsap.timeline({repeat: config.repeat, onUpdate: onChange && function() {
				let i = tl.closestIndex();
				if (lastIndex !== i) {
					lastIndex = i;
					onChange(items[i], i);
				}
			}, paused: config.paused, defaults: {ease: "none"}, onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100)}),
		length = items.length,
		startX = items[0].offsetLeft,
		times = [],
		widths = [],
		spaceBefore = [],
		xPercents = [],
		curIndex = 0,
		center = config.center,
		clone = obj => {
			let result = {}, p;
			for (p in obj) {
				result[p] = obj[p];
			}
			return result;
		},
		pixelsPerSecond = (config.speed || 1) * 100,
		snap = config.snap === false ? v => v : gsap.utils.snap(config.snap || 1), // some browsers shift by a pixel to accommodate flex layouts, so for example if width is 20% the first element's width might be 242px, and the next 243px, alternating back and forth. So we snap to 5 percentage points to make things look smoother
		timeOffset = 0,
		container = center === true ? items[0].parentNode : gsap.utils.toArray(center)[0] || items[0].parentNode,
		totalWidth,
		getTotalWidth = () => {
			let length = items.length;
			return items[length-1].offsetLeft + xPercents[length-1] / 100 * widths[length-1] - startX + spaceBefore[0] + items[length-1].offsetWidth * gsap.getProperty(items[length-1], "scaleX") + (parseFloat(config.paddingRight) || 0);
		},
		populateWidths = () => {
			let b1 = container.getBoundingClientRect(), b2;
			items.forEach((el, i) => {
				widths[i] = parseFloat(gsap.getProperty(el, "width", "px"));
				xPercents[i] = snap(parseFloat(gsap.getProperty(el, "x", "px")) / widths[i] * 100 + gsap.getProperty(el, "xPercent"));
				b2 = el.getBoundingClientRect();
				spaceBefore[i] = b2.left - (i ? items[i-1].getBoundingClientRect().right : b1.left);
				b1 = b2;
			});
			gsap.set(items, { // convert "x" to "xPercent" to make things responsive, and populate the widths/xPercents Arrays to make lookups faster.
				xPercent: i => xPercents[i]
			});
			totalWidth = getTotalWidth();
		},
		timeWrap,
		populateTimeline = () => {
			populateWidths();
			tl.clear();
			for (let i = 0; i < length; i++) {
				let item = items[i],
					curX = xPercents[i] / 100 * widths[i],
					distanceToStart = item.offsetLeft + curX - startX + spaceBefore[0],
					distanceToLoop = distanceToStart + totalWidth * gsap.getProperty(item, "scaleX");
				tl.to(item, {xPercent: snap((curX - distanceToLoop) / widths[i] * 100), duration: distanceToLoop / pixelsPerSecond}, 0)
				  .fromTo(item, {xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100)}, {xPercent: xPercents[i], duration: (curX - distanceToLoop + totalWidth) / pixelsPerSecond, immediateRender: false}, distanceToLoop / pixelsPerSecond)
				  .add("label" + i, distanceToStart / pixelsPerSecond);
				times[i] = distanceToStart / pixelsPerSecond;
			}
			timeWrap = gsap.utils.wrap(0, tl.duration());
		},
		refresh = (deep) => {
			let progress = tl.progress();
			tl.progress(0, true);
			populateWidths();
			if (deep) {
				populateTimeline();
			}
			tl.progress(progress, true);
		};
	
	gsap.set(items, {x: 0});
	populateTimeline();
	gsap.set(items, {xPercent: i => xPercents[i]});
	
	window.addEventListener("resize", () => refresh(true));
	
	function toIndex(index, vars) {
		vars = clone(vars);
		(Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length); // always go in the shortest direction
		let newIndex = gsap.utils.wrap(0, length, index),
			time = times[newIndex];
		if (time > tl.time() !== index > curIndex) { // if we're wrapping the timeline's playhead, make the proper adjustments
			time += tl.duration() * (index > curIndex ? 1 : -1);
		}
		if (vars.revolutions) {
			time += tl.duration() * Math.round(vars.revolutions);
			delete vars.revolutions;
		}
		if (time < 0 || time > tl.duration()) {
			vars.modifiers = {time: timeWrap};
		}
		curIndex = newIndex;
		vars.overwrite = true;
		return tl.tweenTo(time, vars);
	}
	
	tl.next = vars => toIndex(curIndex+1, vars);
	tl.previous = vars => toIndex(curIndex-1, vars);
	tl.current = () => curIndex;
	tl.toIndex = (index, vars) => toIndex(index, vars);
	tl.closestIndex = () => {
		let time = timeWrap(tl.time());
		// Find the closest time in the times array
		let closest = 0,
			closestDiff = 9999999999;
		times.forEach((t, i) => {
			let diff = Math.abs(t - time);
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
			diff = Math.abs(t - time + tl.duration());
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
			diff = Math.abs(t - time - tl.duration());
			if (diff < closestDiff) {
				closest = i;
				closestDiff = diff;
			}
		});
		return closest;
	};
	tl.times = times;
	tl.progress(1, true).progress(0, true); // pre-render for performance
	if (config.reversed) {
		tl.vars.onReverseComplete();
		tl.reverse();
	}
	if (config.draggable && typeof(Draggable) === "function") {
		let proxy = document.createElement("div"),
			wrap = gsap.utils.wrap(0, 1),
			ratio, startProgress, draggable, dragSnap,
			align = () => tl.progress(wrap(startProgress + (draggable.startX - draggable.x) * ratio));
		draggable = Draggable.create(proxy, {
			trigger: items[0].parentNode,
			type: "x",
			onPressInit() {
				gsap.killTweensOf(tl);
				startProgress = tl.progress();
				refresh();
				ratio = 1 / totalWidth;
				gsap.set(proxy, {x: startProgress / -ratio});
			},
			onDrag: align,
			onThrowUpdate: align,
			overshootTolerance: 0,
			inertia: true,
			snap(value) {
				// "snap" logic for draggable
				if (dragSnap) {
					return dragSnap(value);
				}
				// ...
			}
		})[0];
	}
	return tl;
}
