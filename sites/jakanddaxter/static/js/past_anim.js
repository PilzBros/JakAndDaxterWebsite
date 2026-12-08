
var isNav4, isIE4, SX, SY, wait_time, spx, spy, dx, dy, spv, dv, counter, frame;

wait_time = 0;	// how long do we wait for an animation
dx = spx = 750;
dy = 19;
spy = 153;
spv = 70;
dv = 18.9;
counter = 0;
frame = 0;
rnd.today = new Date();
rnd.seed = rnd.today.getTime();

if(parseInt(navigator.appVersion) >= 4) {
    isNav4 = (navigator.appName == "Netscape")
    isIE4 = (navigator.appName.indexOf("Microsoft") != -1)
}

function rnd() {
	rnd.seed = (rnd.seed*9301+49297) % 233280;
	return rnd.seed/(233280.0);
};

function rand(min, max) {
	var val = -1;
	
	for(var i = 0; ; i++) {
		val = (Math.ceil(rnd()*max)) % max;
		if(val >= min && val <= max)
			return(val);
	}
};

if(isNav4 || isIE4) {
	if(document.layers)
		document.captureEvents(Event.MOUSEMOVE);

	document.onmousemove = handlerMM;

	CNT=0;
	if(document.layers) {
		layerRef="document.layers."
		styleRef=""
    	} else if(document.all) {
		layerRef=""
		styleRef=".style"
	}
}

function handlerMM(e) {
	if(isNav4 || isIE4) {
		mx = (document.layers) ? e.pageX : document.body.scrollLeft+event.clientX
		my = (document.layers) ? e.pageY : document.body.scrollTop+event.clientY
	}
}

function animate(stage) {
    if(isNav4 || isIE4) {
    	if(stage == 0) {
		frame = rand(0, 5);
		eval(layerRef+"speech"+styleRef+'.left='+spx);
		eval(layerRef+"speech"+styleRef+'.top='+spy);
		eval(layerRef+"daxter"+styleRef+'.left='+dx);
		eval(layerRef+"daxter"+styleRef+'.top='+dy);
		eval(layerRef+"txt"+frame+styleRef+'.left='+spx);
		eval(layerRef+"txt"+frame+styleRef+'.top='+spy);
		stage++;
		counter = 0;
		wait_time = rand(1000, 10000);
		setTimeout("animate("+stage+")", wait_time);
		return(false);
    	}
    	
    	if(stage == 1) {
		counter++;
		dx -= dv;
		spx -= spv;
		eval(layerRef+"speech"+styleRef+'.left='+spx);
		eval(layerRef+"daxter"+styleRef+'.left='+dx);
		
		if(counter < 10)
			setTimeout("animate("+stage+")", 100);
		else {
			counter = 0;
			spx = 750;
			stage++;
			setTimeout("animate("+stage+")", 100);
		}
    		return false;
    	}
    	
    	if(stage == 2) {
		counter++;
		spx -= spv*2;
		eval(layerRef+"txt"+frame+styleRef+'.left='+spx);
		
		if(counter < 5)
			setTimeout("animate("+stage+")", 100);
		else {
			counter = 0;
			stage++;
			setTimeout("animate("+stage+")", 5000);
		}
    		return false;
    	}
    	
    	if(stage == 3) {
		counter++;
		dx += dv;
		spx += spv;
		eval(layerRef+"speech"+styleRef+'.left='+spx);
		eval(layerRef+"daxter"+styleRef+'.left='+dx);
		eval(layerRef+"txt"+frame+styleRef+'.left='+spx);
		
		if(counter < 10)
			setTimeout("animate("+stage+")", 100);
		else {
			counter = 0;
			stage=0;
			setTimeout("animate("+stage+")", 5000);
		}
    		return false;
    	}
    }
}

function init() {
	new animate(0);
}

onload=init

if(isIE4) {
	document.writeln('<DIV ID="speech" STYLE="position:absolute; left:750px; top:153px; z-index: 20"><IMG SRC="../images/past/speech.gif" WIDTH=565 HEIGHT=41 BORDER=0></DIV>');
	document.writeln('<DIV ID="daxter" style="position:absolute; left:750px; top: 19px; z-index: 20"><IMG SRC="../images/past/daxter.gif" WIDTH=192 HEIGHT=210 BORDER=0></DIV>');
}

if(isNav4) {
	document.write('<LAYER NAME="speech" LEFT="750" TOP="153"><IMG SRC="../images/past/speech.gif" WIDTH=565 HEIGHT=41 BORDER=0></LAYER>');
	document.write('<LAYER NAME="daxter" LEFT="750" TOP="19"><IMG SRC="../images/past/daxter.gif" WIDTH=192 HEIGHT=210 BORDER=0></LAYER>');
}


