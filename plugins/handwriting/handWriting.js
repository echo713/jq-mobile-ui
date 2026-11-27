$(function() {
	var offCanvas = $('.offCanvas')[0];
	var offCtx = offCanvas.getContext('2d');
	var canvas = $('.canvas')[0];
	var ctx = canvas.getContext('2d');
	var lastCoordinate = null;
	var lastTimestamp = 0;
	var lastLineWidth = -1;
	var point = null;
	var sizeWidth = 30;
	var strokeColor = '#000';
	var imgSrc = null;
	var imgArray = [];
	var rubberSize = 25;
	var flag = true;
	var footerHeight = $('.footer').height();
	offCanvas.width = $(window).width();
	offCanvas.height = $(window).height() - footerHeight;
	canvas.width = $(window).width();
	canvas.height = $(window).height() - footerHeight;
	$('.lineColors span').click(function() {
		strokeColor = $(this).attr('data-color');
		var colorName = $(this).attr('data-text');
		$('.colorButton span').html(colorName);
		animatePanel('.colors-panel', '-130px', '.control-button', '60px');
	});
	$('.lineSizes span').click(function() {
		sizeWidth = $(this).attr('data-lineWidth');
		var sizeName = $(this).attr('data-text');
		$('.sizeButton span').html(sizeName);
		animatePanel('.size-panel', '-130px', '.control-button', '60px');
	});
	$('.canvas').on('touchstart',
	function(event) {
		point = {
			x: event.originalEvent.targetTouches[0].clientX,
			y: event.originalEvent.targetTouches[0].clientY
		};
		lastCoordinate = windowToCanvas(point.x, point.y);
		lastTimestamp = new Date().getTime();
	});
	$('.canvas').on('touchmove',
	function(event) {
		point = {
			x: event.originalEvent.targetTouches[0].clientX,
			y: event.originalEvent.targetTouches[0].clientY
		};
		var curCoordinate = windowToCanvas(point.x, point.y);
		if (flag) {
			var curTimestamp = new Date().getTime();
			var s = calcDistance(lastCoordinate, curCoordinate);
			var t = curTimestamp - lastTimestamp;
			var curLineWidth = caleLineWidth(s, t, sizeWidth);
			drawLine(ctx, lastCoordinate.x, lastCoordinate.y, curCoordinate.x, curCoordinate.y, curLineWidth, strokeColor);
			lastCoordinate = curCoordinate;
			lastTimestamp = curTimestamp;
			lastLineWidth = curLineWidth;
		} else {
			ctx.save();
			ctx.beginPath();
			ctx.arc(curCoordinate.x, curCoordinate.y, rubberSize / 2, 0, Math.PI * 2);
			ctx.clip();
			ctx.clearRect(curCoordinate.x - rubberSize / 2, curCoordinate.y - rubberSize / 2, rubberSize, rubberSize);
			ctx.restore();
		}
	});
	$('.canvas').on('touchend',
	function() {
		var imageSrc = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
		$('.lineBox').append('<img src="' + imageSrc + '" />');
		var boxWidth = $('.lineBox img').length * 80;
		$('.lineBox').css({
			width: boxWidth + 'px'
		});
	});
	function caleLineWidth(s, t, brushWidth) {
		var v = s / t;
		var maxVelocity = 10,
		minVelocity = 0.1,
		maxLineWidth = Math.min(30, canvas.width / brushWidth),
		minLineWidth = 1,
		resultLineWidth;
		if (v <= minVelocity) {
			resultLineWidth = maxLineWidth;
		} else if (v >= maxVelocity) {
			resultLineWidth = minLineWidth;
		} else {
			resultLineWidth = maxLineWidth - (v - minVelocity) / (maxVelocity - minVelocity) * (maxLineWidth - minLineWidth);
		}
		if (lastLineWidth == -1) {
			return resultLineWidth;
		} else {
			return resultLineWidth * 2 / 3 + lastLineWidth * 1 / 3;
		}
	}
	function calcDistance(lastCoordinate, curCoordinate) {
		var distance = Math.sqrt(Math.pow(curCoordinate.x - lastCoordinate.x, 2) + Math.pow(curCoordinate.y - lastCoordinate.y, 2));
		return distance;
	}
	function windowToCanvas(x, y) {
		var bbox = canvas.getBoundingClientRect();
		return {
			x: x - bbox.left,
			y: y - bbox.top
		};
	}
	function drawLine(context, x1, y1, x2, y2, lineWidth, strokeColor) {
		context.beginPath();
		context.lineTo(x1, y1);
		context.lineTo(x2, y2);
		context.lineWidth = lineWidth;
		context.lineCap = 'round';
		context.lineJoin = 'round';
		context.strokeStyle = strokeColor;
		context.stroke();
	}
	$('.bg-panel img').click(function() {
		imgSrc = $(this).attr('src');
		drawImg(imgSrc);
		animatePanel('.bg-panel', '-130px', '.control-button', '60px');
	});
	function drawImg(changeValue) {
		offCtx.clearRect(0, 0, canvas.width, canvas.height);
		var changeImg = new Image();
		changeImg.src = changeValue;
		changeImg.onload = function() {
			offCtx.drawImage(changeImg, 0, 0, canvas.width, canvas.height);
		};
	}
	$('.clearButton').click(function() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		offCtx.clearRect(0, 0, canvas.width, canvas.height);
	});
	$('.saveButton').click(function() {
		if (imgSrc) {
			imgArray.push(offCanvas.toDataURL('image/png').replace('image/png', 'image/octet-stream'));
		}
		imgArray.push(canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream'));
		compositeGraph(imgArray);
	});
	function compositeGraph(imgArray) {
		var filename = 'canvas_' + (new Date()).getTime() + '.png';
		var compositeCanvas = document.createElement('canvas');
		compositeCanvas.width = canvas.width;
		compositeCanvas.height = canvas.height;
		var compositeCtx = compositeCanvas.getContext('2d');
		$.each(imgArray,
		function(index, val) {
			$('.offImgs').append('<img src="' + val + '" />');
		});
		$.each($('.offImgs img'),
		function(index, val) {
			val.onload = function() {
				compositeCtx.drawImage(val, 0, 0);
			};
		});
		var timer = setTimeout(function() {
			var compositeImg = compositeCanvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
			saveFile(compositeImg, filename);
			timer = null;
		},
		50);
	}
	function saveFile(data, filename) {
		var saveLink = document.createElementNS('http://www.w3.org/1999/xhtml', 'a');
		saveLink.href = data;
		saveLink.download = filename;
		var event = document.createEvent('MouseEvents');
		event.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
		saveLink.dispatchEvent(event);
	}
	$('.colorButton').click(function() {
		animatePanel('.control-button', '-60px', '.colors-panel', '130px');
		flag = true;
	});
	$('.colors-panel .closeBtn').click(function() {
		animatePanel('.colors-panel', '-130px', '.control-button', '60px');
	});
	$('.sizeButton').click(function() {
		animatePanel('.control-button', '-60px', '.size-panel', '130px');
		flag = true;
	});
	$('.size-panel .closeBtn').click(function() {
		animatePanel('.size-panel', '-130px', '.control-button', '60px');
	});
	$('.bgButton').click(function() {
		animatePanel('.control-button', '-60px', '.bg-panel', '130px');
	});
	$('.bg-panel .closeBtn').click(function() {
		animatePanel('.bg-panel', '-130px', '.control-button', '60px');
	});
	$('.rubberButton').click(function() {
		animatePanel('.control-button', '-60px', '.rubber-panel', '130px');
		flag = false;
	});
	$('.rubber-panel .closeBtn').click(function() {
		animatePanel('.rubber-panel', '-130px', '.control-button', '60px');
	});
	$('.rubbers .second input').on('touchmove',
	function() {
		rubberSize = $(this)[0].value;
		$('.rubberSize').html(rubberSize);
	});
	$('.historyButton').click(function() {
		animatePanel('.control-button', '-60px', '.history-panel', '130px');
	});
	$('.history-panel .closeBtn').click(function() {
		animatePanel('.history-panel', '-130px', '.control-button', '60px');
	});
	$('.lineBox').on('click', 'img',
	function() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.drawImage($(this)[0], 0, 0, canvas.width, canvas.height);
	});
	function animatePanel(fName, fHeight, sName, sHeight) {
		$(fName).slideUp(300);
		$('.footer').animate({
			'bottom': fHeight
		},
		300);
		var timer = setTimeout(function() {
			$(sName).slideDown(500);
			$('.footer').animate({
				'bottom': 0,
				'height': sHeight
			},
			500);
			timer = null;
		},
		0);
	}
	$('.wrapper').on('touchmove',
	function(event) {
		event.preventDefault();
	});
});