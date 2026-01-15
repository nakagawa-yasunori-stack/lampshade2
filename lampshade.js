(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.ビットマップ2 = function() {
	this.initialize(img.ビットマップ2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,231,263);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.矢印ショート = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AAAEcICWjFIhuAAIAVl0Ih6AAIAWF0IhuAAICVDFIAAAAIAAABIAAAAIAAAAIAAAAgAAAEdIAAgBIAAAAAAAEdIAAAAIgBABIABgBAgBEeIABgB");
	this.shape.setTransform(15,95.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0033").s().p("AAAEdIAAgBIAAACgAAAEdIiVjFIBuAAIgWl1IB6AAIgVF1IBuAAIiWDEIAAABg");
	this.shape_1.setTransform(15,95.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.矢印ショート, new cjs.Rectangle(-1,65.7,32,59.2), null);


(lib.矢印 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AAAJqICWjFIhuAAIA8wQIjHAAIA8QQIhuAAICVDFIAAAAIAAABIAAAAIAAAAIgBABIABgCIAAABAAAJrIAAgBIAAAAIAAAAAgBJsIABgBAAAJrIAAgB");
	this.shape.setTransform(15,61.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0033").s().p("AAAJrIAAgBIAAABgAAAJqIiVjFIBuAAIg8wPIDHAAIg8QPIBuAAIiWDFIAAABg");
	this.shape_1.setTransform(15,61.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.矢印, new cjs.Rectangle(-1,-1,32,125.9), null);


(lib.暗室背景 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFD3C","#000000"],[0,1],1.7,-181.1,-1.6,181.2).s().p("EhULAZwMAAAgzfMCoXAAAMAAAAzfg");
	this.shape.setTransform(588.775,244.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.暗室背景, new cjs.Rectangle(50,79.4,1077.6,329.70000000000005), null);


(lib.後の紙水色みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],58.6,-73.6,0,58.6,-73.6,212.6).s().p("AmpS+MAAAgl/INTAEMgALAl/g");
	this.shape.setTransform(42.625,121.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後の紙水色みぎ, new cjs.Rectangle(0,0,85.3,243.5), null);


(lib.後の紙水色ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],5.7,-60.7,0,5.7,-60.7,371.2).s().p("AmmS+MAALgl/INCAEMAAAAl/g");
	this.shape.setTransform(42.275,121.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後の紙水色ひだり, new cjs.Rectangle(0,0,84.6,243.6), null);


(lib.床反射ピンク = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#6D2BAD","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#6D2BAD","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射ピンク, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.床反射緑 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#2AD23A","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#2AD23A","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射緑, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.床反射黄 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#A29F51","#020101"],[0,0.89],-18.4,69.2,0,-18.4,69.2,116).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJKBjIAHDKIAAAIIAIEGIgHAAQgIAAgGACIgSgFIvUAfg");
	this.shape.setTransform(52.4125,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#A29F51","#020101"],[0,0.89],10.3,71.5,0,10.3,71.5,116).s().p("AnjFFIgIkOIgHjJIAAgCIBUgGQAHAGALAAQARAAAJgNIADgFIAYADIAagNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.225,31.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射黄, new cjs.Rectangle(0,-0.8,203.2,67.89999999999999), null);


(lib.床反射オレンジ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#F72333","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#F72333","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射オレンジ, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.床反射青 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#242270","#020101"],[0.02,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#2D2B7E","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射青, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.床反射赤 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#AF2B46","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#AF2B46","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射赤, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.床反射紫 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#8C2BEC","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(52.425,34.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#8C2BEC","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnnFFIgIkOIAIjLIBagHIhMgXIB/APIAZgNIMviVIABAIIgrKCg");
	this.shape_1.setTransform(153.6,32.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.床反射紫, new cjs.Rectangle(0,0,203.2,67.1), null);


(lib.右手２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("A1mrZIBCARMAphAFOIgaJHIDDAjAUjDNIgYINMgrYgMkIgEAPA3lhQIAYAG");
	this.shape.setTransform(244,49);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#FF0000").ss(0.5,1,1).p("ADUBuQgHADgHAEAizh0QACABACAAAjHBGQgFAGgHAG");
	this.shape_1.setTransform(-14.8625,-2.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(0.5,1,1).p("Ak2oBQAHABAHACQA/ADA3AEQDcANBTAKQA4AHA2ATQBAAYBBAcAiyoAQBqgGBbgXQAKgCAKgDQBngbB7ARQAhAFAeAKQAgAMAcASQAKAGAJAHQAlAdApAPAGEn/QBnArBlAsQBsAwBxAYQBsAYByAWQApAIAbAFAPzFmQgNgBgMgBQmmgegmAUQgoAWhOApQhPAoiMA0QiMAzhhAKQgQABgQAAQhTABhXgnQhoguhigcQhigdgChKQgChHAagnQABgCABgCQA7hSBLhBQgSgWgSgZQgcgnAVgzQAohiA9hLACFAZQgHADgHADABpAmQgFACgEACQhMApg9A9QgRARgNATQgJAOgHAOAglixQgOAyANAsQAKAkAcAgIAAABQAGAHAIAHQAVAUAVANQAMAHAYgEAxJmWQAHgMATgKQBSgrBrgEQAOAAAPgBQhlBahvgOQgQgCgQgEgAqsj4Qh4AZhwgcQhfgYhMhUQgOgQgBgOQAAgJAEgHQABgBAAAAAlbj1QhVAchdgDQhcgDhDgZAtVncQBWgEBcgLQBbgLBpgLQBpgLA9AKQABAAACABQgMgFgMgFAq/lFQgCAwAVAcQAAABAAAAAlbj1IABAAQAAAAAAAAQABAAAAAAQAdgLAOgTQAOgTALgUQAAgBABgBAkQjDQgggMgagUQgFgEgFgEQgCgCgDgFIAAAAQgBgBgBgCAgcjOQgFAPgEANIAAABAkMjCQA2ASBHgGQAqgEAnAFAhBgZQgVgNABgXQAAgCAAgCQAAgBAAgBAl1gRQAqAIAoAAQACAAACAAQBtAABbg4QAAgBABAAQABgBAAAAQAEgcAThWQAMABANADAhBgZQAUANAoADAigB1QAAgBABgCQAZhNBFg+AksCpQAJAGAKAGQBYAzBqgYQgMAZAVBAQAEANAGAOAmCBSQgCACgCACQgBAAgBABQArAyAxAgQhwgJgvBcQgCAEgCAE");
	this.shape_2.setTransform(-5.5895,5.2598);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFCC99").s().p("AlYgZIACgFIgZgBQmngeglAUIh3A9QhOApiMAzQiMA0hiAKQgQABgRAAQA0hFBMg3ICsh4ICkh0QBUg9BsgTQApgIAvAHQBqAPBzAFQBbADBaABIANAAIADAFIAFAKMAqlAHiIgYILgA4gheQhzgPhtAMQgFgZgQgOQgXgTguAFIACgEQA7hRBLhCQArAzAxAgIgCAAIgRgBIAAAAIgBAAQhgAAgrBTQArhTBgAAIABAAIAAAAIARABIACAAIATALQBXA0BqgYQgLAYAVBAQgWADgbAAQgnAAgwgGgA2ajVQgGg+hKAEIABgCQAZhNBFg/QAUANAoACQgogCgUgNQgUgNAAgWIAAgBIAAgEIAAAEIAAABQAAAWAUANQhFA/gZBNIgLgEQglhOhQgqIABAAIAAAAQBpAABYg1IAEgCIABgCIACAAIgCAAIgBACIgEACQhYA1hpAAIAAAAIgBAAIgEAAIABgCQAageAJglIAAAAQABgEgDgEQANg5gYgzIADABIACAAIABAAIABABQAmALAtAAIAAAAIABAAIAegBIACAAIACgBIADAAIAhgBIAAAAIAAAAQATAAARACIAEAAIAEAAQgSBXgEAcIgBABIABABIAAgCQAEgcAShXIAaAEQgIAaAAAYQAAAXAHAWQAKAkAcAgIABAAIAOAPQAVAUAVAOIAAAAIABAAIAAAAQAHAEALAAIABAAIAAAAIAEAAIAKgBIABAAIAAAAIABgBIgBABIAAAAIgBAAIgKABIgEAAIAAAAIgBAAQgLAAgHgEIAAAAIgBAAIAAAAQgVgOgVgUIgOgPIgBAAQgcgggKgkQgHgWAAgXQAAgYAIgaIAAAAQADgOAGgOQgGAOgDAOIAAAAIgagEIgEAAIgEAAQgRgCgTAAIAAAAIAAAAIghABIgDAAIgCABIgCAAIgeABIgBAAIAAAAQgtAAgmgLIgBgBIgBAAIgCAAIgDgBIgEgCQgggLgbgVIgJgIIgFgGIAAgBIgCgCIAAAAIABgBIABAAQAdgKAOgTQAOgTALgVIAFADIBSAmQBdgHBTARQAZAEAZAHQBmAeAnBhQAsBthXAqIgOAGIgOAHIgJAFQhMAog+A9QgRARgNAUgA2LmdIAAAAgA2Jo6IAAAAgA5WpGIAAAAgA9XpgQhdgDhCgZIAAgBQgTgbAAgsIAAgGIAAAGQAAAsATAbIAAABQh4AZhwgdQhfgXhMhUQgOgQgBgPIACABIAfAGQBdARBXAUQBPASBZgFIAAAGIASABQBrAIBwgDQBhgEBdAHIANABIAEACQgLAVgOATQgOATgdAKIgBAAIgBABIAAAAQhNAZhSAAIgTAAgA/2p8IAAAAgA5fq/IAAAAg");
	this.shape_3.setTransform(129.825,44.1);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFCCCC").s().p("AhZAlQgQgCgQgEQAHgMATgJQBSgrBqgDIAdgCQhXBNheAAQgPAAgPgCg");
	this.shape_4.setTransform(-103.1875,-38.5541);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFE0C1").s().p("AkqB5IgFgKIgDgFIgNAAQhagBhbgDQhzgFhqgPQgvgHgpAHQhsAUhUA8IikB1IisB5QhMA3gzBFQhTAAhXgnQhoguhigcQhigcgChLQgChGAagoQAugFAXATQAQANAFAZQBtgLBzAPQBRAKA3gHQgVhAAMgYQhqAYhYg0IgTgLQgxghgrgyIACgBIAEgEIgEAEIgCABQgSgVgSgZQgcgnAVgzQAohiA9hMIAEgEQAaAUAgAMIAEABQAYA0gNA5QADAEgBADIAAABQgJAlgaAdIgBACQgoAAgqgIQAqAIAoAAIAEAAQBQAqAlBNIALAEIgBADQBKgEAGA+IAJAFQANgTARgRQA+g9BMgoIAJgEIAOgHIAOgGQBXgqgshtQgnhhhmgeQgZgHgZgFQhTgQhdAGIhSgmQgBgDgDAAIgFgBIgMgBQhdgHhiADQhwAEhrgIIgSgBIAAgGQhYAFhQgSQhXgVhcgRIADgRQBvAOBlhaQBWgEBcgLQBbgLBpgLQBpgLA9AKQAAABAAABQABAAAAABQABAAAAAAQABAAAAAAIAOABIB2AHQDdANBTALQA4AHA2ATQBAAXBBAcQhBgchAgXQg2gTg4gHQhTgLjdgNIAAgIQBqgHBcgWIAUgFQBngcB7ASQAhAEAeALQAgALAcASIATAOQAlAdApAPQgpgPglgdIgTgOQBnArBlAtQBsAvBxAZQBsAYByAVIBEAOIABADIAJgCIBCAQMAphAFOIgaJIgA2sEdIgKgcIAKAcgA83DdIAEgJIgEAJgA2/CpQAHgPAJgOQgJAOgHAPgA6YgkIANgNIgNANgAmNE8IAZACIgBAFg");
	this.shape_5.setTransform(132.8125,9.2347);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.右手２, new cjs.Rectangle(-116.8,-52.1,512.8,175.1), null);


(lib.ライト２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AEXhDQABAEAAADQAAAahRASQhRARhzAAQhyAAhSgRQhRgSAAgaQAAgEACgFQALgYBJgmQBVguBxAEQBzAEBOAqQBEAkAIAYgAlRgVQABAeBiAXQAKACAKACQBdATB9AAQB+AABegTQAKgCAJgCQBLgRATgWQAEgFABgGQAAgCAAgCQAAgZg7gUAFSgDIAABjQAAAghjAXQhjAXiMAAQiLAAhjgXQhVgUgMgaQgCgEAAgEIAAh2AkQhFQg2ARgJAVQgCAEAAAEIAAAC");
	this.shape.setTransform(33.8,17.4088);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AjaBgIgUgFQhigWgBggIAAgBQAAgEACgEQAJgVA2gQQALgZBIgmQBVgtByAEQByAEBPApQBEAkAIAZIABAGQAAAZhSASQhQATh0AAQhxAAhSgTQhRgSAAgZQAAgEACgEQgCAEAAAEQAAAZBRASQBSATBxAAQB0AABQgTQBSgSAAgZIgBgGQA7ASAAAZIAAAFQgCAFgEAFQgSAXhLARIgUAFQhdASh+AAQh9AAhdgSg");
	this.shape_1.setTransform(33.8,11.4588);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#F7FFD9","#F4FF10","#000000"],[0,0.42,1],0.2,2.4,0,0.2,2.4,56.1).s().p("AjuBLQhVgTgMgbQgCgEAAgEIAAh2QABAfBiAXIAUAFQBdASB9AAQB+AABdgSIAUgFQBLgRASgXIAGAEIAABjQAAAghjAXQhjAXiMAAQiLAAhjgXg");
	this.shape_2.setTransform(33.8,25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ライト２, new cjs.Rectangle(-1,-1,69.6,36.8), null);


(lib.ライト１ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AEXhDQABAEAAADQAAAahRASQhRARhzAAQhyAAhSgRQhRgSAAgaQAAgEACgFQALgYBJgmQBVguBxAEQBzAEBOAqQBEAkAIAYgAlRgVQABAeBiAXQAKACAKACQBdATB9AAQB+AABegTQAKgCAJgCQBLgRATgWQAEgFABgGQAAgCAAgCQAAgZg7gUAFSgDIAABjQAAAghjAXQhjAXiMAAQiLAAhjgXQhVgUgMgaQgCgEAAgEIAAh2AkQhFQg2ARgJAVQgCAEAAAEIAAAC");
	this.shape.setTransform(33.8,17.4088);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#000000"],[0,1],0.8,-4.9,0,0.8,-4.9,80.3).s().p("AjEBFQhRgSAAgaQAAgEACgEQAMgYBIgmQBVgtByAEQByAEBOApQBEAkAJAYIABAGQAAAahSASQhRAThzAAQhyAAhSgTg");
	this.shape_1.setTransform(34.05,8.7838);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#F7FFD9","#F4FF10","#000000"],[0,0.42,1],0.2,4.8,0,0.2,4.8,56.1).s().p("AjuBjQhVgUgMgaQgCgEAAgEIAAh2IAAgCQAAgEACgEQAJgVA2gRQgCAFAAAEQAAAaBRASQBSASBxAAQB0AABQgSQBSgSAAgaIgBgHQA7AUAAAZIAAAEQgCAGgEAFQgSAXhLARIgUAEQhdASh+AAQh9AAhdgSIgUgEQhigXgBgfQABAfBiAXIAUAEQBdASB9AAQB+AABdgSIAUgEQBLgRASgXIAGAEIAABjQAAAghjAXQhjAXiMAAQiLAAhjgXg");
	this.shape_2.setTransform(33.8,22.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ライト１, new cjs.Rectangle(-1,-1,69.6,36.8), null);


(lib.黒板 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0066").ss(3,1,1).p("EAsDASGMhYFAAAMAAAgkLMBYFAAAg");
	this.shape.setTransform(281.875,115.775);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("EgsCASGMAAAgkLMBYFAAAMAAAAkLg");
	this.shape_1.setTransform(281.875,115.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黒板, new cjs.Rectangle(-1.5,-1.5,566.8,234.6), null);


(lib.緑作品２号の前の紙の白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],30.6,-68,0,30.6,-68,296.4).s().p("AoBKgIBwASQAOAgAmBfQA0B2AdAAQANAAAHgUQAFgOAAgLQAAgfgMgOQgWgZgLgZQgHgPgIggIgNguIBIAKIAnAHIA6B8QA9B1AkAAQAIAAAOgPQAPgQAAgJQAAgDgshDQgyhJgTgnQBaAaA+AkIALAAQAHAWANAfQAmBXAiAAQAPAAAHgPQAFgLAAgGQAAgLgrg6QgegngVgYQgLgcgigQIhfggQg6gUgSgqQgJgUgDgEQgIgJgTAAQgGAAgjAXQgkAWgUAAQgYAAgdgKQgogOAAgXQAAgUAhgjQAggiAAgdIAAgZQgEgPgXAAQgpAAgaAWIg9A/QgRASgXAOIAAmBQAzAlBwApQB8AuArAsQAzA0BbCOQBVB0BcAAQAUAAAFgFQAFgFAAgUQAAgqgjglQgTgUg6goQg2gngXgZQgjgoAAgxQAEgrABgFIA2AAQAkATA3AkIBPA3IAtAAQAAgFADgGQACgIAAgGQAAgnglgmQgpgkgHgMQgPgbgugWQgqgTgugHQhvgDhAgGQh1gKgSguIAAg3QAdAHAWANQAQAKAXAAQAPAAAKgKQAKgJAAgQQAAgehLg7QhQhBg8AAQg2AAgkAgIgKAJIAAlGQBeAEBFArQA3AhA3BGQBLBhAGAGQAvAvA2AAQATAAAGgFQAKgHAAgUQAAhFhQhLIg3gwQgZgYAAgMQAAgLAFgEQAGgFARAAQAYAABLAjQBKAjArAAQBBAAAAgjQAAgQhagwQhig1gQgSQgggmgmhJIg8hyQgcADgFAGQgCACAAAYQAAAkAFBKQgFA3g3AAQgqAAg1gQQg7gUgkgJIgZAAIAAj3QAYgXAfgUQAFAFAfA0QAjAwAbAAQAGAAAGgCQAGgDAEAAQgCg9ACguQAEhYAsAAQA7AAA6BIQArA2AbBFQAaBBAuA9QAuA9A9AwIAyAAIAAhVQgSgwg8h5QglhKAAg0QAAhQBshEIBKgvQAhgZAAgXQAAgXgUgYQgVgZgaAAQgoAAhZAoQhVApgNAEIgyAAIAAgjQAdgdBEgxIBchDIAAhGIhGAAQgXADhaA0QhXAygaAAQgHAAgFgDQgGgCgFAAQAFggApguQAngrAAgiQAAgcgFgHQgHgKgeAAQgZAAiAA8QhgAtg7AWIAAmrIDFAwQAVAMARAPQAnAgAoAdQBFAxAZAAQAIAABCgMQBBgNAWAAQApAAAcAPQAQAIAbAZQA0AvBKAAQA8AAAYgLQATgJAWgIIBfAXIAABdQg1AUgqATQiAA6AAA0QAAAVAUAHQANAFAZAAQA+AABLgjIAcgMIAACyIgZgFQgwgLgjAAQgvAAgSAKQgZAOAAApQAAAyAiARQAVAMA8AaQAaAQA0AjIAFADIAABhIhkg0QjQhtgbAAQgaAAgRAUQgPASAAAYQAAA9BgAyQAzAaBTAfICYBIIALAEIAAIIQgMgMgLgOQgyg/g1h5QhJipgJgSQgwhcg5gbIAAAeQAOAjA7B2QAzBuAGA5IgkggQgVgRgNgaIgFAAQAjBOAZArQATAgAWAeQgUgIgLAAQglAAgSAZQgPAVAAAiQAABZBkBaIAPAAIAAgjQgNgTgUgnQgbgyAAgOQAAgeApgJQARgEAgAAQAbAXBDA3IATAQIAAErQg6gcgMAAQgCAAgMAIQgMAJgCADQgTgJgagkQgTgZgkAAQgSAAgHAKQgFAIAAAOQAAASAvAqQAYAUAYASQgDAKgPAKQgMAJAAAIQAAAHCjCPIAAExQgZgYgggpQhMhhgKAAQgNAAgMAUQgKASAAAOQAAAfAZAcQAeAiAFAPIgWAAQgKAAgdgHQgcgJgGgEIgZAAIgCAHQgDAGAAAHQAAATAaATQAsAgAFAFIAAAeQgyAAgPgFQAKAhAsAdQAaARA8AkQAzAjAqAWIAAIBIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#004D07","#006B04","#1FAD24","#41FF67","#39E95A","#015904","#001C0A"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-43.7,-120.2,0,-43.7,-120.2,324.7).s().p("AgBADIgBgFIAFAFg");
	this.shape_1.setTransform(84.725,146.2375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号の前の紙の白みぎ, new cjs.Rectangle(0,0,102.8,352), null);


(lib.緑作品２号の前の紙のひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-34.3,-37,0,-34.3,-37,272.2).s().p("AoBKgIBwASQAOAgAmBfQA0B2AdAAQANAAAHgUQAFgOAAgLQAAgfgMgOQgWgZgLgZQgHgPgIggIgNguIBIAKIAnAHIA6B8QA9B1AkAAQAIAAAOgPQAPgQAAgJQAAgDgshDQgyhJgTgnQBaAaA+AkIALAAQAHAWANAfQAmBXAiAAQAPAAAHgPQAFgLAAgGQAAgLgrg6QgegngVgYQgLgcgigQIhfggQg6gUgSgqQgJgUgDgEQgIgJgTAAQgGAAgjAXQgkAWgUAAQgYAAgdgKQgogOAAgXQAAgUAhgjQAggiAAgdIAAgZQgEgPgXAAQgpAAgaAWIg9A/QgRASgXAOIAAmBQAzAlBwApQB8AuArAsQAzA0BbCOQBVB0BcAAQAUAAAFgFQAFgFAAgUQAAgqgjglQgTgUg6goQg2gngXgZQgjgoAAgxQAEgrABgFIA2AAQAkATA3AkIBPA3IAtAAQAAgFADgGQACgIAAgGQAAgnglgmQgpgkgHgMQgPgbgugWQgqgTgugHQhvgDhAgGQh1gKgSguIAAg3QAdAHAWANQAQAKAXAAQAPAAAKgKQAKgJAAgQQAAgehLg7QhQhBg8AAQg2AAgkAgIgKAJIAAlGQBeAEBFArQA3AhA3BGQBLBhAGAGQAvAvA2AAQATAAAGgFQAKgHAAgUQAAhFhQhLIg3gwQgZgYAAgMQAAgLAFgEQAGgFARAAQAYAABLAjQBKAjArAAQBBAAAAgjQAAgQhagwQhig1gQgSQgggmgmhJIg8hyQgcADgFAGQgCACAAAYQAAAkAFBKQgFA3g3AAQgqAAg1gQQg7gUgkgJIgZAAIAAj3QAYgXAfgUQAFAFAfA0QAjAwAbAAQAGAAAGgCQAGgDAEAAQgCg9ACguQAEhYAsAAQA7AAA6BIQArA2AbBFQAaBBAuA9QAuA9A9AwIAyAAIAAhVQgSgwg8h5QglhKAAg0QAAhQBshEIBKgvQAhgZAAgXQAAgXgUgYQgVgZgaAAQgoAAhZAoQhVApgNAEIgyAAIAAgjQAdgdBEgxIBchDIAAhGIhGAAQgXADhaA0QhXAygaAAQgHAAgFgDQgGgCgFAAQAFggApguQAngrAAgiQAAgcgFgHQgHgKgeAAQgZAAiAA8QhgAtg7AWIAAmrIDFAwQAVAMARAPQAnAgAoAdQBFAxAZAAQAIAABCgMQBBgNAWAAQApAAAcAPQAQAIAbAZQA0AvBKAAQA8AAAYgLQATgJAWgIIBfAXIAABdQg1AUgqATQiAA6AAA0QAAAVAUAHQANAFAZAAQA+AABLgjIAcgMIAACyIgZgFQgwgLgjAAQgvAAgSAKQgZAOAAApQAAAyAiARQAVAMA8AaQAaAQA0AjIAFADIAABhIhkg0QjQhtgbAAQgaAAgRAUQgPASAAAYQAAA9BgAyQAzAaBTAfICYBIIALAEIAAIIQgMgMgLgOQgyg/g1h5QhJipgJgSQgwhcg5gbIAAAeQAOAjA7B2QAzBuAGA5IgkggQgVgRgNgaIgFAAQAjBOAZArQATAgAWAeQgUgIgLAAQglAAgSAZQgPAVAAAiQAABZBkBaIAPAAIAAgjQgNgTgUgnQgbgyAAgOQAAgeApgJQARgEAgAAQAbAXBDA3IATAQIAAErQg6gcgMAAQgCAAgMAIQgMAJgCADQgTgJgagkQgTgZgkAAQgSAAgHAKQgFAIAAAOQAAASAvAqQAYAUAYASQgDAKgPAKQgMAJAAAIQAAAHCjCPIAAExQgZgYgggpQhMhhgKAAQgNAAgMAUQgKASAAAOQAAAfAZAcQAeAiAFAPIgWAAQgKAAgdgHQgcgJgGgEIgZAAIgCAHQgDAGAAAHQAAATAaATQAsAgAFAFIAAAeQgyAAgPgFQAKAhAsAdQAaARA8AkQAzAjAqAWIAAIBIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#004D07","#006B04","#1FAD24","#41FF67","#39E95A","#015904","#001C0A"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-43.7,-120.2,0,-43.7,-120.2,324.7).s().p("AgBADIgBgFIAFAFg");
	this.shape_1.setTransform(84.725,146.2375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号の前の紙のひだり, new cjs.Rectangle(0,0,102.8,352), null);


(lib.緑作品２号の前の紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#004D07","#006B04","#1FAD24","#41FF67","#39E95A","#015904","#001C0A"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-10.3,-150,0,-10.3,-150,324.7).s().p("AoBKgIBwASQAOAgAmBfQA0B2AdAAQANAAAHgUQAFgOAAgLQAAgfgMgOQgWgZgLgZQgHgPgIggIgNguIBIAKIAnAHIA6B8QA9B1AkAAQAIAAAOgPQAPgQAAgJQAAgDgshDQgyhJgTgnQBaAaA+AkIALAAQAHAWANAfQAmBXAiAAQAPAAAHgPQAFgLAAgGQAAgLgrg6QgegngVgYQgLgcgigQIhfggQg6gUgSgqQgJgUgDgEQgIgJgTAAQgGAAgjAXQgkAWgUAAQgYAAgdgKQgogOAAgXQAAgUAhgjQAggiAAgdIAAgZQgEgPgXAAQgpAAgaAWIg9A/QgRASgXAOIAAmBQAzAlBwApQB8AuArAsQAzA0BbCOQBVB0BcAAQAUAAAFgFQAFgFAAgUQAAgqgjglQgTgUg6goQg2gngXgZQgjgoAAgxQAEgrABgFIA2AAQAkATA3AkIBPA3IAtAAQAAgFADgGQACgIAAgGQAAgnglgmQgpgkgHgMQgPgbgugWQgqgTgugHQhvgDhAgGQh1gKgSguIAAg3QAdAHAWANQAQAKAXAAQAPAAAKgKQAKgJAAgQQAAgehLg7QhQhBg8AAQg2AAgkAgIgKAJIAAlGQBeAEBFArQA3AhA3BGQBLBhAGAGQAvAvA2AAQATAAAGgFQAKgHAAgUQAAhFhQhLIg3gwQgZgYAAgMQAAgLAFgEQAGgFARAAQAYAABLAjQBKAjArAAQBBAAAAgjQAAgQhagwQhig1gQgSQgggmgmhJIg8hyQgcADgFAGQgCACAAAYQAAAkAFBKQgFA3g3AAQgqAAg1gQQg7gUgkgJIgZAAIAAj3QAYgXAfgUQAFAFAfA0QAjAwAbAAQAGAAAGgCQAGgDAEAAQgCg9ACguQAEhYAsAAQA7AAA6BIQArA2AbBFQAaBBAuA9QAuA9A9AwIAyAAIAAhVQgSgwg8h5QglhKAAg0QAAhQBshEIBKgvQAhgZAAgXQAAgXgUgYQgVgZgaAAQgoAAhZAoQhVApgNAEIgyAAIAAgjQAdgdBEgxIBchDIAAhGIhGAAQgXADhaA0QhXAygaAAQgHAAgFgDQgGgCgFAAQAFggApguQAngrAAgiQAAgcgFgHQgHgKgeAAQgZAAiAA8QhgAtg7AWIAAmrIDFAwQAVAMARAPQAnAgAoAdQBFAxAZAAQAIAABCgMQBBgNAWAAQApAAAcAPQAQAIAbAZQA0AvBKAAQA8AAAYgLQATgJAWgIIBfAXIAABdQg1AUgqATQiAA6AAA0QAAAVAUAHQANAFAZAAQA+AABLgjIAcgMIAACyIgZgFQgwgLgjAAQgvAAgSAKQgZAOAAApQAAAyAiARQAVAMA8AaQAaAQA0AjIAFADIAABhIhkg0QjQhtgbAAQgaAAgRAUQgPASAAAYQAAA9BgAyQAzAaBTAfICYBIIALAEIAAIIQgMgMgLgOQgyg/g1h5QhJipgJgSQgwhcg5gbIAAAeQAOAjA7B2QAzBuAGA5IgkggQgVgRgNgaIgFAAQAjBOAZArQATAgAWAeQgUgIgLAAQglAAgSAZQgPAVAAAiQAABZBkBaIAPAAIAAgjQgNgTgUgnQgbgyAAgOQAAgeApgJQARgEAgAAQAbAXBDA3IATAQIAAErQg6gcgMAAQgCAAgMAIQgMAJgCADQgTgJgagkQgTgZgkAAQgSAAgHAKQgFAIAAAOQAAASAvAqQAYAUAYASQgDAKgPAKQgMAJAAAIQAAAHCjCPIAAExQgZgYgggpQhMhhgKAAQgNAAgMAUQgKASAAAOQAAAfAZAcQAeAiAFAPIgWAAQgKAAgdgHQgcgJgGgEIgZAAIgCAHQgDAGAAAHQAAATAaATQAsAgAFAFIAAAeQgyAAgPgFQAKAhAsAdQAaARA8AkQAzAjAqAWIAAIBIwDC0gAFLkmIAAgFIAFAFg");
	this.shape.setTransform(51.375,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号の前の紙, new cjs.Rectangle(0,0,102.8,352), null);


(lib.後紙緑の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#6CC979","#00B436","#005F12","#009135"],[0.333,0.541,0.855,0.988],-181.8,-111.9,0,-181.8,-111.9,443).s().p("An54DIPwCqIADAAMAAAApzIvzDqg");
	this.shape.setTransform(49.8,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#6CC979","#00B436","#005F12","#009135"],[0.02,0.408,0.925,0.988],215.8,-79.9,0,206.7,-79.9,466.5).s().p("AnuUVIAEgBIgbAGMAAAgpzIQLiqMAAAAwHg");
	this.shape_1.setTransform(152.225,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙緑の白, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.後紙緑 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#6CC979","#00B436","#005F12","#009135"],[0.067,0.333,0.541,0.855,0.988],-2.5,97,0,-2.5,97,301).s().p("AALUVIAFgBIwPDwMAAAgwHIPxCqIQOiqMAAAAwHg");
	this.shape.setTransform(101.575,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙緑, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.緑作品１の前パーツの白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],26.6,-72,0,26.6,-72,287.1).s().p("AoBQxIFAiTIDdBfIhFilIBPglIDPCHIivlzIg4CSIhWhaIgiCAIAVAdIg8AXIhGiBIgECZIgoAXIhGhxIgDAAIgRCFIg/AbIgyhQIgrCmIgIAAIAAjhIBygpIhyhEIAAggIByhXIDIAoIhnhaIDZgDIjjhNIjJCAIAAhCIBohEIhohxIAAj7IB2EwIAgiDIBtgDIAQANICRCpIgujAIDbCWIhYiuIk2i2IgpAGIAihZIhoAbIAdhpIhxBGIAAhcIDaiIIDpANIAAgDIinhKICuhCIgbhrICiAbIiviJIDAADIiwhaIB+icIkeDVIBEC/IAAAAIlWDPIAAhwIB2hFIh2gyIAAhNICohdIiog/IAAg5IA1gbICtBmIhiiLIBMgoIjMiaIAAhUIBAgwIAYA1IBWgaIAlBaIA1gsIA8BNIBlgqIB9CFIgkjhIADgVIiwBOIhDhdIglAcIgrhVIhQAsIghhNIhRA4IAAjZIBYgdIAkBGIBUgYIArBaIBTghIAOB1IBJgYIBkAzIgoiJIhWAZIgihjIhQAnIgbhmIhlApIgihVIh3A1IAAjoIE/BNIDkCjICihDIBDAQIAzBhIBXg/IBxAbIAABPIhUgCIgKBaIhggKIgEBaIhGgKIgQA4IgygKIhPCkICYgMIgPhnQA3grBNgGIAAhDIBkAEIgEhJIAsAAIAACaIhAACIAABaIhNADIgGBXIhDgHIgPAqIhOgVIhmCWIDEgmIgCg3QA7guBIgFIgDg1IA5gDIAegeIAABYIjICeIDIBdIAABXIiaA5ICaBSIAABsIkEiuIiaCNIAsA1IjbDBIjPgbICqBoIiFAhIBrAQIgBAEIAeB0IA2imICHAeIgahkIBChQIBDAlIADhrIBahqIAbB+IBdguIByBgIAACKIhhhHIhDB+IgahJIgbBkIgrhQIgBBaIguh/IhTCqIAmATIhDCkICohwID7CDIAADVIiMh3IAaCFIgEAEIjUjqIBeENIgEABIinhXIEgFDIgfCNICLgTIALAMIAALoIwDC0g");
	this.shape.setTransform(51.375,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１の前パーツの白みぎ, new cjs.Rectangle(0,0,102.8,352), null);


(lib.緑作品１の前パーツの白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-37.3,-50,0,-37.3,-50,303.2).s().p("AoBQxIFAiTIDdBfIhFilIBPglIDPCHIivlzIg4CSIhWhaIgiCAIAVAdIg8AXIhGiBIgECZIgoAXIhGhxIgDAAIgRCFIg/AbIgyhQIgrCmIgIAAIAAjhIBygpIhyhEIAAggIByhXIDIAoIhnhaIDZgDIjjhNIjJCAIAAhCIBohEIhohxIAAj7IB2EwIAgiDIBtgDIAQANICRCpIgujAIDbCWIhYiuIk2i2IgpAGIAihZIhoAbIAdhpIhxBGIAAhcIDaiIIDpANIAAgDIinhKICuhCIgbhrICiAbIiviJIDAADIiwhaIB+icIkeDVIBEC/IAAAAIlWDPIAAhwIB2hFIh2gyIAAhNICohdIiog/IAAg5IA1gbICtBmIhiiLIBMgoIjMiaIAAhUIBAgwIAYA1IBWgaIAlBaIA1gsIA8BNIBlgqIB9CFIgkjhIADgVIiwBOIhDhdIglAcIgrhVIhQAsIghhNIhRA4IAAjZIBYgdIAkBGIBUgYIArBaIBTghIAOB1IBJgYIBkAzIgoiJIhWAZIgihjIhQAnIgbhmIhlApIgihVIh3A1IAAjoIE/BNIDkCjICihDIBDAQIAzBhIBXg/IBxAbIAABPIhUgCIgKBaIhggKIgEBaIhGgKIgQA4IgygKIhPCkICYgMIgPhnQA3grBNgGIAAhDIBkAEIgEhJIAsAAIAACaIhAACIAABaIhNADIgGBXIhDgHIgPAqIhOgVIhmCWIDEgmIgCg3QA7guBIgFIgDg1IA5gDIAegeIAABYIjICeIDIBdIAABXIiaA5ICaBSIAABsIkEiuIiaCNIAsA1IjbDBIjPgbICqBoIiFAhIBrAQIgBAEIAeB0IA2imICHAeIgahkIBChQIBDAlIADhrIBahqIAbB+IBdguIByBgIAACKIhhhHIhDB+IgahJIgbBkIgrhQIgBBaIguh/IhTCqIAmATIhDCkICohwID7CDIAADVIiMh3IAaCFIgEAEIjUjqIBeENIgEABIinhXIEgFDIgfCNICLgTIALAMIAALoIwDC0g");
	this.shape.setTransform(51.375,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１の前パーツの白ひだり, new cjs.Rectangle(0,0,102.8,352), null);


(lib.緑作品１の前パーツ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#004D07","#006B04","#1FAD24","#54FF76","#49E967","#015904","#001C0A"],[0.086,0.278,0.573,0.729,0.824,0.957,1],-10.3,-150,0,-10.3,-150,324.7).s().p("AoBQxIFAiTIDdBfIhFilIBPglIDPCHIivlzIg4CSIhWhaIgiCAIAVAdIg8AXIhGiBIgECZIgoAXIhGhxIgDAAIgRCFIg/AbIgyhQIgrCmIgIAAIAAjhIBygpIhyhEIAAggIByhXIDIAoIhnhaIDZgDIjjhNIjJCAIAAhCIBohEIhohxIAAj7IB2EwIAgiDIBtgDIAQANICRCpIgujAIDbCWIhYiuIk2i2IgpAGIAihZIhoAbIAdhpIhxBGIAAhcIDaiIIDpANIAAgDIinhKICuhCIgbhrICiAbIiviJIDAADIiwhaIB+icIkeDVIBEC/IAAAAIlWDPIAAhwIB2hFIh2gyIAAhNICohdIiog/IAAg5IA1gbICtBmIhiiLIBMgoIjMiaIAAhUIBAgwIAYA1IBWgaIAlBaIA1gsIA8BNIBlgqIB9CFIgkjhIADgVIiwBOIhDhdIglAcIgrhVIhQAsIghhNIhRA4IAAjZIBYgdIAkBGIBUgYIArBaIBTghIAOB1IBJgYIBkAzIgoiJIhWAZIgihjIhQAnIgbhmIhlApIgihVIh3A1IAAjoIE/BNIDkCjICihDIBDAQIAzBhIBXg/IBxAbIAABPIhUgCIgKBaIhggKIgEBaIhGgKIgQA4IgygKIhPCkICYgMIgPhnQA3grBNgGIAAhDIBkAEIgEhJIAsAAIAACaIhAACIAABaIhNADIgGBXIhDgHIgPAqIhOgVIhmCWIDEgmIgCg3QA7guBIgFIgDg1IA5gDIAegeIAABYIjICeIDIBdIAABXIiaA5ICaBSIAABsIkEiuIiaCNIAsA1IjbDBIjPgbICqBoIiFAhIBrAQIgBAEIAeB0IA2imICHAeIgahkIBChQIBDAlIADhrIBahqIAbB+IBdguIByBgIAACKIhhhHIhDB+IgahJIgbBkIgrhQIgBBaIguh/IhTCqIAmATIhDCkICohwID7CDIAADVIiMh3IAaCFIgEAEIjUjqIBeENIgEABIinhXIEgFDIgfCNICLgTIALAMIAALoIwDC0g");
	this.shape.setTransform(51.375,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１の前パーツ, new cjs.Rectangle(0,0,102.8,352), null);


(lib.テープカッター = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("AGPprQAHgBAGAAQBZAAA/CkQA+ClAADoQAADng+CkQgyCEhDAaIAAAAQAAAAAAABQgNAEgNACImuBiIhiAWQgTgggRgrQgCgGgCgGQgBgBAAgBQgBgDgBgDQgRgvgLg0IBCgNQgthWgviVIBoAFAD5mlQAGgRAHgSQAAgBABgDIAugBAD5mlQAcgkAggEQAAAAACAAQADAAADAAQBAAAAtB2QAlBjAGCGQABAXAAAXQAAACAAADQAAAVgBAVQAAAAAAAAQgFCLgmBmQgtB2hAAAQgBAAgBAAIgBAAADJADQgCgeAAggQAAgDAAgCQAAgBAAAAQAAheALhTQAFglAHgiQAKg5ARgzAGehAQAAAWgCAWQgFA+gSAwQgXBAgiAAQgjAAgXhAQgPgpgGgzQgEgdAAghQAAhaAZhAQAXhAAjAAQAiAAAXBAQASAvAFBAQACAUAAAXgAEHnMQA5iTBPgMAD5EuQgQgygLg5QgHgjgFglQgHg2gCg7QAAgEAAgDAEIFVQgCgDAAgCQgHgQgGgSAEIFVIAyABQgjgCgegmAgRpoIAxAAQBIATA2CMIBpgDAgRpoQAMgEANAAQAMAAAMAEIFvgDAgpBHQgEgfgCgiQAAgDAAgDQgCgcAAgfQAAinAth1QAihdAvgUIBRgBAjKAiQgDgsAAgxQAAjoA+ilQA2iMBIgUAoyIAQg/iNAAjZIAHAAIGcAWApqCTIAiglIAGAAIF5ADIAGAEQAAgDgBgDICbgoIDtg9AjJBxIAFgCQgEglgCgoICRgcAgjH9QgCgEgBgDIAAgBQAAgBAAAAQgRgxgMgvQgchzAGhmIgLgDAjICcIgBAAIgFAUACeFRIg3AFQgQAAgPgHQgrgWghhZQgahEgLhVAjMB4IADAkAjDB1IBfBDApCBuIF4hMAgHJcQgBgDgBgCQgPgrgLgvIBvgkIDYhFQgPgcgNgjAiUIUIBlgbAn3JFQgggUgPgOQgOgPACgUIGAhVQgbh6gBiBAiTIWIlkAvIGMAoAgoAAIDxADACeFRQglBggtAoACeFRIBqAE");
	this.shape.setTransform(62.6,62.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,0,0,0.698)").s().p("AksDrIFjgvIAEAMQARArATAggAlbDJQgOgPACgUIF/hVQALA0ARAvIACAGIgCgGQgRgvgLg0IBCgNQgthVguiVIBnAFIALADIgBAlQAABWAXBdQALAvASAxIAAABIgJAEIhlAbIABACIljAvQgggUgPgOgAA3C8IAAAAgACkCcIAAgBIAAgBQgSgxgLgvQgXhdAAhWIABglIgLgDIhfhDIgBgGICbgoQALBVAaBEQAhBZAsAWQAPAHAQAAIA3gFQglBfgtAoIhwAkIgDgHg");
	this.shape_1.setTransform(42.3379,96.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,102,51,0.6)").s().p("AhQgYICQgcIAKAAQADAiAEAeIiaApQgEgmgDgng");
	this.shape_2.setTransform(50.35,67.9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(255,255,51,0.298)").s().p("Ai+AkIF2hKQADAmAEAmIgFABg");
	this.shape_3.setTransform(23.85,69.375);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF0000").s().p("ACbAgIAPgUIgLgDIgBAAIgDgjIADAjIgFAUImbgWIAAgHIAigkIAGAAIF4ADIAGAEIBfBCgACeAJg");
	this.shape_4.setTransform(26.625,76.725);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(255,0,0,0.6)").s().p("AkTIgIgEgMIAAgCIBlgbIAJgEIAAABIACAHQALAvAPArIhiAWQgTgggRgrgAlRg9QAAjoA+ikQA2iNBIgUIAyAAQBIAUA1CLIhQACQgvATgjBdQgtB2AACmQAAAfACAdIAAAFIgKAAIiRAcQgDgsAAgxgAEYgWQABgVAAgXIA5AAIAAAFIgBAqIAAABg");
	this.shape_5.setTransform(75.8,62.225);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.lf(["#FFFFFF","#FB0306","#000000"],[0,0.518,1],-150.3,32.8,-150.3,-33.4).s().p("Ag5CbQgPgpgFgzQgEgeAAghQAAhZAYhAQAYhBAhAAQAiAAAYBBQASAvAEBAQACAVAAAVQAAAXgCAVQgEA+gSAxQgYBAgiAAQghAAgYhAg");
	this.shape_6.setTransform(95.75,55.55);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(255,0,0,0.8)").s().p("AhcGaIBoAEQAOAjAPAcIjXBFQAtgoAlhggABAGfIgBAAQgkgCgbgmQgRgygLg5QgHgjgFglQgHg2gDg7IAAgHQgBgfAAggIAAgFIAAgBQABhdAKhSQAFgmAHgiQALg5ARgyQAagkAfgEIADAAIAGgBQA/AAAtB2QAmBjAGCGIABAtIg5AAQAAgVgBgVQgEg/gTgwQgXhAgiAAQgjAAgYBAQgWBAAABZQgBAhADAeQAFAzAPApQAYBAAjAAQAiAAAXhAQATgwAEg/IA5AEQgFCLgnBmQgtB2g/AAIgCAAgAjaofIFugCQhPALg5CUIhoACQg2iLhIgUg");
	this.shape_7.setTransform(87.7,54.725);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("rgba(255,153,51,0.6)").s().p("AghGKQgsgWgihZQgahEgLhVIDtg9IjtA9QgEgfgCgiIAAgGQgCgdAAgeQAAimAth2QAjhdAvgTIBQgCIBpgCIgBAEIgMAjQgRAygLA5QgHAigFAmQgKBSgBBeIAAABIAAAFQAAAfACAfIjxgDIDxADIAAAHQACA7AHA2QAFAlAHAjQALA5ARAyIAMAiIACAFIhqgEIg2AFQgQAAgOgHgABeA+g");
	this.shape_8.setTransform(73.275,56.125);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("rgba(255,0,0,0.498)").s().p("AgjIHIBvgjIDYhFQgPgcgOgjIAzABIABAAIACAAQA/AAAth2QAnhmAFiLIAAAAIABgqIAAgFIgBguQgGiGgmhjQgth2g/AAIgGABIgDAAIgtABQA5iUBPgMIAOgBQBYABA/CjQA+ClAADoQAADng+CkQgzCEhCAaIAAAAIgaAHImuBhQgPgqgLgwgApxClIAHAAIGcAWQABCBAbB6ImABVQg/iOAAjYgAiyG2Qgbh6gBiBIAGgUIAAAAIALADIgPAUQAwCVAsBWIhCANIAAAAgAjOC7IAAAAg");
	this.shape_9.setTransform(62.6,60.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープカッター, new cjs.Rectangle(-1,-1,127.2,126.1), null);


(lib.テープ３おもて = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#333333").ss(0.3,1,1).p("AAIiuIgPFd");
	this.shape.setTransform(43.5,17.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(0.1,1,1).p("AjUBDQgPALAPAKQgQAIAQAMQgGADgBAEQgBABABACQAAAFAHAFQgPAKAPALQgSAJAYAPIGcAAIAAAEADdiwImxAAQgPALAPAKQgQAIAQAMQgGADgBAEQgCAGAJAHIAAAAAjUg2QgJgIACgGQABgEAGgDQgQgLAQgIQgPgLAPgKAjUBDQgJgIACgGQABgEAGgDQgQgLAQgIQgPgLAPgKQgJgGACgGQABgEAGgDQgQgMAQgIQgPgKAPgL");
	this.shape_1.setTransform(22.1375,17.675);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,153,0.498)").s().p("AjOCvIAAkhIgGAAIAAABQgJgIACgFQABgFAGgDQgQgLAQgIQgPgKAPgLIGxAAIgPFdg");
	this.shape_2.setTransform(22.1375,17.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(255,255,153,0.698)").s().p("AABB4QgOgKAOgKQgGgGAAgFIAAgDQABgEAFgDQgPgLAPgIQgOgLAOgKIACAAIgCgBQgIgHACgGQABgEAFgDQgPgMAPgHQgOgKAOgKQgIgIACgGQABgEAFgDQgPgLAPgIQgOgLAOgKIACAAIgCgBQgIgHACgGQABgEAFgDQgPgMAPgIQgOgKAOgKIAAgBIAGAAIAAEhQgXgPARgKg");
	this.shape_3.setTransform(0.7375,20.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ３おもて, new cjs.Rectangle(-1,-1,46.3,37.4), null);


(lib.テープ３うら = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#333333").ss(0.3,1,1).p("AAIiyIAAADIgOFdIgBAF");
	this.shape.setTransform(0.775,17.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#333333").ss(0.1,1,1).p("AgDAAQAIgHgCgGQgBgEgFgDQAPgLgPgIQAOgLgOgKQAIgHgCgGQgBgEgFgDQAPgMgPgIQAOgKgOgLAgDAAQAOALgOAKQAPAIgPAMQAFADABAEQACAGgIAHQAOAKgOALQAPAIgPALQAFADABAEQACAGgIAI");
	this.shape_1.setTransform(45.6875,12.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,153,0.498)").s().p("AjlCvIAPldIG0AAQAPALgPAKQAQAIgQAMQAGACABAFQACAFgJAIQAPAKgPAKQAQAJgQALQAGADABAEQACAGgJAIIgCAAIACAAQAPAKgPALQAQAIgQALQAGAEABADQACAGgJAHQAPAKgPALQAQAHgQAMQAGADABAEQACAGgJAHIgCABIACAAQAPAKgPALQAQAIgQAMQAGACABAFIAAACQAAAFgHAGQAPAKgPAKQASAKgYAPg");
	this.shape_2.setTransform(23.0625,17.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ３うら, new cjs.Rectangle(-1,-1,48.1,37.7), null);


(lib.テープ３ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(0.1,1,1).p("AGvhxQAJgIgCgGQgBgEgGgDQAQgLgQgIQAPgLgagKIgPAAIsiAAIghAAQgPAKAPALQgQAIAQALQgGADgBAEQgCAGAJAIQgPAKAPAKQgQAIAQAMQgGADgBAEQAAABAAABIABADQAAAEAGAFQgPAKAPALQgQAIAQALQgGADgBAEQgCAFAJAIQgPAKAPAKQgQAIAQAMQgGADgBAEQgCAGAJAHQgGAFgBAFIAAABQAAAFAHAGQgQAIAQALQgGADgBAEQAAACAAABQAAAFAHAGQgPAKAPAKQgSAKAZAPINQAAQAYgPgSgKQAPgKgPgKQAHgGAAgFQABgBgBgCQgBgEgGgDQAQgLgQgIQAIgGAAgFIAAgBQgBgFgHgFQAJgHgCgGQgBgEgGgDQAQgMgQgIQAPgKgPgKQAJgIgCgFQgBgEgGgDQAQgLgQgIQAIgGAAgFIAAgBQgBgFgHgFQAJgHgCgGQgBgEgGgDQAQgMgQgIQAPgKgPgKg");
	this.shape.setTransform(44.7,17.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,204,0.498)").s().p("AmnCvQgZgPASgJQgPgLAPgKQgHgFAAgGIAAgDQABgDAGgEQgPgLAPgIQgIgGAAgFIAAAAQACgFAGgFQgJgIACgGQABgEAGgDQgPgLAPgJQgPgKAPgKQgJgIACgEQABgFAGgCQgPgMAPgIQgPgKAPgLQgGgFAAgEIgBgDIAAgCQABgEAGgDQgPgLAPgIQgPgLAPgKQgJgIACgGQABgEAGgDQgPgLAPgIQgPgKAPgLIAhAAIMhAAIAQAAQAaALgPAKQAQAIgQALQAGADABAEQACAGgJAIQAPAKgPALQAQAIgQALQAGADABAEQACAGgJAHQAGAGACAEIAAABQgBAGgHAFQAQAIgQAMQAGACABAFQACAEgJAIQAPAKgPAKQAQAJgQALQAGADABAEQACAGgJAIQAGAFACAFIAAAAQgBAFgHAGQAQAIgQALQAGAEABADIAAADQAAAGgHAFQAPAKgPALQASAJgZAPg");
	this.shape_1.setTransform(44.7,17.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(255,255,0,0.537)").s().p("AmQABIAAgBIMhAAIAAABg");
	this.shape_2.setTransform(45,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ３, new cjs.Rectangle(-0.2,-0.8,89.8,37), null);


(lib.テープ２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AA3g7IAAB3IhtAAIAAh3g");
	this.shape.setTransform(5.525,6.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFF23A","#D3C930"],[0,0.553],0,0,0,0,0,8.2).s().p("Ag2A8IAAh3IBtAAIAAB3g");
	this.shape_1.setTransform(5.525,6.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ２, new cjs.Rectangle(-1,-1,13.1,14.1), null);


(lib.テーブル暗い = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#858585","#000000"],[0,1],5.5,429.5,0,5.5,429.5,391.3).s().p("Eg2NAZHMAAAgyNMBsbAAAMAAAAyNg");
	this.shape.setTransform(346.975,-75.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テーブル暗い, new cjs.Rectangle(0,-236.4,694,321.4), null);


(lib.テーブル２明るい = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#000000"],[0,1],46,196.9,0,46,196.9,263.7).s().p("Eg2NAZHMAAAgyNMBsbAAAMAAAAyNg");
	this.shape.setTransform(346.975,-75.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テーブル２明るい, new cjs.Rectangle(0,-236.4,694,321.4), null);


(lib.テーブル２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#858585","#000000"],[0,1],59.5,235.5,0,59.5,235.5,391.3).s().p("Eg2NAZHMAAAgyNMBsbAAAMAAAAyNg");
	this.shape.setTransform(346.975,-75.725);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テーブル２, new cjs.Rectangle(0,-236.4,694,321.4), null);


(lib.テーブル暗い_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("EA1WAAAMhqrAAA");
	this.shape.setTransform(324.7156,63,1.4452,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#0B0B0B","#000000"],[0.004,1],1.3,-47.2,0.6,7.1).s().p("Eg1VABGIAAiLMBqrAAAIAACLg");
	this.shape_1.setTransform(324.7156,70,1.4452,1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#0B0B0B","#000000"],[0,1],1.3,-39.3,0.6,66.5).s().p("Eg1VAGGIAAsLMBqrAAAIAAMLg");
	this.shape_2.setTransform(324.7156,23.45,1.4452,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テーブル暗い_1, new cjs.Rectangle(-169.6,-15.6,988.7,92.6), null);


(lib.テーブル = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(1,1,1).p("EhPpgBwIAAAGMCe1AAAIAAAUIAeAAEBPMAAhIAABQ");
	this.shape.setTransform(348.025,73.725);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#C68F26","#A36919","#EB821C","#000000"],[0.035,0.286,0.592,1],-10.1,-344.7,0,-10.1,-344.7,633.9).s().p("EBPMAGbIAAgUIAAgFMie1AAAIAAscMCfTAAAIAAM1g");
	this.shape_1.setTransform(348.025,23.9);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#C4C6C5","#000000"],[0.035,0.855],4.5,-366.5,0,4.5,-366.5,741.9).s().p("EhPaAAtIAAhZMCe1AAAIAAAKIAABPg");
	this.shape_2.setTransform(346.55,80.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#C65813","#000000"],[0.035,1],-45.5,-60.5,0,-45.5,-60.5,593.6).s().p("EhPaABBIAAiBMCe1AAAIAAAUIAABtg");
	this.shape_3.setTransform(346.55,69.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テーブル, new cjs.Rectangle(-162.7,-17.2,1021.5,103.2), null);


(lib.前紙の部品黄２号の白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-28.2,-7,0,-28.2,-7,235.1).s().p("AoAPvIAJAAIFYhVIAAivIhQgMIAACnIkLAUIgGAAIAAgyIA6hYIADhdIBzgHIgFhmIirgkIAAiBIBHAPIAABEIBVAMIgCg/IB2AYIgBAGIAAAzIgBAEIBNAPIACgHIAJgBIgFgsIACgHIBUARIAAA8IAAAAIBIAPIAAg8IBsAVIgEA8IAFAAIA0AKIABg6IBSARIgFhFIAAAFIgHj4IhCgSIAAD1IgCAAIAAAAIhVgTIgDg/IAAgBIhLgSIAAAAIgBBAIhNgQIABgEIACg9IhMgSIgBAHIAAAAIABAxIgCAKIhbgUIABgCIgDg9IhXgaIgDBDIgBACIhcgUIgCAAIAAhHIAAAAIhRgXIAAg0IBJjmICyDzIhukUIHTF+ImcmtIEkBjIj6ikIEzAMIlxhGIFgkuIlRDMIBcjNIjMDsIAlk0Ih2FPIAClOIAsihIErBjIA6BqIAnhKIADACIAGAAIAAi3IhYgjIAABkIiPgxIAAhqIgCAAIhjgiIABBAIhDgZIABiBIFBBjIgCiCIilhBICyhVIknhJIAAB5IhZgTIAAldIByAcIAABrIBaAZIAEAAIAAhzIADAAIBXAcIAGAAIAABwIBKAXIADiNIirg4IgCAEIjQg6IAAjCICKAhIgHBbIBwAfIAGhfIB0AdIgGBXIBwAeIAGhaIBjAYIgHBhIBpAeIAFhlIBlAYIgGBkIBXAeIAFhtIChAnIAADiIhzhZIgiBkIi0igIg1BfIihiRICNEMIA8haIDSCdIAehQIBmBKIAACUIl7hwIgBDAIBnAjIAHhrIBMAZIAABuIBSAbIAAhrIBwAiIAACWIhkgYIgMBpIhdgYIAAh5IhAgQIgBADIAABxIgEAAIhngjIAABwIADAAICsAzIACAAIAABrIAGAAIBDAWIAFhdIBBAYIAAhOIA5ALIAACLIh6BLIB1BrIAFBCIlHhbIAChrIiOgmIAABvIBSAgIAAFdIhFgfIgWgFIgBADIAABWIAKAAICCAvIAKAAIAAlEIFHBlIAABiIj6hFIAAD4IBOAXIAAivIA/ARIgBBEIAtANIADAAIADg+IA7AVIAACbIiOA1ICODBIAADxInGhRIAABaIHGA6IAAA/ImEgRIg4gHIgDAAIAAB7IG/gfIAAJ/IwDC0g");
	this.shape.setTransform(51.25,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄２号の白ひだり, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.前紙の部品黄２号の白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],27.8,-80,0,27.8,-80,324.7).s().p("AoAPvIAJAAIFYhVIAAivIhQgMIAACnIkLAUIgGAAIAAgyIA6hYIADhdIBzgHIgFhmIirgkIAAiBIBHAPIAABEIBVAMIgCg/IB2AYIgBAGIAAAzIgBAEIBNAPIACgHIAJgBIgFgsIACgHIBUARIAAA8IAAAAIBIAPIAAg8IBsAVIgEA8IAFAAIA0AKIABg6IBSARIgFhFIAAAFIgHj4IhCgSIAAD1IgCAAIAAAAIhVgTIgDg/IAAgBIhLgSIAAAAIgBBAIhNgQIABgEIACg9IhMgSIgBAHIAAAAIABAxIgCAKIhbgUIABgCIgDg9IhXgaIgDBDIgBACIhcgUIgCAAIAAhHIAAAAIhRgXIAAg0IBJjmICyDzIhukUIHTF+ImcmtIEkBjIj6ikIEzAMIlxhGIFgkuIlRDMIBcjNIjMDsIAlk0Ih2FPIAClOIAsihIErBjIA6BqIAnhKIADACIAGAAIAAi3IhYgjIAABkIiPgxIAAhqIgCAAIhjgiIABBAIhDgZIABiBIFBBjIgCiCIilhBICyhVIknhJIAAB5IhZgTIAAldIByAcIAABrIBaAZIAEAAIAAhzIADAAIBXAcIAGAAIAABwIBKAXIADiNIirg4IgCAEIjQg6IAAjCICKAhIgHBbIBwAfIAGhfIB0AdIgGBXIBwAeIAGhaIBjAYIgHBhIBpAeIAFhlIBlAYIgGBkIBXAeIAFhtIChAnIAADiIhzhZIgiBkIi0igIg1BfIihiRICNEMIA8haIDSCdIAehQIBmBKIAACUIl7hwIgBDAIBnAjIAHhrIBMAZIAABuIBSAbIAAhrIBwAiIAACWIhkgYIgMBpIhdgYIAAh5IhAgQIgBADIAABxIgEAAIhngjIAABwIADAAICsAzIACAAIAABrIAGAAIBDAWIAFhdIBBAYIAAhOIA5ALIAACLIh6BLIB1BrIAFBCIlHhbIAChrIiOgmIAABvIBSAgIAAFdIhFgfIgWgFIgBADIAABWIAKAAICCAvIAKAAIAAlEIFHBlIAABiIj6hFIAAD4IBOAXIAAivIA/ARIgBBEIAtANIADAAIADg+IA7AVIAACbIiOA1ICODBIAADxInGhRIAABaIHGA6IAAA/ImEgRIg4gHIgDAAIAAB7IG/gfIAAJ/IwDC0g");
	this.shape.setTransform(51.25,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄２号の白みぎ, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.前紙の部品黄２号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#4D4C00","#6B6A00","#A19F1A","#FFFD3F","#AAB82E","#595301","#1C1B00"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-10.2,-150,0,-10.2,-150,324.7).s().p("AoAPvIAJAAIFYhVIAAivIhQgMIAACnIkLAUIgGAAIAAgyIA6hYIADhdIBzgHIgFhmIirgkIAAiBIBHAPIAABEIBVAMIgCg/IB2AYIgBAGIAAAzIgBAEIBNAPIACgHIAJgBIgFgsIACgHIBUARIAAA8IAAAAIBIAPIAAg8IBsAVIgEA8IAFAAIA0AKIABg6IBSARIgFhFIAAAFIgHj4IhCgSIAAD1IgCAAIAAAAIhVgTIgDg/IAAgBIhLgSIAAAAIgBBAIhNgQIABgEIACg9IhMgSIgBAHIAAAAIABAxIgCAKIhbgUIABgCIgDg9IhXgaIgDBDIgBACIhcgUIgCAAIAAhHIAAAAIhRgXIAAg0IBJjmICyDzIhukUIHTF+ImcmtIEkBjIj6ikIEzAMIlxhGIFgkuIlRDMIBcjNIjMDsIAlk0Ih2FPIAClOIAsihIErBjIA6BqIAnhKIADACIAGAAIAAi3IhYgjIAABkIiPgxIAAhqIgCAAIhjgiIABBAIhDgZIABiBIFBBjIgCiCIilhBICyhVIknhJIAAB5IhZgTIAAldIByAcIAABrIBaAZIAEAAIAAhzIADAAIBXAcIAGAAIAABwIBKAXIADiNIirg4IgCAEIjQg6IAAjCICKAhIgHBbIBwAfIAGhfIB0AdIgGBXIBwAeIAGhaIBjAYIgHBhIBpAeIAFhlIBlAYIgGBkIBXAeIAFhtIChAnIAADiIhzhZIgiBkIi0igIg1BfIihiRICNEMIA8haIDSCdIAehQIBmBKIAACUIl7hwIgBDAIBnAjIAHhrIBMAZIAABuIBSAbIAAhrIBwAiIAACWIhkgYIgMBpIhdgYIAAh5IhAgQIgBADIAABxIgEAAIhngjIAABwIADAAICsAzIACAAIAABrIAGAAIBDAWIAFhdIBBAYIAAhOIA5ALIAACLIh6BLIB1BrIAFBCIlHhbIAChrIiOgmIAABvIBSAgIAAFdIhFgfIgWgFIgBADIAABWIAKAAICCAvIAKAAIAAlEIFHBlIAABiIj6hFIAAD4IBOAXIAAivIA/ARIgBBEIAtANIADAAIADg+IA7AVIAACbIiOA1ICODBIAADxInGhRIAABaIHGA6IAAA/ImEgRIg4gHIgDAAIAAB7IG/gfIAAJ/IwDC0g");
	this.shape.setTransform(51.25,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄２号, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.後紙黄の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#D9D74F","#CDCC03","#6D6500","#918703"],[0.333,0.541,0.855,0.988],-158.7,-26.9,0,-158.7,-26.9,408.1).s().p("AoD4DIPwCqIAXAAMAAAApuIwHDvg");
	this.shape.setTransform(50.775,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#D9D74F","#CDCC03","#6D6500","#918703"],[0.333,0.541,0.855,0.988],162.9,-17.4,0,162.9,-17.4,405.7).s().p("An4UVIAEgBIgHABMAAAgpuIAAgEIP3imMAAAAwHg");
	this.shape_1.setTransform(153.2,153.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#D9D74F","#CDCC03","#6D6500","#918703"],[0.333,0.541,0.855,0.988],-68.8,58.4,0,-68.8,58.4,301).s().p("AgLACIAXgDIAAADg");
	this.shape_2.setTransform(101.25,16.8125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙黄の白, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.後紙黄 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D74F","#CDCC03","#6D6500","#918703"],[0.067,0.333,0.541,0.855,0.988],-2.5,97,0,-2.5,97,301).s().p("AALUVIAFgBIwPDwMAAAgwHIPxCqIQOiqMAAAAwHg");
	this.shape.setTransform(101.575,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙黄, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.前紙の部品黄１号の白左 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-39.8,-12.3,0,-39.8,-12.3,324.7).s().p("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");
	this.shape.setTransform(51.275,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#4D4C00","#6B6A00","#A19F1A","#FFFD3F","#AAB82E","#595301","#1C1B00"],[0.086,0.278,0.573,0.729,0.78,0.957,1],18.2,-92.1,0,18.2,-92.1,324.7).s().p("ACESBQAGABgCAEIgDACQgBAAAAgHgAiHyHIAAAAIABACIgBgCg");
	this.shape_1.setTransform(22.8,118.1966);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄１号の白左, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.前紙の部品黄１号の白右 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-3.1,-98.9,0,-3.1,-98.9,325.8).s().p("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");
	this.shape.setTransform(51.275,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#4D4C00","#6B6A00","#A19F1A","#FFFD3F","#AAB82E","#595301","#1C1B00"],[0.086,0.278,0.573,0.729,0.78,0.957,1],18.2,-92.1,0,18.2,-92.1,324.7).s().p("ACESBQAGABgCAEIgDACQgBAAAAgHgAiHyHIAAAAIABACIgBgCg");
	this.shape_1.setTransform(22.8,118.1966);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄１号の白右, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.前紙の部品黄１号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#4D4C00","#6B6A00","#A19F1A","#FFFD3F","#AAB82E","#595301","#1C1B00"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-10.2,-150,0,-10.2,-150,324.7).s().p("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");
	this.shape.setTransform(51.275,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品黄１号, new cjs.Rectangle(-0.2,0,103,352), null);


(lib.説明４下 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(1,1,1).p("AQHcVI/HBXIgNAAIAAiHIAAgEAwG9rMAAAA5LIAOAAIArABMAAAg4G");
	this.shape.setTransform(103.1,206.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(0.1,1,1).p("APnAlIAuACAPnAlIABBGIldgKQhuAAiYgbQgNgCgOgDQi2gkgvhEQgOgVgDgXAPqBrIgCAAAPqBrIArACQgFAAgDAAQgYAAgBAAQgFgBgFgBgAN1BbQgMgCgBAAQgTgBAgADgACMhnQA3A5BXAWQBeAXANABQCYAbBuAAIFcAKACGhsIAAAAIACAEQABABADAAIgGgFAiggXIAEgBIAIgEQAWgBA1gRIBSg+AwUBSQAPAIAwAEQAnACAkgCIE0gLQANAAA1gEQADAAACAAQGKgeAFgDQAFgEAFgBQAagBAzgqQA2gtAAggQAAgCAAgC");
	this.shape_1.setTransform(110.1,15.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-132.7,-274,0,-132.7,-274,1095.8).s().p("AwJArIfHhWIBMgDIAAAMMggTABRg");
	this.shape_2.setTransform(110.375,392.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-32.2,-280.4,0,-32.2,-280.4,1122.5).s().p("AgUACIAAgEIApABIAAAEg");
	this.shape_3.setTransform(3.525,382.85);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],69.7,-57.2,0,69.7,-57.2,820.1).s().p("AljcuIgOAAMAAAg5KIADgDQAiAJAdADIAXADQAnABAlgBICugFIBUgEIAHAAQDpgQBMgGIgUASQg0ArgaABQgEABgFAEQgFADgKAAQgVAIgKAAQgjABgqAHQgSADALAAIkzAMQglABgngBQgwgFgOgHMAAAA4Fg");
	this.shape_4.setTransform(36.975,198.75);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-22.4,133.9,0,-22.4,133.9,800.7).s().p("AMwBtIgYAAIgLgCIArACIgIAAgAKMBZIAMACQgggDAUABgAsrBQQAqgHAjgCQAKAAAVgHQAKgBAFgDQAFgEAEAAQAagBA0gsIAUgQQCzgPAVgDIADAAIACgBQADgDAEgBIABAAIgIAEIAIgEQAWgBA0gRIBTg+IB8AAIgOADIhpAWIAAAEQAAAgg3AtQg0AqgaABQgEABgFAEQgFADmKAeIgFAAIhCAEQgLgBASgCg");
	this.shape_5.setTransform(132.1949,15.425);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AwPchIAAgEMAAAg4FQAOAHAwAEQAnACAkgBIE0gMIBDgDIAEgBQGKgeAGgDQAFgEAEAAQAagBAzgsQA2gtAAggIAAgEIBoAAQACAYAOAUQAvBGC2AkIAbAFQCYAbBuAAIFdAKIACAAIAKABIAZABMAAAA4bIhMADI/HBXIgNABgAPs7PgAKP7ZQhuAAiYgbIgbgFQi2gkgvhGQgUgmAGgcIAOgDIABAAIAAABIACADQABABAAAAQAAAAABAAQAAAAABAAQAAAAABAAQA4A5BWAWIBrAaQCYAbBuAAIFcAKIABBGgAN57gIgMgBIgHgBIATACg");
	this.shape_6.setTransform(109.7,200.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.説明４下, new cjs.Rectangle(-1,3.5,216.6,394.2), null);


(lib.説明４上 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(1,1,1).p("AvvHgIAAgEIAAAAIAAgBIAAiHIAAqmMAgcgBfAQrm4MghTgAnIgENA");
	this.shape.setTransform(106.875,47.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(0.1,1,1).p("AQtgYQiYAUgIABQiiAMhVAEQgGAAgFABIhpAJQhqALgJAAQgVABg0AIQgcAFgSACQgQACgIAAQgmACgmAVQgHADgFADQgPACgHAKQgFABgBAAQgGABgIALQgGAMAAAMQAAAFABAFAwsh+IA9gNAAyCMQgFhsj2gmQiUgYjAAEQglAAgmACQgKAAgJABQgBAAgBABQgXABijAJQhGADhyAF");
	this.shape_1.setTransform(106.875,95.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0.2,194.1,0,0.2,194.1,820.1).s().p("AE4H5QAAgNAGgMQAIgLAGAAIAGgBQAHgLAPgCQAFgDAHgDQAmgVAmgBQAQgFAKgBIAsgDQA/gGCUgQIBSgIIALAAIDJgSIAuAAIAAA7IigAWQiiANhVAEIgLABIhpAJIhzALQgVABg0AIIguAHgAvvHCIAggFIATgBQBFgDBAABIi4AIgAwon4MAhTAAnIACgEIAAALMggcABeIAAKnIg9ANg");
	this.shape_2.setTransform(106.875,50.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,195,0,0,195,800.7).s().p("AASIPQgFhsj2gnQiUgYjAAEIhLACIgTABIgDABIi5AKQhAgBhFADIgTACIghAEIAAiHIAAqmMAgdgBfIAAAEIADAAIAAM4IgDAAIguAAIjJASIgLAAIhSAIQiUAQg/AGIgsAEQgLAAgPAFQgmACgmAUQgHADgFAEQgPABgHALIgHABQgFAAgIALQgGANAAAMIAAAAIgYACQgmACgmAVQgIADgEADQgPACgHAKIgHABQgFABgIALQgGAMAAAMIAAAKgAwQGCIAAgDQAJABgCACIgHAAg");
	this.shape_3.setTransform(110.1,57.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.説明４上, new cjs.Rectangle(-1,-1,215.8,112), null);


(lib.説明３ムービー上 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(1,1,1).p("AQXmXIARAAAvrG5IAAhAIAAr0MAgCgAcAwnGAIAAs4MAg+AAh");
	this.shape.setTransform(106.425,44.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(0.1,1,1).p("AFfAPQA8gLBfgSQA0gGAVAAQAIAABqgGIAXgBIBOgDIACAAIAAAAIACgBQACAAABAAIAJAAQBYAACugHAQkg6QAGgBAGAAAEpAZQhNAOAogJQgnAGhGAQQiGAdAEAcQgeg4lFgvQmKg6juAAQgKAAgJABQgUABgGAGAEEAeQAagFALAAQAWgEAggGQAFgCAFgCQAFgDAHgDQAfgNAgAAAF1AFQhVASgcAHAv5hsQgEAAgEAAQgKAAgKABQgUAAgGAG");
	this.shape_1.setTransform(107.85,92.65);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,196.2,0,0,196.2,798.7).s().p("AliGOQmLg6juAAIgTABQgUABgGAGIgGAAIAAhAIAAr0MAgCgAcIARAAIAAAAIAKAcIAAAAIAAMlIAAAVIgygCIjIAJIgJAAIgCAAIgDAAIgBAAIgBAAIhOAEIgWABIhzAGQgVAAg1AGQA1gGAVAAIBzgGIAWgBQiTAKhAADIgsACQgJAAgQAEQggAAgfANIhxAZQgnAGhFAQQiGAdADAcQgeg4lEgvgADvGmIAAAAgAFgGNIgMAGIgJAEIg3AKQgLAAgaAFIBxgZgAFgGNIAAAAgAMKFpIACAAIgFAAg");
	this.shape_2.setTransform(109.95,53.425);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,205.3,0,0,205.3,821.8).s().p("AwsGdIAAs5MAg+AAiMggCAAcIAAL0IgHgBIgUABQgUAAgHAHIgGAAgAQkl6IAJACIAAAag");
	this.shape_3.setTransform(106.9,41.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.説明３ムービー上, new cjs.Rectangle(-1,-1,217.1,105.6), null);


(lib.白画用紙説明用３下 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(1,1,1).p("AAAIbIAAw1");
	this.shape.setTransform(1.85,109.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(0.1,1,1).p("AGhA8QgWgDgQgJQjGgtg8gPQhJgUgwgbAmggFQAGADATACQAQADAPAAIBIABQApAAAQgCQASgCAOAAQAEAAAJgDQAEAAABgBQADgCACAAQAFAAAIgF");
	this.shape_1.setTransform(43.55,56.75);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#4A4A4A").ss(0.1,1,1).p("AEaA5IARAGAkqgOIAHAAICdgw");
	this.shape_2.setTransform(57.025,57.025);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,14,0,0,14,327.1).s().p("Amon/QAFAEAUADQAQACAPAAIBHABQApAAARgBQARgDAPAAQADAAAJgDQAEAAACgCQAAAAABAAQAAgBABAAQABAAAAAAQABAAAAAAQAFAAAIgGIAHAAICegvQAuAbBJATQA8ARDGAtQARAJAVACIARAGIAAPpItRAEg");
	this.shape_3.setTransform(44.4,107.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// レイヤー_1
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#4A4A4A").ss(0.1,1,1).p("AGZA5QgKgCgKgCIgZgGIAGACIAiALIARAFIAEABAmogKID3gBIAHAAICzg0IAHgCACjgRIC9A5IAqAN");
	this.shape_4.setTransform(42.475,56.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(0.1,1,1).p("AGlBGQgGAAgGAAQgWgDgRgJQgBgBAAAAQgHgEgFgDQgCgBgDgBQAVAGAaAJIAPAFAGpASIAAgGAiZgRQAWgeAAgHQAAgIgCgIAmoADQAGAFATACQAQADAPAAIBHABQApAAARgCQARgDAPAAQAEAAAIgDQAEAAACgBQACgCACAAQAFAAAIgEQAIgFALgLQAKgJgWAZQAGgIAGgIAFgAwQg2gggIABQgQABgBAAQgKAABZAegAGKA/QgKgCgJgCQgDgBgCAAQjGgtg8gPQhJgUgZgfQgBgCgBgB");
	this.shape_5.setTransform(41.975,55.95);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#666666").ss(1,1,1).p("AgGIbIANAAIAAw1");
	this.shape_6.setTransform(-1.275,110.1625);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,14.2,0,0,14.2,327.1).s().p("Amon9QAFAEAUADQAQACAPAAIBHACQApAAARgCQARgDAOAAQAEAAAJgDQAEAAACgBQABgBAAAAQABgBAAAAQABAAAAAAQABAAAAAAQAFAAAIgFIAHAAICzg1QAZAgBJAUQA8AQDGAsQAQAKAWACIARAGIAAPpItRAEgAFynHIAFABIAhALQgWgCgQgKgAFynHIgCgBIAHACIgFgBgAFynHIAAAAg");
	this.shape_7.setTransform(42,107.2875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙説明用３下, new cjs.Rectangle(-3,47.9,91,117.19999999999999), null);


(lib.白画用紙説明用２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AGnBWIAAgGQgKgBgMABQgPABgCAAQhSAAhOgVQhUgWgVgmQgHgNAAgOQAAgGADgGQADgGACAAQABAAACAAQADgFAGgBQACgBADgCQAPgJAQAAQAGAAAWgDQAWgDAIAAQAEAAArgDIAKgBIAagBIAHgBQACAAADAAQAkAABHgDAmrBHQAGAFAUADQAQACAPAAIBHABQApAAARgCQARgCAOAAQAEAAAJgDQAEAAACgCQACgCACAAQAKAAAVgUQAXgWAAgQQAAg3hngZQhIgShiAAQgEAAgEAAQgIABgCAD");
	this.shape.setTransform(42.2375,49.125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#666666").ss(1,1,1).p("AGNTAIsuAAIgFAAIAA9KAmmskIAAmaINNgB");
	this.shape_1.setTransform(41.7625,121.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,0.1,0,0,0.1,327.1).s().p("AGKS/IstAAIgFAAIAA9JQAFAEAUADQAQACAPAAIBHABQApAAARgCQARgCAOAAQAEAAAJgDQAEAAACgCQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAAAQAKAAAVgVQAXgVAAgQQAAg5hngZQhIgShiAAIgIABQgHAAgDADIgCAAIAAmaINNgBIAEGeIgUgBIhSAFIgEAAIgHAAIgbACIgJAAIgvADQgJAAgWADQAWgDAJAAIAvgDIAJAAIhXAGIgSABIgKACQgQAAgPAJIgFADQgGABgDAFIgCAAQgDABgDAFQgDAGABAGQgBAPAIAMQAGBMChAOQA/AGBJgEIAAc2gAE/sdIAEAAIgLAAg");
	this.shape_2.setTransform(42,121.4);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-54.2,-140.2,0,-54.2,-140.2,447.8).s().p("AmmAAIAAgCIMuAAIAfAAIAAAFg");
	this.shape_3.setTransform(42.275,243.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙説明用２, new cjs.Rectangle(-1.5,-1.1,87.6,245.1), null);


(lib.白画用紙説明用１ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(1,1,1).p("AGpS/ItMABIgFAAMAAAgl+INNgB");
	this.shape.setTransform(41.95,121.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],0,0.1,0,0,0.1,327.1).s().p("AGoS/ItLAAIgFAAMAAAgl9INMgBIAFABMAAAAl9g");
	this.shape_1.setTransform(42,121.4);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-54.2,-140.2,0,-54.2,-140.2,447.8).s().p("AmmAAIAAgCINMAAIABAAIAAAFg");
	this.shape_2.setTransform(42.275,243.225);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙説明用１, new cjs.Rectangle(-1.5,-1.1,87,245.1), null);


(lib.白画用紙みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#9F9F9F"],[0,1],139.9,-31.4,0,139.9,-31.4,241.8).s().p("AmpS+MAAAgl/INTAEMgALAl/g");
	this.shape.setTransform(42.625,121.75);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙みぎ, new cjs.Rectangle(0,0,85.3,243.5), null);


(lib.白画用紙ひだり15 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#DDDDDD"],[0,0.808],-15.1,-14,0,-15.1,-14,71.8).s().p("AmmS+MAALgl/INCAEMAAAAl/g");
	this.shape.setTransform(42.275,121.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙ひだり15, new cjs.Rectangle(0,0,84.6,243.6), null);


(lib.白画用紙ひだり３ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#9F9F9F"],[0,1],-100,-14,0,-100,-14,176.5).s().p("AmmS+MAALgl/INCAEMAAAAl/g");
	this.shape.setTransform(42.275,121.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙ひだり３, new cjs.Rectangle(0,0,84.6,243.6), null);


(lib.白画用紙ひだり２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#C3C3C3"],[0,0.878],-33.5,-13.2,0,-33.5,-13.2,136.8).s().p("AmmS+MAALgl/INCAEMAAAAl/g");
	this.shape.setTransform(42.275,121.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙ひだり２, new cjs.Rectangle(0,0,84.6,243.6), null);


(lib.白画用紙ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#DDDDDD"],[0,0.686],-15.1,-14,0,-15.1,-14,442.6).s().p("AmmS+MAALgl/INCAEMAAAAl/g");
	this.shape.setTransform(42.275,121.775);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.白画用紙ひだり, new cjs.Rectangle(0,0,84.6,243.6), null);


(lib.zairyou_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AggA3IAAhtIALAAQAGABgFAEIAAAiQAaAIAbAMIgGAMQgcgOgTgEIAAA4g");
	this.shape.setTransform(147.025,12.675);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag8AGIAAgLIB5AAIAAALg");
	this.shape_1.setTransform(135.25,12.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgiAzQAhgNANgXQgMgJgOgGIAHgJQAQAHALAGQAIgQACgNIgnAAQgLASgPAPIgKgIQAcgcAIggIANAGQAEACgHACQgBAHgDAGIAkAAIAGgDIAHAIQAAAAAAABQAAABAAAAQAAAAgBABQgBAAgBABQgEAWgJARIANAJIgIAMIgMgJQgQAXgcAPg");
	this.shape_2.setTransform(123.0308,12.575);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ag4AoQA5gmAQgkIg7ADIgBgNIA+gCIAHgCIAJAJQADAEgGABQgKASgLAPQAXARAXAYIgLAJQgXgYgVgRQgVAXgbASg");
	this.shape_3.setTransform(111.425,12.875);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgQA6IgEgMIANAAQAbAAAGgHQAHgGAAgHQgBgHgFgFQgFgFgLAAQgXAAgUAXIgLgBIAGg5IALACQAGACgGACIgDAjQATgQAYAAQAOAAAJAIQAHAHAAAMQAAAMgJAJQgLALgeAAgAgfgvIAEgKQAQAEAZAJIgGALQgSgIgVgGg");
	this.shape_4.setTransform(99.6,12.525);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8A0QAPgYANgnIgYADIgBgMIAbgBQAGgRACgSIAMAEQAGACgHADIgGAZIANgBQAIAAADADQAGAHAAAWQABAggKAJQgEAFgHAAQgLAAgKgMIAHgJQAJAIAFAAQAAAAABAAQAAAAABgBQAAAAABAAQABgBAAAAQAFgGAAgbQAAgOgCgEQgCgCgEABIgPABQgLAngQAdgAAVgbIAJgHQAWAXAJAfIgNAFQgJgjgSgRg");
	this.shape_5.setTransform(86.95,12.4);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgRAyQAVgFANgNQAKgKAAgOQAAgJgFgGQgFgFgIABQgOACgdAJIgGgOIAngJIANgCQAMAAAIAIQAJAJAAAPQAAAVgPAPQgNANgWAGgAgZgwIADgNQAeAHAWACIgDANQgWgCgegHg");
	this.shape_6.setTransform(74.725,12.675);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgkArQgFgGAAgHQAAgHAFgFQAHgGALgBIAMABIgDg6IAJAAQAGABgFADIABAXQATgBAPgDIAAAJQgSAEgQAAIABAYQAYAGAPAJIgFAJQgTgJgPgEQgBAKgFAGQgGAGgMAAQgKAAgFgEgAgdAYQgDADAAADQAAAIAMAAQAHAAADgDQAEgEAAgJIgMgCQgIABgDADg");
	this.shape_7.setTransform(65.125,13.9);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgMAyQAkgRAAgjQAAgkgCgVIAKAAQAGABgEAEQABARAAAkQAAAogmAVgAgfAQQgDgDAAgcQAAgWACgTIAMAAQAEACgEADQgDAMAAAYQAAAWACAAIAFgCQAEgDAIgLIAHAIQgIALgHAFQgFAFgGAAQgEgBgEgDg");
	this.shape_8.setTransform(54.5964,12.8);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgzAiQgEgJAAgdQAAgWACgXIALADQAHACgGADQgCAVAAAQQAAAVADAJQADAKAFAAQAGAAAFgJIAFgNIALAIQgFAMgGAHQgHAJgIAAQgOAAgGgQgAAPgjIALgHQAYAaAGAkIgOAEQgHgmgUgVg");
	this.shape_9.setTransform(42.9,12.75);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgCBAQgcAAgMgMQgJgIAAgLQABgKAFgGQAKgKAVAAQAUAAADACQgMgPgFgLQgWABgWAAIgDgLIArgBQgGgPgCgOIAMAAQAFABgEAEQACAKAFANQASgCAOgDIADAMIggADQALAUAWAPIgIAKQgUgJgSAAQgTAAgHAHQgDADAAAGQAAAFAFAFQAIAIAbAAIATAAIgCANgAAYgqIAEgIIAUANIgEAIQgMgJgIgEgAAfg3IAFgHIAUAMIgEAIIgVgNg");
	this.shape_10.setTransform(30.2,12.25);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AAHAvIAAhIIgaAAIAAgIQAXAAAIgNIAIAAIAABdg");
	this.shape_11.setTransform(8.9,12.775);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("AtWh3IatAAIAADvI6tAAg");
	this.shape_12.setTransform(85.5,12);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#00FFFF").s().p("AtWB4IAAjvIatAAIAADvg");
	this.shape_13.setTransform(85.5,12);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.zairyou_btm, new cjs.Rectangle(-1,-1,173,26), null);


(lib.後紙オレンジの白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#F7CB5F","#F71F04","#B41602"],[0,0.604,0.976],191.2,-74.9,0,191.2,-74.9,385.4).s().p("AnqUVIAFgBIgRAEMAAAgpzIPuioMAAAAwHg");
	this.shape.setTransform(150.6,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#F7CB5F","#F71F04","#B41602"],[0,0.604,0.976],-164.7,-98.9,0,-164.7,-98.9,418.9).s().p("An04DIPdCqIAMgCMAAAApzIvpDsg");
	this.shape_1.setTransform(50.125,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙オレンジの白, new cjs.Rectangle(0,0,201,308), null);


(lib.後紙オレンジ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#F71F04","#FA250B","#F73712"],[0.067,0.557,0.855,0.988],-2.4,97,0,-2.4,97,295.2).s().p("AALUVIAEgBIv7DwMAAAgwHIPeCqIP7iqMAAAAwHg");
	this.shape.setTransform(100.475,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙オレンジ, new cjs.Rectangle(0,0,201,308), null);


(lib.橙作品１号前紙の白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],26.6,-83,0,26.6,-83,309.4).s().p("AoBOCQAQgDAJAAQAhAAA2AtQA2AtAvAAQArAAAkgeQAIgJAXg0QgWAugIAAQghAAgog5Qgmg2glAGIAAgFIAfgKQAegKAEAAQAdAABRAUQAlAJAbAFQBAAmBPA1IAAgrQAAgWg1gXQARgEAIgHQAegNBBhOIhGAfQgKAEgOAAQgWAAgIgFQgKgHAAgSQAAgvAgg0IBGhjIASgcQAsgdAXgaQAkgmAGgpQADgSgCgnQgCgqABgQIAFiIQgGBogwASQgRhmgEg2QgEg6gbgzQAIAPACAYQABALAAA0QAAE8i/CsQhPBIh+A9QhIAjiDAxIAAh4QAzghBSgkQCFg5AigTQBYgxAtg/QA3hNAChyQgrCIiSBXQiMBTihgIIAAh9IAeACQDdAABtiWQAug/AWhSQAegpARgsQAIgVALgiIAQg7QADgKACgWQACgWACgGIAAglIAAg6QgCAVgMASQgWAfgoAAIgCAAQgShfgxhfQgSgkgXidQgMBogKgTQgTgig0g6Qg1g8gSggQgeg3AGg6QgEATgEAzQgHAmgfACQgjg1gQgkQgfhFgRgZIAAhfQAiAVBJAoQBoA7AxArQA5AzBLCOQA9BzAlBmIAAgoQAAhJgphhQAHgiAYgVQAigVAAgJIAAgKQgTAKgRAAQgjAAgbgZIgGgGQgEgbgUgiIgBgGQAAguAOgRQAGgJAbgSQAMgCAOAAQAqAAAOAOQASARACA2IAFAAQAKgeAAgPQAAgggsgwQgvgygmAAQgjAAgiAaIAEgSQAPhCAAgTQAAgwgehBQgnhRgahjQASBLgDADQgCACgDAAIAABkQADACAGAKQAGAMAFAGIgFAAQgJAAgKgCQg4gLg5hLQgqg2gSgzIgSgqQAFBCArBhQAqBkAAAlQAAAYgKALQgMAOgeABQgcgggSgZQhHhjgLhoIAAoIIAQAEIAkBLQApBTACBJIADADQAEACADAAQgFgFAAgUQAAgMAUgkQAUgjAAgMQAAgUgDgFIgUgSQA6ASAZAqQARAdASBZQAGAcAaAPQAQAIAmAJQAoAKAQAGQAcANAKAaIAAgPQAAgNgWgZQgdgfgOgQQgRgUgVgwQgXgzgEgGIAAgKQAgAVBBAcQA6AfAjAtQA4BLADAKQADAIAFA4QADAmATADQgKgQAAgdQAAgyAUgZQAYgeA2AAQAyAAAgAZQAeAXAAAiQAAAXgEAKQgEAIgRARIgJgiQgJgVgRAAQgjAAAABBQAAApAZAOQATAKAzAAQAzAAAOgZQAKgSAAhAQAAhGg0g2IgkgiQgRgPAAgKQAAgNADgGIAMgQQAKAjAcAQQASALAoAHQArAJASAIQAgAQAQAhQANAaAFAqQADAZAEAuQAIBHAoAQIAAFZIgRgfQg0hbg5hEQADALAAANQAABBg3AAQgnAAgQg9QgNhGgMgTQgdgyhDgTQgagIgTACQgNABgEAEQAFAFAGAAIgmAAQAzACAdAgQAUAVAQAzQAWBAAIAQQAWAqAlARIABACQABADADAAQgtAOgLAFQgOAGAAAjQAAAeAOALIALAIQgFgHAAgEQAAgYAZgJQAPgFAeAAQAxAAASAwIANAgQAJAPAQAAIAKAAQgBgGALgJQgGgGgJgYQgKgZAAgKQAAgXAKgHQAIgFAWAAQAaAAAUAdQAOAVANAEIAAEtIgZANQgeARgcAAQgdAAgVgZQgUgYAAgkQAAgUAKgPQALgPAOAAQASAAADACQAIAFABAXIAAgZQAAgOgUgLQgSgKgTAAQgkAAgNAMQgLALgNAqIgKACQgJADgGAAQgEgMACgYIADgpQABgygvgSQgggMgagdQgdgkgSgSIAAAIQAAARAqBBQAlA7AQAQIAAAFIgjgXQgDgCgYAAQgiAAgTAeQgPAYAAAiQAAAPAEAFIAQARIAKAAQgCgiAFgJQAHgMAcAAQATAABKBFQBMBIADAYQgLAAgPAFQgQAFgFAAQgIAAgUgTIgUgVQAAgFgFAAQAeAsAJAMQAoAxAaAAQAVAAAegPQAdgPAPAAQAoAAAoApIAIAHIAAB6QgrgohGAAQgOAAgpAWQgoAXgMAAQg0AAgygzQgwg4gZgVQAaBCAbAhQAlAtAvgBQgHAOgNAEQgHACgXAAQgSAAgVgHIAhAQQAvAVAlAAQAXAAAdgUQAdgUAdAAQAYAAASAeQAPAZAAAUIAAAUQgFgUgMgDQgEgCgYAAQgrAAggAtIgGAKIgJgGQgVgOg4AAQgVAAgjAHQgjAIgMAAQgTAAgFgBQgOgCgMgMQAeAgAQAKQAcARApgEQAtgEAaAKQAQAFAPANQgCAKAAALQAAAzA3AOIAXAEIAMgDQgHgFgGgKQgMgVAAghQAAgPAUgHQAOgFAQAAQAfAAAhAvQARAZARARIAAEdQgOAKgTAAQgchRgogHQgogHg6hTQg7hTAlBLQAkBLgYAoQgYApAGATQAFASAYAhQgBgjAFgTQAIgfAaAAQAgAAAKA3QAFAZAAAtQAAA+ggAQQgTALgzgEQgzgEgUALQggARAAA9QAAAfAMAQQAHAJAaAOQgJgVARgqQASgrAfAVQAeAVAWAqQAVAqAAAgQAAAdgWAcQgYAfgiAAIgCgaQgBgRADgMQgeAGgKAOQgJAOACAqQACArAUAGIA8AAQA0AAAhgZQAjgbAAgtQAAgUgbg2Qgcg3AAgpQAAgxBGguIA1geIAAI0QglgVgzgLQhQgSgvgPQhbgggRgjIAAAEQAAASB7BOQAkANBsAjQAhAMAXALIAAHzIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#4D0026","#6B0D27","#E0224C","#AF2B4F","#59011E","#1C000E"],[0.086,0.204,0.573,0.729,0.957,1],29.7,18.4,0,29.7,18.4,324.7).s().p("AgDAAIAFAAIABABIgGgBg");
	this.shape_1.setTransform(11.35,7.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号前紙の白みぎ, new cjs.Rectangle(0,0,102.8,352), null);


(lib.橙作品１号前紙の白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-39.3,-30,0,-39.3,-30,254).s().p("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");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#4D0026","#6B0D27","#E0224C","#AF2B4F","#59011E","#1C000E"],[0.086,0.204,0.573,0.729,0.957,1],29.7,18.4,0,29.7,18.4,324.7).s().p("AgDAAIAFAAIABABIgGgBg");
	this.shape_1.setTransform(11.35,7.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号前紙の白ひだり, new cjs.Rectangle(0,0,102.8,352), null);


(lib.橙作品１号前紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#4D0026","#6B0D27","#E0224C","#AF2B4F","#59011E","#1C000E"],[0.086,0.204,0.573,0.729,0.957,1],-10.3,-150,0,-10.3,-150,324.7).s().p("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");
	this.shape.setTransform(51.375,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号前紙, new cjs.Rectangle(0,0,102.8,352), null);


(lib.tukuru_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AggA3IAAhtIALAAQAGABgFAEIAAAiQAaAIAbAMIgGAMQgcgOgTgEIAAA4g");
	this.shape.setTransform(149.875,12.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag8AGIAAgLIB5AAIAAALg");
	this.shape_1.setTransform(138.1,12.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgiAzQAhgNANgXQgMgJgOgGIAHgJQAQAHALAGQAIgQACgNIgnAAQgLASgPAPIgKgIQAcgcAIggIANAGQAEACgHACQgBAHgDAGIAkAAIAGgDIAHAIQAAAAAAABQAAABAAAAQAAABgBAAQgBAAgBABQgEAWgJARIANAJIgIAMIgMgJQgQAXgcAPg");
	this.shape_2.setTransform(125.8808,12.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ag4AoQA5gmAQgkIg7ADIgBgNIA+gCIAHgCIAJAJQADAEgGABQgKASgLAPQAXARAXAYIgLAJQgXgYgVgRQgVAXgbASg");
	this.shape_3.setTransform(114.275,12.775);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgQA6IgEgMIANAAQAaAAAIgHQAFgGAAgHQABgHgGgFQgFgFgLAAQgXAAgUAXIgLgBIAGg5IAMACQAFACgFACIgEAjQATgQAXAAQAPAAAJAIQAHAHAAAMQAAAMgJAJQgLALgeAAgAgggvIAGgKQAPAEAZAJIgFALQgTgIgWgGg");
	this.shape_4.setTransform(102.45,12.425);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8A0QAQgYAMgmIgYACIgBgMIAcgBQAFgSADgRIALAEQAHACgHADIgHAZIAOgCQAGAAAEAEQAGAHABAWQgBAggIAJQgFAFgHAAQgLAAgKgMIAHgJQAJAIAEAAQABAAABAAQAAAAABgBQAAAAABAAQAAgBABAAQAFgGAAgbQAAgOgCgEQgBgBgGAAIgNABQgMAngPAdgAAVgbIAJgHQAXAXAIAfIgMAFQgKgigSgSg");
	this.shape_5.setTransform(89.8,12.3);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgzA2QAQgiAGglIgYABIgCgLIAbgBIAEgdIALACQAGACgFACIgFAWQANgBAKgDIABALIgZAEQgIAwgMAcgAAgA5QgUAAgSgKIAFgKQANAIAUAAIAYAAIAAAMgAAAgBQAYgKAcAAIABALQgfABgSAIg");
	this.shape_6.setTransform(76.2,12.325);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("Ag8A0QAPgYANgmIgYACIgBgMIAbgBQAFgSAEgRIALAEQAHACgIADIgGAZIAOgCQAGAAAEAEQAGAHABAWQAAAggJAJQgFAFgHAAQgLAAgKgMIAHgJQAJAIAEAAQABAAABAAQAAAAABgBQAAAAABAAQAAgBABAAQAFgGAAgbQAAgOgCgEQgBgBgFAAIgOABQgMAngQAdgAAVgbIAJgHQAXAXAIAfIgMAFQgKgigSgSg");
	this.shape_7.setTransform(62.9,12.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AgMAyQAkgRAAgjQAAgkgCgVIAKAAQAGABgEADQABASAAAkQAAAogmAVgAgfAQQgDgDAAgcQAAgWACgTIAMAAQAEACgEADQgDANAAAXQAAAWACAAIAFgCQAEgEAIgKIAHAIQgIALgHAFQgFAFgGAAQgEgBgEgDg");
	this.shape_8.setTransform(50.5964,12.7);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgYAOQgHgIgBgFQABgFAGgGQAiggAKgRIAKAHQAFAFgHAAQgJALgiAiQAAAAgBAAQAAABgBAAQAAABAAAAQAAAAAAAAQAAADACACQAeAYATAWIgLAJQgTgWgbgYg");
	this.shape_9.setTransform(41.35,12.4);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#000000").s().p("AgRAeQAoAAANgNQAJgJAAgLQgBgMgIgJQgHgGgQAAQgNAAgTAGIgfANIgGgPIAfgIQAZgIAOAAQAWAAALAKQAKALAAARQAAASgKAKQgTASgqABg");
	this.shape_10.setTransform(30.25,12.875);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("AgaAnQgIgIgCgQIAPAAQAAALAFAFQAHAHALAAQALAAAGgGQAFgFAAgGQAAgJgFgFQgFgFgSABIAAgLQARAAAFgFQAFgFAAgFQAAgFgFgEQgFgFgLAAQgJAAgHAHQgDAEgBAIIgQAAQACgMAJgIQAJgKAQAAQASAAAHAIQAIAHAAAKQgBAJgGAGQgDAEgGACQAGABAEADQAIAHgBALQABAMgJAIQgIAJgSAAQgSAAgKgKg");
	this.shape_11.setTransform(9.6,12.675);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#000000").ss(1,1,1).p("AtWh3IatAAIAADvI6tAAg");
	this.shape_12.setTransform(85.5,12);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FF423F").s().p("AtWB4IAAjvIatAAIAADvg");
	this.shape_13.setTransform(85.5,12);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.tukuru_btm, new cjs.Rectangle(-1,-1,173,26), null);


(lib.青作品２の前パーツの白真っ直ぐ版の少しくらい谷津 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#DEDEDE","#D9D9D9"],[0,0.133,0.878],-64.1,-95.9,0,-64.1,-95.9,281.8).s().p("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");
	this.shape.setTransform(52.15,178.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_1.setTransform(86.625,45.9125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],11.5,-76.4,0,11.5,-76.4,337.7).s().p("AGfE6IABAAIAAAAIgBAAgAjhB2IAGgFIgFAFgAmfk3IAFgCIgCACg");
	this.shape_2.setTransform(52.15,102.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２の前パーツの白真っ直ぐ版の少しくらい谷津, new cjs.Rectangle(0.1,23.7,104.10000000000001,310.5), null);


(lib.青作品２の前パーツの白真っ直ぐ版 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],68.9,-70.9,0,68.9,-70.9,306.5).s().p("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");
	this.shape.setTransform(52.15,178.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF0000").s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_1.setTransform(86.625,45.9125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],11.5,-76.4,0,11.5,-76.4,337.7).s().p("AGfE6IABAAIAAAAIgBAAgAjhB2IAGgFIgFAFgAmfk3IAFgCIgCACg");
	this.shape_2.setTransform(52.15,102.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２の前パーツの白真っ直ぐ版, new cjs.Rectangle(0.1,23.7,104.10000000000001,310.5), null);


(lib.青作品２の前パーツ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape.setTransform(86.625,45.9125);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],12,-150.1,0,12,-150.1,337.7).s().p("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");
	this.shape_1.setTransform(51.65,176.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２の前パーツ, new cjs.Rectangle(0.1,0.7,103.10000000000001,350.8), null);


(lib.後紙赤の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#E90A22","#C4001F"],[0,0.541],157.5,-62.9,0,164.1,-62.9,420.1).s().p("AnsUVIAFgBIgOADMAAAgpzIPrinMAAAAwHg");
	this.shape.setTransform(150.8,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FF0A25","#C4001F"],[0,0.647],-24.6,-36.9,0,-20,-36.9,290.2).s().p("An24DIPdCqIAQgDMAAAApzIvtDtg");
	this.shape_1.setTransform(50.325,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙赤の白, new cjs.Rectangle(0,0,201,308), null);


(lib.後紙赤 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#FC7188","#F70028","#95001A"],[0,0.286,0.549,0.808],-3.6,136,0,-3.6,136,295.8).s().p("AALUVIAEgBIv7DwMAAAgwHIPeCqIP7iqMAAAAwHg");
	this.shape.setTransform(100.475,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙赤, new cjs.Rectangle(0,0,201,308), null);


(lib.後紙あおの白おさえつけ完了 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0AECD8","#06AEF7","#008EFA","#0031F7"],[0.004,0.776,0.855,0.988],126.7,-32.9,0,126.7,-32.9,288.6).s().p("AnFUlIBGgRIgEABIAIACIACABMAAAgp2IgJABIgGABIgVADIg/gLIO5ifMAAAAwHg");
	this.shape.setTransform(166.275,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],-73.5,-21.8,0,-73.5,-21.8,317.2).s().p("Ao41YIQHAAIBFALIABAAIAVgDIAGgCIAJgBMAAAAp2IgCAAIgIgCIAEgBIABgBIhMARIwHApg");
	this.shape_1.setTransform(71.575,152.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙あおの白おさえつけ完了, new cjs.Rectangle(14.7,0,199.3,308), null);


(lib.後紙あおの白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0AECD8","#06AEF7","#008EFA","#0031F7"],[0.004,0.776,0.855,0.988],128.3,-32.9,0,128.3,-32.9,288.6).s().p("AnsUYMAAAgp3IPZikMAAAAwHg");
	this.shape.setTransform(151.7,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],-70.2,-22.9,0,-70.2,-22.9,295.2).s().p("An/4DIPdCqIAigGMAAAAp3IgJgDIAFgBIv7Dwg");
	this.shape_1.setTransform(51.225,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙あおの白, new cjs.Rectangle(0,0,201,308), null);


(lib.後紙あお = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#00A6F7","#008EFA","#0031F7"],[0.067,0.702,0.855,0.988],-2.4,97,0,-2.4,97,295.2).s().p("AALUVIAEgBIv7DwMAAAgwHIPeCqIP7iqMAAAAwHg");
	this.shape.setTransform(100.475,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙あお, new cjs.Rectangle(0,0,201,308), null);


(lib.緑画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#004D07","#006B04","#1FAD24","#41FF67","#39E95A","#015904","#001C0A"],[0.086,0.278,0.573,0.729,0.78,0.957,1],102,50.7,0,102,50.7,347.3).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.黄色画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#D9D74F","#CDCC03","#6D6500","#918703"],[0.333,0.541,0.855,0.988],-172.8,-137.6,0,-172.8,-137.6,463.8).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄色画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.橙画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#F7CB5F","#F71F04","#B41602"],[0,0.604,0.976],-121.5,-57.4,0,-121.5,-57.4,547.9).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.青作品１白の前パーツ左 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(1,1,1).p("AAIAAQgEAAgDAAQgDAAgFAB");
	this.shape.setTransform(-0.075,258.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],35.7,-13,0,35.7,-13,226.4).s().p("AoAYsIAAo/QAogOBbgkQBZgiBSgBQBTAAAzAPQAoAMAnAcQAYARA3AqQA5AnBHAgIAAgJQgzgghAg/QhFhHgiggQh9h3h6AAQgaAAgVACIgSgBQhMAAgnANQgXAIgvAbIgHAAIAAhSQAegdAsgaQBVgzBRAAQBWAAB4A/IBlA4QA9AhAuASIAAgFQgggOg7g1Ih7hxQhuhjh1gkQgpgMgfgCQgagCAAAGQhMACgnA6IAAhmQA6gcAigOQBNgfBOAAQBcAABrA+IBgA7QA+AkA3AXIAeAAIgqgaQgcgRgPgMQgHgEgogsQgrgsgdgXQhmhXgqgbQhAgphuAAQhYAAgxAsQgKAKgUAYIAAigIAPgRQgJgNAAgVQAAgYAQgOQAIgHAKgDQAIgWA2g/QBChQBJhCQBXhRA0gSQAWgIAOAEIAJgJIAJgIIATgRQgDAMAAAXQAAAzAeATQAXAPAwAAQAoAAArgjQAtglAAgpQAAgSgHgSIAAgDQAAgigagXQgWgUgfgDIgDgBIAAABIgBAAQgQgCgNAEIgfAAQiFArirBjQhOAtiTBbIAAjoQA7gQBRgKQCHgSBQg2QAfgVBjhmQA8g0BFhDIAigiQhBAliFAVQiYAXhMAgQhNAhiRBhIAAjbQALghAOgWIABgCQAbgoA2gSQAngOA2gCIAAgCQAAgBAAgBQABgBAAAAQABAAAAAAQABAAABAAQAOgEBBARQBHATAkAFQAQADAJAAIAAAAIAHAAQApAAARgFQAZgIAAgWIAAgPQgCASgbAGQgKABgkAAQgjAAhFgvQhFgwg+AAQgrAAhEAUQg9ASgXAVIAAhRQBKhiCFAAQAMAAAnAZQAoAZAnAAQAXAAAhgUQAhgXAOgHIgFAAQgHACgeANQgXAKgXAAQgPAAhHg1QhHg0ghAAQhVAAg1AjQgNAIgLALIAAh4IAFACQAgAOAjAAQAeAAAegaQAGgFAxg0QBOhSBaAAQAsAAA+AKQAyAJAmALIAZAAIAAgFQhlhJgvgZQhTgqhOAAQiCAAgxAZQgiASg0BBIAAiAIQBj6IAAByQgxAkhiAsQiGA9g/AAQgOAAgigIQgigHgPAAQAYATBEBBQA9A6AqAfQB1BZCBALIAAAvIgGAAQgmALghAIQhAAQgjAAQghAAgogVQgrgZgTgJIgKAAQBWBGBSAfQBHAbBSACIAABVIgQAAIg5AHIghADQgqAAgigVQgUgMgiggQgighgVgMQgigUgpAAQgzAAgdAZQgeAZAAAwIAAAHIAAAFIABAFQACAKADAIIABACIABACIAEAOQALASATAFQAMALAVAAQATAAAMgKQAWgCAMgSIAEgIQAGgDACgDQAFgFAShHQAmBQBSA4QBVA7BgAEIAACIIgGAAQgeAKgPAAQghAAgWgNQgWgMgfAAQg/AAhMBPIgeAhIgbAdQggAggYAMIAAAFQBHgkAsgLQAugNBHAAICzAKIAAB8IhwgRQgngFgjgMIhLAAQAgAeA4A3QAvAtAgAXQAtAhAxANIAAJqQgqgighhaQgqiOgTgqQgmhSgrgjQg0gqhSAAQg+AAgiAXQgaARgGAcQgXACgPAOQgaAVAAArQAAAUANAYQAVAnAxgBQArABAXgjQARgYAAgYQAAgigagXQgMgKgOgGQBoADAiBiQASA2AHCpQAFCUAcBDIAEAJIgFABQAUBOBgBNQAbAWA2AoQAWAQAPANIAACaQhpAIhNhSIg/hQQgjgrgagNQAQAeAvBnQAoBXAdAuQBJB0BlAXIAAK8g");
	this.shape_1.setTransform(51.325,176);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],55.7,-215.5,0,55.7,-215.5,324.4).s().p("Ag7CsIAHAAIgHAEgAA1iqQAAgBAAAAQAAgBABgBQAAAAAAAAQABgBAAAAIAAgBIAFAAIgFABIAAAIIgCgEg");
	this.shape_2.setTransform(5.9625,241.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品１白の前パーツ左, new cjs.Rectangle(-1.8,0,104.5,352), null);


(lib.青作品１白の前パーツ右 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(1,1,1).p("AACAAQACAAADAAQABAAABAAAAAAAQgDAAgFAB");
	this.shape.setTransform(0,258.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-13.2,-79,0,-13.2,-79,286.7).s().p("AoAYsIAAo/QAogOBbgkQBZgiBSgBQBTAAAzAPQAoAMAnAcQAYARA3AqQA5AnBHAgIAAgJQgzgghAg/QhFhHgiggQh9h3h6AAQgaAAgVACIgSgBQhMAAgnANQgXAIgvAbIgCAAIgFAAIAAAAIAAhSQAegdAsgaQBVgzBRAAQBWAAB4A/IBlA4QA9AhAuASIAAgFQgggOg7g1Ih7hxQhuhjh1gkQgpgMgfgCQgagCAAAGIgCAAQhLADgmA5IAAhlQA6gdAigOQBNgfBOAAQBcAABrA+IBgA7QA+AkA3AXIAeAAIgqgaQgcgRgPgMQgHgEgogsQgrgsgdgXQhmhXgqgbQhAgphuAAQhYAAgxAsQgKAKgUAYIAAigIAPgQQgJgOAAgVQAAgYAQgOQAIgHAKgDQAIgWA2g/QBChQBJhCQBXhRA0gSQAWgIAOAEIAJgJIAJgIIATgRQgDAMAAAXQAAAzAeATQAXAPAwAAQAoAAArgjQAtglAAgpQAAgRgHgTIAAgDQAAgigagXQgWgTgegEIgEgBIAAABIgBAAQgQgCgNAEIgfAAQiFArirBjQhOAtiTBbIAAjoQA7gQBRgKQCHgSBQg2QAfgVBjhmQA8g0BFhDIAjgiQhCAliFAVQiYAXhMAgQhNAgiRBiIAAjbQALghAOgWIABgCQAbgoA2gSQAngOA2gBIAAgDQAAgBABgBQAAgBAAAAQABAAAAAAQABAAABAAQAOgEBBARQBHATAkAFQAQADAJAAIAHAAQApAAARgFQAZgIAAgWIAAgPQgCASgbAGQgKABgkAAQgjAAhFgvQhFgwg+AAQgrAAhEAUQg9ASgXAVIAAhRQBKhiCFAAQAMAAAnAZQAoAZAnAAQAXAAAhgUQAhgXAOgHIgFAAQgHACgeANQgXAKgXAAQgPAAhHg1QhHg0ghAAQhVAAg1AjQgNAIgLALIAAh4IAFACQAgAOAjAAQAeAAAegaQAGgFAxg0QBOhSBaAAQAsAAA+AKQAyAJAmALIAZAAIAAgFQhlhJgvgZQhTgqhOAAQiCAAgxAZQgiASg0BBIAAiAIQBj6IAAByQgxAjhiAtQiGA9g/AAQgOAAgigIQgigHgPAAQAYATBEBBQA9A6AqAfQB1BZCBAMIAAAuIgGAAQgmALghAIQhAAQgjAAQghAAgogVQgrgZgTgJIgKAAQBWBGBSAfQBHAbBSACIAABVIgQAAIg5AHIghADQgqAAgigVQgUgMgiggQgighgVgMQgigUgpAAQgzAAgdAZQgeAZAAAwIAAAHIAAAFIABAFQACAKADAIIABACIABACIAEAOQALASATAFQAMALAVAAQATAAAMgKQAWgCAMgSIAFgIQAFgDACgDQAFgFAShHQAmBQBSA4QBVA7BgAEIAACIIgGAAQgeAKgPAAQghAAgWgNQgWgMgfAAQg/AAhMBPIgeAhIgbAdQggAggYAMIAAAFQBHgkAsgLQAugNBHAAICzAKIAAB8IhwgRQgngFgjgMIhLAAQAgAeA4A3QAvAtAgAXQAtAhAxANIAAJqQgqgighhaQgqiOgTgqQgmhSgrgjQg0gqhSAAQg+AAgiAXQgaARgGAcQgXACgPAOQgaAVAAArQAAAUANAYQAVAnAxgBQArABAXgjQARgYAAgYQAAgigagXQgMgKgOgGQBoADAiBiQASA2AHCpQAFCUAcBDIAEAJIgFABQAUBPBgBMQAbAWA2AoQAWAPAPAOIAACaQhpAIhNhSIg/hQQgjgrgagNQAQAeAvBnQAoBXAdAuQBJB0BlAXIAAK8g");
	this.shape_1.setTransform(51.475,176);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],55.7,-215.5,0,55.7,-215.5,324.4).s().p("Ag7CsIACAAIAAABIAFgBIgHAEgAA1iqQAAgBAAAAQAAgBABgBQAAAAAAAAQABgBAAAAIAAgBIACAAIADAAIgFABIAAAIIgCgEg");
	this.shape_2.setTransform(5.9625,241.575);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品１白の前パーツ右, new cjs.Rectangle(-1.8,0,104.6,352), null);


(lib.青作品１の前パーツ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(1,1,1).p("AgHABQAFgBADAAQADAAAEAA");
	this.shape.setTransform(-0.075,258.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],10.4,-150,0,10.4,-150,324.4).s().p("AoAYsIAAo/QAogOBbgkQBZgiBSgBQBTAAAzAPQAoAMAnAcQAYARA3AqQA5AnBHAgIAAgJQgzgghAg/QhFhHgiggQh9h3h6AAQgaAAgVACIgSgBQhMAAgnANQgXAIgvAbIgHAAIAHAAIgHADIAAgDIAAhSQAegdAsgaQBVgzBRAAQBWAAB4A/IBlA4QA9AhAuASIAAgFQgggOg7g1Ih7hxQhuhjh1gkQgpgMgfgCQgagCAAAGIAEAAIgEABIAAgBQhMACgnA6IAAhmQA6gcAigOQBNgfBOAAQBcAABrA+IBgA7QA+AkA3AXIAeAAIgqgaQgcgRgPgMQgHgEgogsQgrgsgdgXQhmhXgqgbQhAgphuAAQhYAAgxAsQgKAKgUAYIAAigIAPgRQgJgNAAgVQAAgYAQgOQAIgHAKgDQAIgWA2g/QBChQBJhCQBXhRA0gSQAWgIAOAEIAJgJIAJgIIATgRQgDAMAAAXQAAAzAeATQAXAPAwAAQAoAAArgjQAtglAAgpQAAgSgHgSIAAgDQAAgigagXQgWgUgfgDIgDgBIAAABIgBAAQgQgCgNAEIgfAAQiFArirBjQhOAtiTBbIAAjoQA7gQBRgKQCHgSBQg2QAfgVBjhmQA8g0BFhDIAigiQhBAliFAVQiYAXhMAgQhNAhiRBhIAAjbQALghAOgWIABgCQAbgoA2gSQAngOA2gCIAAgCQAAgBAAgBQABgBAAAAQABAAAAAAQABAAABAAQAOgEBBARQBHATAkAFQAQADAJAAIAAAAIAHAAQApAAARgFQAZgIAAgWIAAgPQgCASgbAGQgKABgkAAQgjAAhFgvQhFgwg+AAQgrAAhEAUQg9ASgXAVIAAhRQBKhiCFAAQAMAAAnAZQAoAZAnAAQAXAAAhgUQAhgXAOgHIgFAAQgHACgeANQgXAKgXAAQgPAAhHg1QhHg0ghAAQhVAAg1AjQgNAIgLALIAAh4IAFACQAgAOAjAAQAeAAAegaQAGgFAxg0QBOhSBaAAQAsAAA+AKQAyAJAmALIAZAAIAAgFQhlhJgvgZQhTgqhOAAQiCAAgxAZQgiASg0BBIAAiAIQBj6IAAByQgxAkhiAsQiGA9g/AAQgOAAgigIQgigHgPAAQAYATBEBBQA9A6AqAfQB1BZCBALIAAAvIgGAAQgmALghAIQhAAQgjAAQghAAgogVQgrgZgTgJIgKAAQBWBGBSAfQBHAbBSACIAABVIgQAAIg5AHIghADQgqAAgigVQgUgMgiggQgighgVgMQgigUgpAAQgzAAgdAZQgeAZAAAwIAAAHIAAAFIABAFQACAKADAIIABACIABACIAEAOQALASATAFQAMALAVAAQATAAAMgKQAWgCAMgSIAEgIQAGgDACgDQAFgFAShHQAmBQBSA4QBVA7BgAEIAACIIgGAAQgeAKgPAAQghAAgWgNQgWgMgfAAQg/AAhMBPIgeAhIgbAdQggAggYAMIAAAFQBHgkAsgLQAugNBHAAICzAKIAAB8IhwgRQgngFgjgMIhLAAQAgAeA4A3QAvAtAgAXQAtAhAxANIAAJqQgqgighhaQgqiOgTgqQgmhSgrgjQg0gqhSAAQg+AAgiAXQgaARgGAcQgXACgPAOQgaAVAAArQAAAUANAYQAVAnAxgBQArABAXgjQARgYAAgYQAAgigagXQgMgKgOgGQBoADAiBiQASA2AHCpQAFCUAcBDIAEAJIgFABQAUBOBgBNQAbAWA2AoQAWAQAPANIAACaQhpAIhNhSIg/hQQgjgrgagNQAQAeAvBnQAoBXAdAuQBJB0BlAXIAAK8gAn5M8IAAAAgAmPHlQAAgBAAgBQAAAAAAgBQAAAAABgBQAAAAABAAIgBAIIgBgEg");
	this.shape_1.setTransform(51.325,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品１の前パーツ, new cjs.Rectangle(-1.8,0,104.5,352), null);


(lib.赤画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.ビットマップ2();
	this.instance.setTransform(-54.3,8.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.赤画用紙, new cjs.Rectangle(-54.3,8.6,231,263), null);


(lib.桃色画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#F77171","#FA4B68","#F70439"],[0.067,0.388,0.855,0.988],-250.2,-59.3,0,-250.2,-59.3,547.9).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.桃色画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.水色画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],-53.1,0.5,0,-53.1,0.5,299.6).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.水色画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.青作品２号の紙だけそっくりさん = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 白画用紙_ひだり
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-48.6,-59.4,0,-48.6,-59.4,213.4).s().p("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");
	this.shape.setTransform(119.4207,143.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],23.6,-82.1,0,23.6,-82.1,262.5).s().p("AAAAAIAAAAIAAAAIAAAAg");
	this.shape_1.setTransform(90.675,105.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 白画用紙_ひだり_３
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],27.1,-6.4,0,27.1,-6.4,154).s().p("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");
	this.shape_2.setTransform(47.225,143.25);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけそっくりさん, new cjs.Rectangle(10.6,19.3,145.20000000000002,247.89999999999998), null);


(lib.後紙あお２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#00A6F7","#008EFA","#0031F7"],[0.067,0.702,0.855,0.988],-2.4,97,0,-2.4,97,295.2).s().p("AALUVIAEgBIv7DwMAAAgwHIPeCqIP7iqMAAAAwHg");
	this.shape.setTransform(100.475,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙あお２, new cjs.Rectangle(0,0,201,308), null);


(lib.紫画用紙 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#33026D","#36107E","#6A4CA1","#742EAA","#4B049F","#0D011C"],[0.086,0.204,0.573,0.729,0.957,1],-363.8,57.6,0,-363.8,57.6,547.9).s().p("AyEqxIWEpmIAWgMINvfmI2AJhg");
	this.shape.setTransform(61.425,140.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.紫画用紙, new cjs.Rectangle(-54.3,8.6,231.5,263.2), null);


(lib.はさみ上 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALZEDINyAAQBUBgA4hgIC0AAQDHggAzjjQAWtP7uMXQCFDVCnBmgARGi2QSDmUkALZUggFABOASCgGTgAHJEvQAAAbgTATQgTATgbAAQgbAAgUgTQgTgTAAgbQAAgbATgUQAUgTAbAAQAbAAATATQATAUAAAbgACDGpIEsAOIEqi0Egh2AEKMAiCgAIIB3CnAGtg4QjMC6kcgoI+1BJQhlAoghA/QgaASAVA1MAj+ABY");
	this.shape.setTransform(218.8263,48.4451);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#FFFFFF","#000000"],[0,1],-6.6,-65.1,14.6,-65.1).s().p("AgtAuQgTgTAAgbQAAgaATgTQATgUAaABQAbgBATAUQATATAAAaQAAAbgTATQgTATgbAAQgaAAgTgTg");
	this.shape_1.setTransform(258,78.7);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","#000000"],[0,1],80.8,39.3,80.8,-176.9).s().p("ANZDqIh3inMgiCAAIMAiCgAIIB3CnMgj+gBYQgVg0AagTQAhg/BlgnIe0hJQEdApDMi8QCFDWCnBlIkqC0gAQvBBQgTAUAAAbQAAAbATATQAUATAbAAQAbAAATgTQATgTAAgbQAAgbgTgUQgTgTgbAAQgbAAgUATg");
	this.shape_2.setTransform(146.2129,67.525);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["#FFFFFF","#5528F1","#420FEF","#000000"],[0,0.361,0.741,1],-307.4,-54.2,-307.4,54.2).s().p("AEyFEItxAAQinhliFjWQbtsWgWNPQgzDjjHAfIi0AAQgcAxgjAAQgjAAgqgxgAjSh0UgSDAGSAgFgBOQClnUmkAAQjoAAmbCQg");
	this.shape_3.setTransform(349.3384,41.8618);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.はさみ上, new cjs.Rectangle(-0.3,3.6,438.3,89.7), null);


(lib.next_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgXBvQgmAAgPgPQgLgMAAgSQAAgOAKgLQAQgQAzAAQAQAAARADQgNgOgKgOQgtAGg1AAIgDgTQAxABArgFQgHgMgEgMQgjADgmAAIgCgTQAnABAggDQgFgRgDgWIAVAAQAJACgIAGIAFAcQAXgDAagGIAHATIgzAIQADAMAIAMQAegFAegIIAJAUQgZAGgiAEQAPASAXASIgRAQQgigIgTAAQgmAAgMAMQgGAGAAAIQAAAKAFAFQAIAIAjAAIA6AAIgEAVgAAnhMIAKgNIAnAbIgJAOQgVgRgTgLgAA1hhIAJgNQAVANATAPIgKANQgVgSgSgKg");
	this.shape.setTransform(45.825,13.825);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgfA1QBHgBAXgXQAOgPAAgUQAAgWgPgOQgLgMgdAAQgXAAggAMQgZAIgeANIgKgYIA1gPQAugOAYAAQAmAAASASQASASAAAfQAAAfgRARQggAhhLABg");
	this.shape_1.setTransform(22.375,15.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("AEwh1QghggguAAInBAAQguAAghAgQggAhAAAuIAABNQAAAuAgAhQAhAgAuAAIHBAAQAuAAAhggQAgghAAguIAAhNQAAguggghg");
	this.shape_2.setTransform(33.6,15);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00FFFF").s().p("AjfCWQgvAAghghQggggAAguIAAhNQAAguAgghQAhggAvAAIHAAAQAuAAAhAgQAgAhAAAuIAABNQAAAuggAgQghAhguAAg");
	this.shape_3.setTransform(33.6,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.next_btm, new cjs.Rectangle(-1,-1,69.2,32), null);


(lib.mihon_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AggA3IAAhtIALAAQAGABgFAEIAAAiQAaAIAbAMIgGAMQgcgOgTgEIAAA4g");
	this.shape.setTransform(132.375,12.075);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("Ag8AGIAAgLIB5AAIAAALg");
	this.shape_1.setTransform(120.6,11.95);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgiAzQAhgNANgXQgMgJgOgGIAHgJQAQAHALAGQAIgQACgNIgnAAQgLASgPAPIgKgIQAcgcAIggIANAGQAEACgHACQgBAHgDAGIAkAAIAGgDIAHAIQAAAAAAABQAAAAAAABQAAAAgBABQgBAAgBABQgEAWgJARIANAJIgIAMIgMgJQgQAXgcAPg");
	this.shape_2.setTransform(108.3808,11.975);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("Ag4AoQA5gmAQgkIg7ADIgBgNIA+gCIAHgCIAJAJQADAEgGABQgKASgLAPQAXARAXAYIgLAJQgXgYgVgRQgVAXgbASg");
	this.shape_3.setTransform(96.775,12.275);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AgPA6IgFgMIANAAQAbAAAGgHQAHgGgBgHQAAgHgFgFQgEgFgMAAQgXAAgUAXIgLgBIAGg5IALACQAGACgGACIgDAjQATgQAYAAQAOAAAJAIQAHAHAAAMQAAAMgJAJQgLALgdAAgAgfgvIAEgKQAQAEAZAJIgGALQgSgIgVgGg");
	this.shape_4.setTransform(84.95,11.925);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Ag8A0QAPgYAMgnIgXAEIgBgNIAbgCQAGgQACgSIAMAEQAHACgHADIgHAYIANAAQAIAAADADQAHAHgBAWQAAAfgJAKQgEAFgHAAQgKAAgLgMIAHgKQAJAJAFAAQAAAAABAAQAAAAABAAQAAgBABAAQABAAAAgBQAFgGAAgcQAAgOgCgDQgCgBgFgBIgOABQgLAogQAdgAAUgbIAKgHQAWAXAJAfIgNAFQgJgjgTgRg");
	this.shape_5.setTransform(72.3,11.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AAAAmIgEgXQAAgGgIgBQgNABgKAQQgGAKgGAPIgMgHQAWgjAfg/IALAHQAEADgFAAQgLARgQAdQAJgCAIAAQAGAAADACQAEAEABAMIADAUQACAHAHAAQAHAAAFgEQAKgLAHgeIALAGQgGAegLAKQgKALgOAAQgRABgCgTg");
	this.shape_6.setTransform(58.5,11.85);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AgSAxQgFgFAAgIQAAgIAGgGQAGgGALAAQAJAAAGACIgBgYIgmACIAAgLIAmgCIgCgUIgiACIAAgMIBGgDIAAAMIgYABIABAUIAdgCIAAAMIgcABQABANgBAOQARAHAPAKIgHAKIgZgPQAAALgFAEQgHAIgNgBQgMABgHgHgAgJAcQgEAEAAAEQAAAEADACQADADAHAAQAHAAAEgDQAEgFgBgJQgGgCgIAAQgHAAgCACgAg5APQAAgjAGgiIAMACQAGACgGADQgGAXAAAmQAAAUADARIgNACQgCgPAAgXg");
	this.shape_7.setTransform(45.175,12.1);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#000000").s().p("AAEAxQARgQAGgYQgUgHgSgCQgPAfgFAFQgHAHgIAAQgHAAgEgFQgFgEAAgKQAAgMALgLQAMgLAUAAIAMgfIgfAHIgEgLQASgCAQgEIAHgDIAIAHQAFADgGACQgGANgIAUQARACATAHQABgOAAgTIAKACQAGACgFADIgBAcIAYALIgFALIgVgLQgGAZgPARgAgrAHQgJAJAAAIQAAADACACQACACADAAQAFAAAEgGIANgZQgMAAgIAHg");
	this.shape_8.setTransform(30.825,12.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("AgkAvIAAgLQAEgHAIgJQAKgKAYgQQAKgHAAgIQAAgFgEgEQgEgEgKAAQgKAAgFAEQgGAGAAANIgPAAQABgRAJgJQAKgJAQAAQAQAAAJAIQAHAHAAAKQAAAOgOAIIgZASQgHAGgIAKIA5AAIAAAMg");
	this.shape_9.setTransform(9.775,12.175);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#000000").ss(1,1,1).p("AtWh3IatAAIAADvI6tAAg");
	this.shape_10.setTransform(85.5,12);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFF00").s().p("AtWB4IAAjvIatAAIAADvg");
	this.shape_11.setTransform(85.5,12);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mihon_btm, new cjs.Rectangle(-1,-1,173,26), null);


(lib.八つ切り半分サイズ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],-30,-49,0,-30,-49,299.2).s().p("AqnPUIAA+nIVPAAIAAeng");
	this.shape.setTransform(68,98);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.八つ切り半分サイズ, new cjs.Rectangle(0,0,136,196), null);


(lib.かんたんですがテープが見えます = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);


(lib.gototop_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgQAvQgHgHAAgJQAAgGAFgEQAFgFAGAAQAIAAAGAGQAHAHADAPQAIgBAFgGQAGgGAAgKQAAgLgGgGQgHgGgOAAQgPAAgJAGQgJAGgNAPIgJgHQAkgjASgYIggADIgEgLQAZAAASgDIAEgCIAGAGQAFAFgIABIgdAiQAKgDAHAAQATAAAJAJQAJAIAAAOQAAAPgIAIQgMAMgTAAQgQAAgIgIgAgLAaQgDADAAADQAAAEAEAEQAFAFAHAAIAFAAQgCgNgEgEQgDgEgDAAQgEAAgCACg");
	this.shape.setTransform(53.325,14.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgTA2QgQAAgHgHQgGgGAAgJQAAgLAIgIQAGgGAOgHQgDgHgBgJIgCghIALAAQAFABgEADIABAYQAAAKADAHQANgGAYgHIAFANQgvAIgQAQQgFAFAAAGQAAAFADADQAEAEALAAIAvAAIAAALgAAOgkIAFgHIATANIgFAGIgTgMgAAZguIAFgHIATANIgFAGIgTgMg");
	this.shape_1.setTransform(42.625,14.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgLAwQgJgIACgOIAAgPIgZAAIAAgKIAbAAIACgSIgXAAIAAgKIAZAAIACgcIAKABQAFACgEACIgDAXIATAAIAAAKIgUAAIgDASIAXAAIAAAKIgYAAIgBAMQgBALAGAGQAEAFAKAAQANAAAEgEQAFgFAAgKQAAgIgDgKIALgCQADAOAAAFQAAAQgIAHQgHAIgTAAQgNAAgIgIg");
	this.shape_2.setTransform(31.55,14.825);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("AgxAEQAAgVAFgfIAKADQAGAAgFAEQgFAdAAAQQAAAUACAYIgMABIgBgtgAAXAnQgXABgPgQIAGgIQANANATAAIAbAAIAAAKgAgLggQAjgDAUABIAAAKQgWAAghADg");
	this.shape_3.setTransform(20.625,15.05);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#000000").s().p("AghAnQgFgFAAgHQAAgGAFgFQAGgGALAAIAKABIgCg1IAIAAQAGABgFADIABAUQARAAAOgDIAAAIQgQADgPAAIABAXQAVAGAPAHIgFAJQgSgJgNgEQgBAKgEAFQgGAGgLAAQgJAAgFgEgAgbAWQgCACAAADQAAAIALAAQAGAAADgDQADgEAAgIIgKgBQgIAAgDADg");
	this.shape_4.setTransform(9.925,16.175);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("AggAqQgHgHAAgSIAAhCIALAAQAEABgDADIAAA+QAAAMAEAFQAGAFALAAQASAAAUgWIAIAKQgWAXgYAAQgSAAgIgIg");
	this.shape_5.setTransform(0.625,15.125);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#000000").s().p("AgvAfQgDgIAAgbQAAgUACgVIAKADQAGABgFAEQgCASAAAPQAAAUACAIQADAJAFAAQAFAAAEgIIAFgMIAKAHQgEALgFAGQgHAJgHAAQgNAAgGgPgAANggIALgGQAWAYAFAgIgNAEQgGgigTgUg");
	this.shape_6.setTransform(-10.575,15.125);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AAGA3QgZAAgLgKQgHgIAAgJQAAgKAGgFQAJgJASAAQASAAADACQgLgOgFgLIgoACIgCgKIAngBQgFgOgCgMIAKAAQAEABgDADIAGAVQARgCANgDIACALIgcADQAKATAUANIgHAJQgSgIgSAAQgQAAgGAGQgDADgBAGQAAAFAFAEQAHAHAZAAIASAAIgDALg");
	this.shape_7.setTransform(-21.6,14.925);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#000000").ss(1,1,1).p("AEwh1QghggguAAInBAAQguAAghAgQggAhAAAuIAABNQAAAuAgAhQAhAgAuAAIHBAAQAuAAAhggQAgghAAguIAAhNQAAguggghg");
	this.shape_8.setTransform(15.4501,15,1.3661,1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#00FFFF").s().p("AjfCWQgvAAghghQggggAAguIAAhNQAAguAgghQAhggAvAAIHAAAQAuAAAhAgQAgAhAAAuIAABNQAAAuggAgQghAhguAAg");
	this.shape_9.setTransform(15.4501,15,1.3661,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.gototop_btm, new cjs.Rectangle(-31.4,-1,93.8,32), null);


(lib.前紙の部品赤１号の白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],28.6,-71.5,0,28.6,-71.5,287.5).s().p("AoBPOQAZAFAhAEQAqAFASAAQBKAACshMQA4gYCThLIgIAAQg6AagwASQhdAjg6AAQgiAAhPgWQhPgWgxAAQgRAAgsAFIAAhTQArgxAigjQAlgmAjgbIASAAQAlApAgAqQAWAWA1AAQAwAABNggIgCgiIg/AEQggAAgighQggglAYgjIgqAFIAQgFQgigsgNgOQgUgVgrAAQg9AAg2A2QgXAVgXAhIAAiDIBCgcQBTgkAVAAQBDAABoBKQA1AlAbAOQAuAXAsAAIBVgEQBQgEApAAQhqgGg4gRQgfgKgcgPIAngbQA8gpAZghIgJAAQglAahKAGQgXAChDAAIgggkQgegmgOgNQg1g0hQAAQhDAAhAA+QgUATgkAIIgOADIAAi5QAkgEAiAAQBhAACDA2QBPAgBxA/Igvg7QADhFgBgfQgCgygFgjIgJAAQgMAQg1AYIgCABQgDgPAAgOQAAgsAXgpIgMANQhSBWhBAAQgiAAg+gWQg9gWgwAAIgSABIAAiVQA6gFAtggQAMgJALgKIAkAEIBSAIQAyAAAMgJQASgNAAg4QAAgLgDgKIAOgbQAghBAkg2IAAg1QgrAchNBQIgWAWQgSgHgUAAQgSAAhJBDIgcAYQgPgGgMgLQgYgYgKg1IgMhmQgGg+gQghIgJAAIAAhyIANAFQA8AVAXAAQgPgbgSgaQgkg1gSAAIgJABIAAhaQBAAQBPAhQBNAfAogBQAogBBJAhQBIAiAsgKQAqgKBGgeQAogSAegQIAXApQAeA1gHAoQAEAAAEAEQAEAEAFAAIAAAJQAIhIABiDQAMgKgMAIIgCABIhEAuQAbgjATgbQBMhvhAAJQAbgrACgmQgiAPgvAlIgUAPIAAgBQAEgqABgYQgTAThMBAIgDACQgkABgjgLQgkgMhoBKQhoBJgCAaQgsgKhHgWQhHgVgYgNQgXgNgQABIAAi2QAigUAZgbQAeASA7AxQAwApAoAQIAAgJQg8g5gYgyQgRgkgNhKIAJgTQAVgvBMg4QBghIARgSIgJAAQgPAFhsBFQhpBCgNAAQgZAAgKgfQgHgUgDg0QgHh4gegeIgJAAIAAigIAeACQBUAACDhGIAtgaIA1ANQgMAOgPARQghAjg4A0IAAAJIBpAAQBygXAzgRQAhgLAogUIAbAGQghA2giAmQgwA3g+ApIAAAHQA2gOCAg5QBzg0AagQQgTA7glAzQgtA3gcAoQDMhGCUhlIA9APIAAGDIgzAXQg/AagnAIIgTAEQgugGgMgkQgJgfARgnQgQAEgZAJIgnANQAAgJAEgRQAEgPAAgIQggANiAA2QhdAoguAOIACAFIgUAEQg+ASADAtQCAgnB+AAQBDAABgAWQBfAWA5AAQBSAAAOgCIAFgBIAAGPQgSANgUANQhaA2giBVQBIg5BTAXIAHACIAAFgIgFABQgwALgZAAQhRAAh6iOIgHgJQAogDA7gGQA+gGAjAAQhZgChcgpQgngRg+glQgrg6ABgDIhxhPQA6A/AvB3QAWA0AiBcQgPArggAnQgWAagjAgIg5AzIEDAAQAOAQAOAMQBLBDB3AAIAwgFIAAEaQhLgbiBhUQhbg9glgXQg9gmgSAAIgoAAQBVALBEBuQAlA9A3B0QAzANBHA9QBHA9ANAcIAACGIgsgIQhIgPgcgVIkZAAQBjAIA+AVQAXAIAfAQQgMAcgSA6QgTA7gZAmIAAAJQBOglAugdQA2ggAhgjQAgAHApACIAAL4IwDC0g");
	this.shape.setTransform(51.375,179.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品赤１号の白みぎ, new cjs.Rectangle(0,7.1,102.8,344.9), null);


(lib.前紙の部品赤１号の白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-41.3,-34.5,0,-41.3,-34.5,289.3).s().p("AoBPOQAZAFAhAEQAqAFASAAQBKAACshMQA4gYCThLIgIAAQg6AagwASQhdAjg6AAQgiAAhPgWQhPgWgxAAQgRAAgsAFIAAhTQArgxAigjQAlgmAjgbIASAAQAlApAgAqQAWAWA1AAQAwAABNggIgCgiIg/AEQggAAgighQggglAYgjIgqAFIAQgFQgigsgNgOQgUgVgrAAQg9AAg2A2QgXAVgXAhIAAiDIBCgcQBTgkAVAAQBDAABoBKQA1AlAbAOQAuAXAsAAIBVgEQBQgEApAAQhqgGg4gRQgfgKgcgPIAngbQA8gpAZghIgJAAQglAahKAGQgXAChDAAIgggkQgegmgOgNQg1g0hQAAQhDAAhAA+QgUATgkAIIgOADIAAi5QAkgEAiAAQBhAACDA2QBPAgBxA/Igvg7QADhFgBgfQgCgygFgjIgJAAQgMAQg1AYIgCABQgDgPAAgOQAAgsAXgpIgMANQhSBWhBAAQgiAAg+gWQg9gWgwAAIgSABIAAiVQA6gFAtggQAMgJALgKIAkAEIBSAIQAyAAAMgJQASgNAAg4QAAgLgDgKIAOgbQAghBAkg2IAAg1QgrAchNBQIgWAWQgSgHgUAAQgSAAhJBDIgcAYQgPgGgMgLQgYgYgKg1IgMhmQgGg+gQghIgJAAIAAhyIANAFQA8AVAXAAQgPgbgSgaQgkg1gSAAIgJABIAAhaQBAAQBPAhQBNAfAogBQAogBBJAhQBIAiAsgKQAqgKBGgeQAogSAegQIAXApQAeA1gHAoQAEAAAEAEQAEAEAFAAIAAAJQAIhIABiDQAMgKgMAIIgCABIhEAuQAbgjATgbQBMhvhAAJQAbgrACgmQgiAPgvAlIgUAPIAAgBQAEgqABgYQgTAThMBAIgDACQgkABgjgLQgkgMhoBKQhoBJgCAaQgsgKhHgWQhHgVgYgNQgXgNgQABIAAi2QAigUAZgbQAeASA7AxQAwApAoAQIAAgJQg8g5gYgyQgRgkgNhKIAJgTQAVgvBMg4QBghIARgSIgJAAQgPAFhsBFQhpBCgNAAQgZAAgKgfQgHgUgDg0QgHh4gegeIgJAAIAAigIAeACQBUAACDhGIAtgaIA1ANQgMAOgPARQghAjg4A0IAAAJIBpAAQBygXAzgRQAhgLAogUIAbAGQghA2giAmQgwA3g+ApIAAAHQA2gOCAg5QBzg0AagQQgTA7glAzQgtA3gcAoQDMhGCUhlIA9APIAAGDIgzAXQg/AagnAIIgTAEQgugGgMgkQgJgfARgnQgQAEgZAJIgnANQAAgJAEgRQAEgPAAgIQggANiAA2QhdAoguAOIACAFIgUAEQg+ASADAtQCAgnB+AAQBDAABgAWQBfAWA5AAQBSAAAOgCIAFgBIAAGPQgSANgUANQhaA2giBVQBIg5BTAXIAHACIAAFgIgFABQgwALgZAAQhRAAh6iOIgHgJQAogDA7gGQA+gGAjAAQhZgChcgpQgngRg+glQgrg6ABgDIhxhPQA6A/AvB3QAWA0AiBcQgPArggAnQgWAagjAgIg5AzIEDAAQAOAQAOAMQBLBDB3AAIAwgFIAAEaQhLgbiBhUQhbg9glgXQg9gmgSAAIgoAAQBVALBEBuQAlA9A3B0QAzANBHA9QBHA9ANAcIAACGIgsgIQhIgPgcgVIkZAAQBjAIA+AVQAXAIAfAQQgMAcgSA6QgTA7gZAmIAAAJQBOglAugdQA2ggAhgjQAgAHApACIAAL4IwDC0g");
	this.shape.setTransform(51.375,179.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品赤１号の白ひだり, new cjs.Rectangle(0,7.1,102.8,344.9), null);


(lib.前紙の部品赤１号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#4D0019","#6B0309","#E02D4A","#AF2C33","#590207","#1C0005"],[0.086,0.204,0.573,0.729,0.957,1],-10.3,-153.5,0,-10.3,-153.5,324.7).s().p("AoBPOQAZAFAhAEQAqAFASAAQBKAACshMQA4gYCThLIgIAAQg6AagwASQhdAjg6AAQgiAAhPgWQhPgWgxAAQgRAAgsAFIAAhTQArgxAigjQAlgmAjgbIASAAQAlApAgAqQAWAWA1AAQAwAABNggIgCgiIg/AEQggAAgighQggglAYgjIgqAFIAQgFQgigsgNgOQgUgVgrAAQg9AAg2A2QgXAVgXAhIAAiDIBCgcQBTgkAVAAQBDAABoBKQA1AlAbAOQAuAXAsAAIBVgEQBQgEApAAQhqgGg4gRQgfgKgcgPIAngbQA8gpAZghIgJAAQglAahKAGQgXAChDAAIgggkQgegmgOgNQg1g0hQAAQhDAAhAA+QgUATgkAIIgOADIAAi5QAkgEAiAAQBhAACDA2QBPAgBxA/Igvg7QADhFgBgfQgCgygFgjIgJAAQgMAQg1AYIgCABQgDgPAAgOQAAgsAXgpIgMANQhSBWhBAAQgiAAg+gWQg9gWgwAAIgSABIAAiVQA6gFAtggQAMgJALgKIAkAEIBSAIQAyAAAMgJQASgNAAg4QAAgLgDgKIAOgbQAghBAkg2IAAg1QgrAchNBQIgWAWQgSgHgUAAQgSAAhJBDIgcAYQgPgGgMgLQgYgYgKg1IgMhmQgGg+gQghIgJAAIAAhyIANAFQA8AVAXAAQgPgbgSgaQgkg1gSAAIgJABIAAhaQBAAQBPAhQBNAfAogBQAogBBJAhQBIAiAsgKQAqgKBGgeQAogSAegQIAXApQAeA1gHAoQAEAAAEAEQAEAEAFAAIAAAJQAIhIABiDQAMgKgMAIIgCABIhEAuQAbgjATgbQBMhvhAAJQAbgrACgmQgiAPgvAlIgUAPIAAgBQAEgqABgYQgTAThMBAIgDACQgkABgjgLQgkgMhoBKQhoBJgCAaQgsgKhHgWQhHgVgYgNQgXgNgQABIAAi2QAigUAZgbQAeASA7AxQAwApAoAQIAAgJQg8g5gYgyQgRgkgNhKIAJgTQAVgvBMg4QBghIARgSIgJAAQgPAFhsBFQhpBCgNAAQgZAAgKgfQgHgUgDg0QgHh4gegeIgJAAIAAigIAeACQBUAACDhGIAtgaIA1ANQgMAOgPARQghAjg4A0IAAAJIBpAAQBygXAzgRQAhgLAogUIAbAGQghA2giAmQgwA3g+ApIAAAHQA2gOCAg5QBzg0AagQQgTA7glAzQgtA3gcAoQDMhGCUhlIA9APIAAGDIgzAXQg/AagnAIIgTAEQgugGgMgkQgJgfARgnQgQAEgZAJIgnANQAAgJAEgRQAEgPAAgIQggANiAA2QhdAoguAOIACAFIgUAEQg+ASADAtQCAgnB+AAQBDAABgAWQBfAWA5AAQBSAAAOgCIAFgBIAAGPQgSANgUANQhaA2giBVQBIg5BTAXIAHACIAAFgIgFABQgwALgZAAQhRAAh6iOIgHgJQAogDA7gGQA+gGAjAAQhZgChcgpQgngRg+glQgrg6ABgDIhxhPQA6A/AvB3QAWA0AiBcQgPArggAnQgWAagjAgIg5AzIEDAAQAOAQAOAMQBLBDB3AAIAwgFIAAEaQhLgbiBhUQhbg9glgXQg9gmgSAAIgoAAQBVALBEBuQAlA9A3B0QAzANBHA9QBHA9ANAcIAACGIgsgIQhIgPgcgVIkZAAQBjAIA+AVQAXAIAfAQQgMAcgSA6QgTA7gZAmIAAAJQBOglAugdQA2ggAhgjQAgAHApACIAAL4IwDC0g");
	this.shape.setTransform(51.375,179.525);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品赤１号, new cjs.Rectangle(0,7.1,102.8,344.9), null);


(lib.後紙桃の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#F77171","#F70439"],[0,0.988],74.7,-60.9,0,74.7,-60.9,335.2).s().p("AnqUVIAFgBIgRAEMAAAgpzIPuioMAAAAwHg");
	this.shape.setTransform(150.6,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#F78181","#F70439"],[0.02,0.988],-76.5,-81.9,0,-76.5,-81.9,376.6).s().p("An04DIPdCqIAMgCMAAAApzIvpDsg");
	this.shape_1.setTransform(50.125,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙桃の白, new cjs.Rectangle(0,0,201,308), null);


(lib.後紙桃 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#F77171","#FA4B68","#F70439"],[0.067,0.388,0.855,0.988],-2.4,97,0,-2.4,97,295.2).s().p("AALUVIAEgBIv7DwMAAAgwHIPeCqIP7iqMAAAAwHg");
	this.shape.setTransform(100.475,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙桃, new cjs.Rectangle(0,0,201,308), null);


(lib.前紙の部品桃１号の白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],41.6,-63,0,41.6,-63,284.1).s().p("AoBQHQA2AFBggKQBmgLBjgYQD4g6AAhLQAAgQgFgCIgVAAQgVAAgQALQgMAJgOAUQgDgIgGgHQgKgKgKAAQgXAAgdAnQghAwgLAFQgVAMgmAHIgwAGIAVgGQA/gSASgVIAAgbQgGgPgKAAQgKAAgKAHQgJAIgKAMQABgVgDgFQgDgGgOAAQgHAAgZAoQgbAtgqAKQghAIgiAFIgYACIgfgDIAHgBIAAgBQgXAAgwgKIgHgCIgMgCIAAjQQAUATATAaQAfAgA8AAQAyAAAZgZQAZgYAAguQAAhMhkhPQhcg+gmgiIAAhUQAVgaAegcICfiNQBlhcAwhFQBChdAAhaQAAhTgthIQgxhQhHAAQhnAAgwAaQgpAWhEBOIAAj7IANgHIABAAIAAAAQAygbAhgPQBbgpBNAAQB9AAAjBLIAYA0QARAXAlAAQAQAAAKgKQAKgKAAgUQAAgMgKgTIgPgYQAeARAFANIAjAAQAFgKAAgeQAAg+gygwQgzgyhGAAQiJAAh2A5QhZArhKBJIAAigIANgIIAegUIAygiIAdgTQBlg+BXAAQAkAAAyAXQAzAWAQAAQAPAAAHgFQAKgHAAgUQAAgbgLgGQgXgLgVgOIAegMQAKgDAAgNQAAgXgKgJQgLgKgdAAQhBAAgzATQgpAPg0AmQgfAWhLA5IgjAZQgnAbgpAYIAAiQQAFgQAHgQQAWgzAfgeQAqglAZgcQAwg1AAggQAAgdgZgVQgXgUgbAAQgrAAgnAhQgNALgJANIgBi/QAJAWAVAOQAhAXA5AAQBzAAAAieQAAhYhvh6Qg8hChAgxIAAgMIDZA1QAOAdAaAYQAqAnAuAAIADAAIARgCQAPgBATgEQAigIAUAAQApAAAgAgIA4BGQBRBnCNAAQBBAAA5goQAuggAqgQIANADIAACWIghAUIgPAHQg4AchFgFQjDgPAAB2QAAAaAZARQAXAOAgAAQAXAAAZgMQAXgKAEgIIAFAAQgKAIgSAbQgWAgAAAPQAAAVAoAMQAgAKAhAAQAaAAAYgjQANgWAag6QAhhLAfgiIAAHsQg+hngcgmQg4hNhSAAQgiAAgaAZQgZAYAAAfQAAASAfAcQAbAZATAEQg3gHgcAiQgYAdAAAuQAAAjAZASQAVAPAbAAQAfAABcggQBbghAVAAIAhABIACAAIAADqQg4gjgxAAQgkAAgRAPQgUASAAAoQAAAfANAKQAJAGAwAKQgyAwAAAlQAAAXAUAMQAQAKAYAAQAfAAAngnQAPgNANgJIAAF6Ig3gzQgygvgpghQhshWg4AAQgUAAgGADQgIADgJAOIAAA3QAHADAPACQANACAFADIAAAFQgwgBgJAEQgNAGAAAfQAAAYAUAQQASAOAWAAQAZAAAngbQAngbAoAAQAHAAAKADQAuAPBbBTIAGAGIAUATIAAEjQhPgRg7gGIgxAAQAJgIAPgKIAsgbQAkgXAFgWQAGgXgSgQQgRgQgXAAQgQAAgRALQgKAGgUASIAAgFQAPgPAGgPQAEgNAAgUQAAgfgDgDQgDgDgqAAQgrAAgRA2QgSA3AEA5QhLgHhogGIASgHQBOgcAAgkQAAgXgKgOQgLgPgVAAQgbAAghAWIgNAJQAHgFABgDQACgEAAgfQAAg1gpAAQg1AAgUAoQgPAeAABGQAAA8AFAjQAagBAcABQAiACAmAGQBzASCMA2IAHACQB9AyBZA5IAADRQhOhhhdg/QiShiimAAQgvAAgMAFQgPAGAAAdQAAAfApAlQAYAWAVAEQgpAGgYAMQg9AbAAA4QAAAnAoALQASAFAxAAQAtAABVhBQBVhBAoAAQAMAAATAIQA4AYBwBhIAFAEIABABIAeAaIAAMbIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#33026D","#36107E","#6A4CA1","#742EAA","#4B049F","#0D011C"],[0.086,0.204,0.573,0.729,0.957,1],-12.2,-195.6,0,-12.2,-195.6,324.7).s().p("AAYCOIAdgEQgKAFgKAAIgJgBgAg0iNIAGgBIAAABg");
	this.shape_1.setTransform(53.25,221.6603);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品桃１号の白みぎ, new cjs.Rectangle(0,0,102.8,352), null);


(lib.前紙の部品桃１号の白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-33.3,-21,0,-33.3,-21,307.2).s().p("AoBQHQA2AFBggKQBmgLBjgYQD4g6AAhLQAAgQgFgCIgVAAQgVAAgQALQgMAJgOAUQgDgIgGgHQgKgKgKAAQgXAAgdAnQghAwgLAFQgVAMgmAHIgwAGIAVgGQA/gSASgVIAAgbQgGgPgKAAQgKAAgKAHQgJAIgKAMQABgVgDgFQgDgGgOAAQgHAAgZAoQgbAtgqAKQghAIgiAFIgYACIgfgDIAHgBIAAgBQgXAAgwgKIgHgCIgMgCIAAjQQAUATATAaQAfAgA8AAQAyAAAZgZQAZgYAAguQAAhMhkhPQhcg+gmgiIAAhUQAVgaAegcICfiNQBlhcAwhFQBChdAAhaQAAhTgthIQgxhQhHAAQhnAAgwAaQgpAWhEBOIAAj7IANgHIABAAIAAAAQAygbAhgPQBbgpBNAAQB9AAAjBLIAYA0QARAXAlAAQAQAAAKgKQAKgKAAgUQAAgMgKgTIgPgYQAeARAFANIAjAAQAFgKAAgeQAAg+gygwQgzgyhGAAQiJAAh2A5QhZArhKBJIAAigIANgIIAegUIAygiIAdgTQBlg+BXAAQAkAAAyAXQAzAWAQAAQAPAAAHgFQAKgHAAgUQAAgbgLgGQgXgLgVgOIAegMQAKgDAAgNQAAgXgKgJQgLgKgdAAQhBAAgzATQgpAPg0AmQgfAWhLA5IgjAZQgnAbgpAYIAAiQQAFgQAHgQQAWgzAfgeQAqglAZgcQAwg1AAggQAAgdgZgVQgXgUgbAAQgrAAgnAhQgNALgJANIgBi/QAJAWAVAOQAhAXA5AAQBzAAAAieQAAhYhvh6Qg8hChAgxIAAgMIDZA1QAOAdAaAYQAqAnAuAAIADAAIARgCQAPgBATgEQAigIAUAAQApAAAgAgIA4BGQBRBnCNAAQBBAAA5goQAuggAqgQIANADIAACWIghAUIgPAHQg4AchFgFQjDgPAAB2QAAAaAZARQAXAOAgAAQAXAAAZgMQAXgKAEgIIAFAAQgKAIgSAbQgWAgAAAPQAAAVAoAMQAgAKAhAAQAaAAAYgjQANgWAag6QAhhLAfgiIAAHsQg+hngcgmQg4hNhSAAQgiAAgaAZQgZAYAAAfQAAASAfAcQAbAZATAEQg3gHgcAiQgYAdAAAuQAAAjAZASQAVAPAbAAQAfAABcggQBbghAVAAIAhABIACAAIAADqQg4gjgxAAQgkAAgRAPQgUASAAAoQAAAfANAKQAJAGAwAKQgyAwAAAlQAAAXAUAMQAQAKAYAAQAfAAAngnQAPgNANgJIAAF6Ig3gzQgygvgpghQhshWg4AAQgUAAgGADQgIADgJAOIAAA3QAHADAPACQANACAFADIAAAFQgwgBgJAEQgNAGAAAfQAAAYAUAQQASAOAWAAQAZAAAngbQAngbAoAAQAHAAAKADQAuAPBbBTIAGAGIAUATIAAEjQhPgRg7gGIgxAAQAJgIAPgKIAsgbQAkgXAFgWQAGgXgSgQQgRgQgXAAQgQAAgRALQgKAGgUASIAAgFQAPgPAGgPQAEgNAAgUQAAgfgDgDQgDgDgqAAQgrAAgRA2QgSA3AEA5QhLgHhogGIASgHQBOgcAAgkQAAgXgKgOQgLgPgVAAQgbAAghAWIgNAJQAHgFABgDQACgEAAgfQAAg1gpAAQg1AAgUAoQgPAeAABGQAAA8AFAjQAagBAcABQAiACAmAGQBzASCMA2IAHACQB9AyBZA5IAADRQhOhhhdg/QiShiimAAQgvAAgMAFQgPAGAAAdQAAAfApAlQAYAWAVAEQgpAGgYAMQg9AbAAA4QAAAnAoALQASAFAxAAQAtAABVhBQBVhBAoAAQAMAAATAIQA4AYBwBhIAFAEIABABIAeAaIAAMbIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#33026D","#36107E","#6A4CA1","#742EAA","#4B049F","#0D011C"],[0.086,0.204,0.573,0.729,0.957,1],-12.2,-195.6,0,-12.2,-195.6,324.7).s().p("AAYCOIAdgEQgKAFgKAAIgJgBgAg0iNIAGgBIAAABg");
	this.shape_1.setTransform(53.25,221.6603);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品桃１号の白ひだり, new cjs.Rectangle(0,0,102.8,352), null);


(lib.前紙の部品桃１号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#33026D","#2C0D66","#7553B1","#9955E5","#662895","#400387","#0D011C"],[0.086,0.204,0.616,0.729,0.812,0.957,1],-8.4,-146.2,0,-8.4,-146.2,335).s().p("AoBQHQA2AFBggKQBmgLBjgYQD4g6AAhLQAAgQgFgCIgVAAQgVAAgQALQgMAJgOAUQgDgIgGgHQgKgKgKAAQgXAAgdAnQghAwgLAFQgVAMgmAHIgwAGIAVgGQA/gSASgVIAAgbQgGgPgKAAQgKAAgKAHQgJAIgKAMQABgVgDgFQgDgGgOAAQgHAAgZAoQgbAtgqAKQghAIgiAFIgYACIgfgDIAHgBIAAgBQgXAAgwgKIgHgCIgMgCIAAjQQAUATATAaQAfAgA8AAQAyAAAZgZQAZgYAAguQAAhMhkhPQhcg+gmgiIAAhUQAVgaAegcICfiNQBlhcAwhFQBChdAAhaQAAhTgthIQgxhQhHAAQhnAAgwAaQgpAWhEBOIAAj7IANgHIABAAIAAAAQAygbAhgPQBbgpBNAAQB9AAAjBLIAYA0QARAXAlAAQAQAAAKgKQAKgKAAgUQAAgMgKgTIgPgYQAeARAFANIAjAAQAFgKAAgeQAAg+gygwQgzgyhGAAQiJAAh2A5QhZArhKBJIAAigIANgIIAegUIAygiIAdgTQBlg+BXAAQAkAAAyAXQAzAWAQAAQAPAAAHgFQAKgHAAgUQAAgbgLgGQgXgLgVgOIAegMQAKgDAAgNQAAgXgKgJQgLgKgdAAQhBAAgzATQgpAPg0AmQgfAWhLA5IgjAZQgnAbgpAYIAAiQQAFgQAHgQQAWgzAfgeQAqglAZgcQAwg1AAggQAAgdgZgVQgXgUgbAAQgrAAgnAhQgNALgJANIgBi/QAJAWAVAOQAhAXA5AAQBzAAAAieQAAhYhvh6Qg8hChAgxIAAgMIDZA1QAOAdAaAYQAqAnAuAAIADAAIARgCQAPgBATgEQAigIAUAAQApAAAgAgIA4BGQBRBnCNAAQBBAAA5goQAuggAqgQIANADIAACWIghAUIgPAHQg4AchFgFQjDgPAAB2QAAAaAZARQAXAOAgAAQAXAAAZgMQAXgKAEgIIAFAAQgKAIgSAbQgWAgAAAPQAAAVAoAMQAgAKAhAAQAaAAAYgjQANgWAag6QAhhLAfgiIAAHsQg+hngcgmQg4hNhSAAQgiAAgaAZQgZAYAAAfQAAASAfAcQAbAZATAEQg3gHgcAiQgYAdAAAuQAAAjAZASQAVAPAbAAQAfAABcggQBbghAVAAIAhABIACAAIAADqQg4gjgxAAQgkAAgRAPQgUASAAAoQAAAfANAKQAJAGAwAKQgyAwAAAlQAAAXAUAMQAQAKAYAAQAfAAAngnQAPgNANgJIAAF6Ig3gzQgygvgpghQhshWg4AAQgUAAgGADQgIADgJAOIAAA3QAHADAPACQANACAFADIAAAFQgwgBgJAEQgNAGAAAfQAAAYAUAQQASAOAWAAQAZAAAngbQAngbAoAAQAHAAAKADQAuAPBbBTIAGAGIAUATIAAEjQhPgRg7gGIgxAAQAJgIAPgKIAsgbQAkgXAFgWQAGgXgSgQQgRgQgXAAQgQAAgRALQgKAGgUASIAAgFQAPgPAGgPQAEgNAAgUQAAgfgDgDQgDgDgqAAQgrAAgRA2QgSA3AEA5QhLgHhogGIASgHQBOgcAAgkQAAgXgKgOQgLgPgVAAQgbAAghAWIgNAJQAHgFABgDQACgEAAgfQAAg1gpAAQg1AAgUAoQgPAeAABGQAAA8AFAjQAagBAcABQAiACAmAGQBzASCMA2IAHACQB9AyBZA5IAADRQhOhhhdg/QiShiimAAQgvAAgMAFQgPAGAAAdQAAAfApAlQAYAWAVAEQgpAGgYAMQg9AbAAA4QAAAnAoALQASAFAxAAQAtAABVhBQBVhBAoAAQAMAAATAIQA4AYBwBhIAFAEIABABIAeAaIAAMbIwDC0g");
	this.shape.setTransform(51.375,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#33026D","#36107E","#6A4CA1","#742EAA","#4B049F","#0D011C"],[0.086,0.204,0.573,0.729,0.957,1],-12.2,-195.6,0,-12.2,-195.6,324.7).s().p("AAYCOIAdgEQgKAFgKAAIgJgBgAg0iNIAGgBIAAABg");
	this.shape_1.setTransform(53.25,221.6603);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品桃１号, new cjs.Rectangle(0,0,102.8,352), null);


(lib.back_btm = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AggBZQgMgMAAgRQAAgLAIgJQAKgKAMAAQAQAAAMAMQANANAFAcQAPgBALgKQALgMAAgTQAAgVgMgMQgNgMgaAAQgfAAgRAMQgQALgaAdIgQgOQBEhDAjgvIg+AHIgHgWQAvAAAjgEIAJgFIAKALQALAKgQACIg4BAQATgEAOAAQAkAAARARQARAQAAAbQAAAcgPAPQgXAWgjABQghAAgPgQgAgWAzQgFAEAAAGQAAAJAHAHQAKAKAOAAIAJAAQgDgZgJgJQgFgGgHgBQgIAAgDAFg");
	this.shape.setTransform(55.425,14.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AgkBmQggAAgMgMQgNgMAAgQQAAgWAPgOQAMgMAagOQgFgPgBgRIgEg/IAUAAQALACgJAFIACAuQABAVAGAMQAagMAsgMIAKAZQhaAPgfAeQgKALAAALQAAAJAHAHQAGAGAWABIBaAAIAAAUgAAbhGIAJgMIAlAXIgJANIglgYgAAvhZIAKgNIAlAYIgKAMIglgXg");
	this.shape_1.setTransform(34.95,13.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#000000").s().p("AgXBbQgPgPABgbIACgcIgwAAIAAgTIA0AAIADgkIgtAAIAAgSIAwAAIAFg2IAUADQALACgJAFIgHAsIAlAAIAAASIgoAAIgDAkIAtAAIAAATIgwAAIgDAXQgBAVAKALQAKAKATAAQAZAAAIgIQAJgJAAgUQAAgOgGgUIAUgDQAHAbAAAJQAAAegPAOQgOAPgjAAQgbAAgQgQg");
	this.shape_2.setTransform(13.75,14.175);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f().s("#000000").ss(1,1,1).p("AEwh1QghggguAAInBAAQguAAghAgQggAhAAAuIAABNQAAAuAgAhQAhAgAuAAIHBAAQAuAAAhggQAgghAAguIAAhNQAAguggghg");
	this.shape_3.setTransform(33.6,15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF99FF").s().p("AjfCWQgvAAghghQggggAAguIAAhNQAAguAgghQAhggAvAAIHAAAQAuAAAhAgQAgAhAAAuIAABNQAAAuggAgQghAhguAAg");
	this.shape_4.setTransform(33.6,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.back_btm, new cjs.Rectangle(-1,-1,69.2,32), null);


(lib._60 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("AARAIQgPgHgSgI");
	this.shape.setTransform(-1.7,200.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ArouuIAAqqIXRAAIAAJpALpkeIAAGDArotSIAARfALpC/IAAWaI3RAAIAAzR");
	this.shape_1.setTransform(74.475,162.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZIAAzRQAkARASAFQAoANA3AAQBtAABuhVQBuhWAAhVQAAgjgVhFQgVhDAAgWQAAhAAjgrQAYgfA0geQBCgnALgJQAjgcAAglQAAgcgjgtQgpgzgsAAQgrAAgyAZQg7AegcAvIgBgLQgCgGgFAAQAIgbgfgqQgegqhCAJQhCAJggAaQggAZAABMQAABGAkA2QAYAjA4AwQA8A0AUAaQAkAwAAA8QAABfgsA7QgzBFhnAAQg2AAg+geIgUgJIAAxfQBUhNAmghQCliPBLAAQAaAAA8ANQA7ANAnAAIApACQAYABANgDQAjgJAAg4QAAgvgjgqQglgrgsAAQgQAAgWANQgSAKgRADQAkghAFgOQACgGAAgyQAAgegIgMQgMgRgkAAQheAAhDBxQgSAegjBBQggA3gfAbIhtBsIhHBGIAAqqIXRAAIAAJpQgagcgggbQiFhtiiAAQhbAAhQA7QheBFAABqQAABqBGAzQAaAUAyAWIBfApQCBA8BWBdQBdBkBFCeIAAGDQgmgfgjgjQgsgugSgSQg6g4hTAAQhBAAgdAiQgaAfAAA+QAAAuAVAYQAVAZA1ARQg+gFgcAsQgWAiAAA6QAAA5A9AaQApAQA5AAQA2AAApgcQAcgUAfgsQApg5AJgKQAXgZAbgJIAAWagAkZzgIAHAAIAAAAg");
	this.shape_2.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._60, new cjs.Rectangle(-4.9,-1,154.9,327), null);


(lib._50 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("Aroy8IAAmcIXRAAIAAE8ALpFcIAAT9I3RAAIAAv8IAAiRIAAm8IAAh2IAAkdALpyRIAAKfIAADeIAAGUAroo6IAAnY");
	this.shape.setTransform(74.475,162.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZIAAv8IAFAAQAsAAAYgDICxiJICqgUIgKBGQgqAqg6gCQAHAQAoAvQAwA5AUAAQAYAAAfg7QAeg6AAgmQAAgggDgeQgFgngMgiQgYhGgpAAQhBAAjsBhQhGAcg2AUIAAm8QAwAgA8AkQDHB5BVAAQCVAABCheQA8hVAAivQAAijgihAQgvhWiKAAQilAAg9AbQhnAtAACSQAABbArA7QAxBFBcAAQAxAAApgjQArglAAgwQAAgegigwQghgugSgDIAWAhQADAIAAAjQAAAvgRAeQgUAigkAAQgqAAgegaQgrglAAhSQAAhhArggQAjgZBpAAQDKAAAADNQAACCgqBKQgxBWhhAAQkDAAh+jVIAAkdQAthCAugwQCJiPDAgyIgtAAQjHAAiDBZQgZARgUASIAAnYQAbhTAdglQAkgtA5gEQATgCAVAEQBVANAQAEQAPAFAqA0QAqA2geA+QgPAegVAKQgVAKgbgMQg1gYgYgYQgZgYgCgPIAAAmQAABEAJAVQAUA0BNAAQAgAAAlgNIAIgDIAWgJQBNgkAAg/QAAhCgWgyQA/gfALgVQAFgMAAhRQAAhNgYgYQgZgQgagUIAEAGQAVAiAAAbQAAApgnAhQglAggyAEQgLgGgMgFQgygVhBAAQgaAAgYADQhUAJg+AqIAAmcIXRAAIAAE8QgjgjgrgWQhagtioAAQh+AAhoAwQgaANgaAPIgbATQh1BWAACKQAAB+BVBeQBWBdB2AAQBcAAA/hEQAmgpARg4IABgFQAMgqAAgyQAAhkg7gwQg1grheAAQhJAAgVAaQgRAVAABMQAAAXARBEIAJAAQgFhHAcgbQAXgWA1AAQA/AAAkAqQAhApAABCQAAANgCAMQgIAkggAWQgkAZgyAAQhlAAg+g8Qg7g7AAhcQAAhpA3g8QANgPAQgLIABgBQASgNAVgJQBAgdBdAAQBpAABgBEQAZASAuAkQAiAZAbAMIABgFQAVAAAYALIAAKfIgcgKQhtgkhsAAQg5AAglAPQgmAPg6AAQgVAAgUgCQgfgFgagKIh/g/IgKAAQAOBtCtA+QCIAxCTAAQBKAAB+BiIAAGUQgXgYgYgOQglgVg0gGQgfgEhPAAQh4AAhRA9QheBIAACIQAABhA0AuQAnAhA7AAQBWAAAmgyQAigtAAheQAAg7gDgGQgGgMgzgZQAJBDgRArQgVA1g5AAQgmAAgMgaQgJgSAAgvQAAhHArgrQAqgrBFAAQBuAABMBeQAVAbApA5QASAXASATIAAT9g");
	this.shape_1.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._50, new cjs.Rectangle(-1,-1,151,327), null);


(lib._40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(3,1,1).p("ALbr/IAbgSAL2m8IgbgFIsYiZIEDi0IgoBzIDriCIgrCBIgCAGAIQpzIAJgGIBBisAIap5IgBAAIgEALAr1izIAAABAr1AGIAAACAr1MlIAAABALbDAIAMgFAL2FrIgbAM");
	this.shape.setTransform(75.8,116.2625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#000000").ss(1,1,1).p("ALpkNIAAqCIAAk+IAAmLI3RAAIAAEeAroykIAAIjAroIDIAARWIXRAAIAA6vIAAAA");
	this.shape_1.setTransform(74.475,162.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FEFEFE").s().p("AroZZIAAxWIAGAAIDDA8IhGBzIB4A3IA3hzICHBBIgyBuIBkAyIAthuICRA8IgyBfIBpAyIBAhzICHAyIAKAAIAygoIgKj1IhVgjIhBCMIiGg3IBAiMIiAguIg4B0IhugoIA8h4IiCgyIg0BuIhxgwIA+hpIiOg5IgyBuIhqgkIAAgCIAAsbIAAgCILCkXIknhkIAUBVIiqgoIAtBkIjrgtIBuB9Ii1gfIAAAAIAAgBIAAojIBgAsIhGBaIDwgUIgUA8IEYgKIhikIIgMAEIhQCMIiCkOIhaCgIh0hTIAAkfIXRAAIAAGLIjCCGIAAgBIBBirIAAAAIgFgCIj4CLIAAAAIAriBIjrCCIAohzIkDC0IMZCZIAAKCIgiAPIAAgBIgthtIh4AyIAoBpIhuAyIgKgKIgyhkIhzAyIAtBpIhuA3IgyhuIhzA8IAyB8Ih8BBIBACHIKsktIAAavg");
	this.shape_2.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._40, new cjs.Rectangle(-1.5,-1,154.6,327), null);


(lib._30 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALp5YIAAIeIAABFIAABBIAAIsAro5YIAAJBIAADYIAAKzAroCZIAAIzIAADRIAAK8IXRAAIAAt+ALpHaIAApe");
	this.shape.setTransform(74.475,162.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZIAAq8IARgKQArgaCJg5QB7gzA0gmQBOg4AAhIQAAgTgGgnQgGgogIgWQgWAGhVAvQiMBOgoAVQhNAohCAdIAAozIAEgEQAsguA2hVIAGgKQApCOBTA/QBfBIDBAAQAlAAAnghQA1guAVgLIAAg8QgNgGgUgCQgMgCgZAAQgSAAg9APQg8APgfAAQhXAAhhiJQgpg5gdg6IAEgEQAog1AjAAQAqAAAiAVQA4AiANAFIB4AAIAAhQQghhGgwgZQgvgZhhAAQh8AAg6AdQgqAVgnA6IggAuIAAqzIAKgHQAWgQAwAAQBbAAAiAyQAZAlgDBJQgCAogGBGQABAyAjAAQA3AAAbg4QASgnAMhYQAOhnAJgeQAThAApgKQAkgIAtglQAPgNBDg+QBrhkBFAAQAyAABkAjQBkAjA8AAIA9AAQAdgFAAgeQAAgYgdgpQglgygsAAQgZAAgdAHIgtAJQgzAIg8giIAAhGQAQggA3gvQA6gxApgMIAAhaIgyAAQhJAYhvA/QhsA9gvAqQgfAdgyA3Qg0A4gWAVQhWBPhjAAQgkAAgXgyQgVgqAAgwQAAgkAZgyQAZgyAAgTQAAgfgUgEIgyAAQgxAAgbBFQgPApgaBuQgdBlgvAzIgRAPIAApBIXRAAIAAIeIAABFQgTAFgQAHQhrAqgmBpQgvCAguA3QgkArgyAYQhJgogcAAQgPAAg4AaQg8Acg6AlQigBlAABEQAAAXACAIQABAMAHAHQBRgRBbg9QCAhXAdgPIAyAAIAAAyQgzADg5A7Qg+A/AABBQAAAbAoAXQAiAUAVAAQBFAAAmhaIAcg+QARgcAXAAQAmAAA+A8QA8A6AAAbQAAAqgSAcQgMARgeAYQgeAYgLAQQgTAaAAAmQAAAkAKAEQAIADAlgEQApAAAdgWQAOgMAegoQAbgkAYgPQAagRAigEIAAJdQhTgWg5glQgOgJgggnIg/hOQhZhog+AAQgrAAgRAoQgKAYAAAkQAABPBuBjQA6AzBSA9IAABaQgPAAgbAFQgaAFgMAAQgnAAhQgUQhRgUgoAAQgoAAgnAeQgpAfAAAiQAAA4B5AKQA/AFBggGQByAACegoQA8gPAwgJIAAN+gAJynLIiVhbQBKgaAihFQANgbALgrQAKgvAGgWQAbhhAnglQAWgVAggJIAAIsQg5geg+glg");
	this.shape_1.setTransform(74.475,162.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-106.5,111.3,0,-106.5,111.3,301.7).s().p("AgDENIAAodIAHAAIAAIhIgHgEg");
	this.shape_2.setTransform(149.325,27.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._30, new cjs.Rectangle(-1,-1,151,327), null);


(lib._20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALpqyIAAumI3RAAIAALQIAAD2IAAR+AroJgIAAP5IXRAAIAAuBIAAj/IAAuO");
	this.shape.setTransform(74.475,162.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZIAAv5QBJgsCFhCQBjgyBNgfQCAg0BFAAQAmAAB5APQB4APAyAAQAtAABEgPQAtgKAlgDQhaAAh4gtQhTgegegJQg3gPgygCIgQgBQg6AAhVAbIgoANQhBAYgdARQBIg+AugnQBkhRBPgJQBjgMBPgsQA+gnA0ggQg5APhgADQiqAGg7AXQhMAehvBiIhzBlQASgaANgiQAPgqANhOQAOhXAJgdQARg8AiggQhJAMgnAnQgfAfgQA7QgKAjgPBOQgRBGgdAtQg8BfhLBEQgPANgoAfIAAx+QAug1A0hFIADgEIDDAAQBqBlBRA7QAZASAyAfIBjA9IC6AAQiQhAg6gfQgYgNgUgPQg+grgcg2QgkhFhHgsQhQgyhugIIgKgIQA8hNAZgaQBnhvBfgSQi3ANhqAtQhrAtgzBYQgOAXgWAbIAArQIXRAAIAAOlQhcgqiUgsIgIgCIgMgJQhDg2g2hSQgUgehIiHQg0hhgugwQhBhDhfgXQAuBGB/CZQBpCNACBqIgEAPIgBgBQgwgOgVgIQiKgzhOhHQBFBpCBBiQBWBBCsBmIA1AgQgwB1h4BSQhCAthHAWIAEANQAXgFA1AAQB5gBAZgFQAygJAng+QAhg0AShNIAOgXQBiA8AwAhIALAHIAAOOIgmAVQg/gSgSg5QgIgZgChXQgChIgWgiQghgwhZgIIAAAKQBFAUANAcQAFAKAABHQAAAugJBTQgDBKAZBDIAFALIAAAAQgzAXgpAHQgoAGiggEQiigEgWgJIgyAAQBABBBxAWQAXAFAaADQBHAHBjgCQBOgDCbAhIBDAOIAAOBgAn4FZIAvgpQgQAYgVARg");
	this.shape_1.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._20, new cjs.Rectangle(-1,-1,151,327), null);


(lib._10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALp0jIAADFIAACkIAAGDIAACJIAAI1IAAClIAAUtI3RAAIAA1ZIAAinIAAk2IAAnVIAAkwIAAi1IAAnBIXRAAIAACQ");
	this.shape.setTransform(74.475,162.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZIAA1ZIARgPQAugqBbg4QBhg8AnggQBGg6AlhNIAAgzQgoA9hHAlQglAThdAdQhTAagmAZQgTAMgQAPIAAk2QAPgSAQgeQAshUALgMQByiBCGAAQBhAAAdAaIAnAqQAhAlAnAiIAAgUQgRizhQhkQhZhuicAAQhaAAhIAhQghAQgiAaIAAkxQAVgjAcgUQBAguCMAAQAdAAB4gJQB1gBA0AoQhhipirAAQixAAhkAtIgaAOIAAnBIXRAAIAACQQhYAOg2AfQguAhgfASQBAgLBdAuQAcAOAiAUIAADFQjHg4hFAAQizAAikCeQhUBRg+BkIAAAKQAvhmCRgnQBpgcDAAAQCSAAB6AoIAAGDQhVgchnAAQiFAAh3BCQhvA9hHBnIAAAzQAygbA/gnQAxgeAWgKQA5gZCRAAQAAgIAWgJQAZgKAigCQBPgDBMAvIAAI1IgbAAQiyAAidhUQiEhGhPhqIAAAZQAAAiCZCVQCQCNAzAeQA+AkCSAJIARABIAAUtg");
	this.shape_1.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._10, new cjs.Rectangle(-1,-1,151,327), null);


(lib.失敗作の一部１ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(0.1,1,1).p("AgDAHIADgMIAEAM");
	this.shape.setTransform(198.225,68.45);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],32.8,15,0,32.8,15,289).s().p("Al8TOIgHgRQAfgRAXgIQA+gWBigHIjhAAIgejvQAUgKARgEQA2h0Amg+QBEhtBUgLIgnAAQgTAAg8AmQgkAXhYA7IBKkEID3AAIg5g0QgkgggVgZQgggngPgrQAihcAVg0QAwh3A6g+IhyBNQABAEgrA6Qg0AfgkASIhtkbIAdmXIAwgKQBfgWBDAAQCAAAB+AoQADgug+gRIgTgGIACgEQgtgOhegoQiBg2gggNIAEAXQAFARAAAJIgogOQgUgHgNgEIAnjtQBEAdBMAbQgcgpgsg3QgmgygSg7QAZAQB0A0QCBA5A1AOIAAgHQg+gpgwg4Qgigmgig1IAbgHQApAVAiALQAyAQByAXIBoAAIAAgIQg3g0ghgkIgbgeIA0gNIAtAZQCDBHBUAAIAegCIAACgIgJAAQgeAdgHB5QgDAzgHAVQgKAegZABQgNgBhphCQhshFgOgEIgJAAQAQASBgBHQBMA5AVAvIAJATQgNBKgRAjQgYAzg8A5IAAAJQAogQAwgpQA7gyAegRQAZAbAiATIAAC3QgQgBgYANQgXANhHAWQhHAUgsALQgCgahohKQhnhJgkALQgjALglAAIgCgDQhNg/gSgTQAAAYAEApIAAADIgUgQQgvglghgPQABAmAbAqQg/gIBLBuQATAcAbAiQgygjgRgLIgCgBQgNgIANALQABCCAIBJIAAgJQAEAAAFgFQAEgDAEAAQgHgpAdg0IAXgqQAeARApASQBGAeArAKQArAJBIghQBIgiAoACQAoABBNgfQBPghBAgRIAABaIgJAAQgSAAgkA0QgSAbgPAbQAXgBA8gUIANgFIAAByIgJAAQgQAfgGA/IgMBmQgKA1gYAXQgMAMgQAGIgbgYQhJhDgSAAQgUgBgSAJIgWgYQhNhPgqgcIAAA1QAjA2AhBAIANAbQgDALAAALQAAA4ASANQAMAJAyAAIBSgJIAkgDQALAKAMAJQAtAgA6AEIAACXQgJgCgJABQgwAAg9AVQg+AXgiAAQhAgBhThWIgMgMQAYApAAAsQAAAOgDAPIgDgCQg1gXgLgQIgIAAQgGAjgBAyQgBAeADBGIgwA7QBwg/BPggQCDg2BhAAQAiAAAkAEIAAC5IgOgDQgkgJgUgSQhAg+hDAAQhPAAg1A0QgOANgfAmQgRAVgPAQQhBgBgXgCQhLgHgmgZIgJAAQAaAhA7ApIAoAbQgcAPggAKQg4AQhpAHQAoAABRAEIBWAEQArAAAtgXQAcgOA0glQBohLBDABQAVgBBTAlIBCAcIAACEQgXgigXgWQg2g1g9AAQgrAAgUAVQgNANgiAtIAQAFIgqgFQAYAigfAlQgiAighAAIg9gEIgDAiQBNAfAwABQA1gBAVgVQAggqAlgpIARAAQAkAbAlAlIAuAyg");
	this.shape_1.setTransform(59.775,123);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],32.4,-22,0,32.4,-22,287.5).s().p("Am9TOIAvgyQAlglAkgbIARAAQAkApAgAqQAXAVA1ABQAvgBBOgfIgDgiIg+AEQghAAghgiQggglAYgiIgqAFIAQgFQgjgtgMgNQgVgVgqAAQg9AAg3A1QgWAWgXAiIAAiEIBCgcQBSglAWABQBDgBBoBLQA0AlAcAOQAuAXArAAIBVgEQBRgEApAAQhqgHg4gQQgfgKgdgPIAogbQA8gpAZghIgJAAQgmAZhKAHQgXAChBABQgPgQgSgVQgfgmgOgNQg0g0hQAAQhDAAhAA+QgUASgkAJIgOADIAAi5QAjgEAjAAQBgAACEA2QBPAgBxA/Igwg7QAEhGgCgeQgBgygFgjIgJAAQgMAQg1AXIgDACQgCgPAAgOQgBgsAYgpIgMAMQhSBWhBABQgjAAg9gXQg9gVgwAAQgKgBgIACIAAiXQA6gEAsggQANgJAKgKIAkADIBTAJQAyAAAMgJQASgNAAg4QAAgLgDgLIANgbQAhhAAkg2IAAg1QgrAchNBPIgWAYQgSgJgUABQgTAAhIBDIgbAYQgRgGgLgMQgYgXgKg1IgMhmQgGg/gQgfIgJAAIAAhyIANAFQA7AUAYABQgPgbgSgbQglg0gRAAIgJAAIAAhaQA/ARBQAhQBNAfAogBQAogCBIAiQBJAhAqgJQAsgKBGgeQAogSAegRIAXAqQAdA0gGApQADAAAFADQAEAFAFAAIAAAJQAHhJACiCQAMgLgMAIIgDABQgRALgyAjQAbgiATgcQBMhuhAAIQAbgqACgmQgiAPgvAlIgUAQIAAgDQAEgpABgYQgTAThNA/IgCADQglAAgjgLQgjgLhoBJQhpBKgBAaQgsgLhHgUQhHgWgYgNQgXgNgQABIAAi3QAigTAZgbQAeARA6AyQAxApAoAQIAAgJQg9g5gXgzQgRgjgNhKIAJgTQAVgvBLg5QBhhHARgSIgJAAQgPAEhtBFQhoBCgNABQgZgBgKgeQgHgVgDgzQgHh5gegdIgJAAIAAigIAeACQBUAACChHIAugZIA0ANIgbAeQggAkg4A0IAAAIIBpAAQBygXAxgQQAjgLApgVIAaAHQghA1gjAmQgwA4g9ApIAAAHQA1gOCAg5QB0g0AagQQgTA7gmAyQgsA3gcApQBmgjBZgrIB8FeQggALgYAGIgTADQgtgGgMgkQgJgfARgnQgQAEgZAIIgnAOQgBgJAFgRIAFgXQghANiAA2QhfAogsAOIACAEIgUAGQg+ARADAuQB/goB/AAQBDAABfAWQBgAWA5AAIAZAAIg/ExIiIF5QgmgRg9gkQgrg6ABgEIhyhNQA6A+AwB3QAVA0AiBcQgPArggAnQgVAZgjAgIg6A0IEEAAIAVAXIBCD9IgVgOQhcg9glgXQg8gmgSAAIgoAAQBUALBEBtQAmA+A3B0QAkAIAtAiIgmDTIkGAAQBiAHA/AWQAXAIAfARIgIARg");
	this.shape_2.setTransform(150.25,123);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.失敗作の一部１, new cjs.Rectangle(16.9,0,182.7,246), null);


(lib._01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(1,1,1).p("ALp5YMAAAAyxI3RAAMAAAgyxg");
	this.shape.setTransform(74.475,162.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.231,1],-30.7,-23.1,0,-30.7,-23.1,301.7).s().p("AroZZMAAAgyxIXRAAMAAAAyxg");
	this.shape_1.setTransform(74.475,162.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._01, new cjs.Rectangle(-1,-1,151,327), null);


(lib.後紙むらさきの白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#AE63C9","#8F04B4","#31005F","#820291"],[0.333,0.541,0.855,0.988],138.3,-75.9,0,138.3,-75.9,446.1).s().p("AnzUVIAEgBIgRAEMAAAgpzIQBioMAAAAwHg");
	this.shape.setTransform(152.725,153.975);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#AE63C9","#8F04B4","#17005F","#820291"],[0.333,0.541,0.855,0.988],-99.3,-87.9,0,-99.3,-87.9,436).s().p("An+4DIPwCqIANgCMAAAApzIv9Dsg");
	this.shape_1.setTransform(50.3,153.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙むらさきの白, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.後紙むらさき = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#AE63C9","#8F04B4","#17005F","#820291"],[0.067,0.333,0.541,0.855,0.988],-2.5,97,0,-2.5,97,301).s().p("AALUVIAFgBIwPDwMAAAgwHIPxCqIQOiqMAAAAwHg");
	this.shape.setTransform(101.575,153.975);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.後紙むらさき, new cjs.Rectangle(-0.8,0,204.8,308), null);


(lib.前紙の部品むらさきの白みぎ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],35.1,-93,0,35.1,-93,324.7).s().p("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");
	this.shape.setTransform(50.875,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#41014D","#3D006B","#8E1EAD","#D7A3FF","#D795E9","#380159","#0B001C"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-5.1,-41.4,0,-5.1,-41.4,324.7).s().p("AEUDDQADAAADgCQABgBAAAAQAAAAAAABQABAAAAABQAAAAAAABIgIAAgAjriBIgBgCIAGADIgFgBgAkYjCIgDAAQAUgBAWAEIgPABQgNAAgLgEg");
	this.shape_1.setTransform(46.125,67.4883);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品むらさきの白みぎ, new cjs.Rectangle(-1,0,103.8,352), null);


(lib.前紙の部品むらさきの白ひだり = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-27.8,-30,0,-27.8,-30,248.2).s().p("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");
	this.shape.setTransform(50.875,176);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#41014D","#3D006B","#8E1EAD","#D7A3FF","#D795E9","#380159","#0B001C"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-5.1,-41.4,0,-5.1,-41.4,324.7).s().p("AEUDDQADAAADgCQABgBAAAAQAAAAAAABQABAAAAABQAAAAAAABIgIAAgAjriBIgBgCIAGADIgFgBgAkYjCIgDAAQAUgBAWAEIgPABQgNAAgLgEg");
	this.shape_1.setTransform(46.125,67.4883);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品むらさきの白ひだり, new cjs.Rectangle(-1,0,103.8,352), null);


(lib.前紙の部品むらさき = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#41014D","#3D006B","#8E1EAD","#D7A3FF","#D795E9","#380159","#0B001C"],[0.086,0.278,0.573,0.729,0.78,0.957,1],-9.8,-150,0,-9.8,-150,324.7).s().p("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");
	this.shape.setTransform(50.875,176);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.前紙の部品むらさき, new cjs.Rectangle(-1,0,103.8,352), null);


(lib.青作品２号の紙だけ左右反転 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#F3F3F3","#DBDBDB","#000000"],[0,0.882,1],102.2,278.5,0,102.2,278.5,0).s().p("AgBBLIAAiVIADAAIAACVg");
	this.shape.setTransform(102.15,278.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],23.6,-69.1,0,23.6,-69.1,276.3).s().p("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");
	this.shape_1.setTransform(152.375,176.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],24.3,2.6,0,24.3,2.6,276.3).s().p("AAZFOIgBgBIACABgAmPEmIABAAIABAAIgCAAgAmVBxQAAgBAAAAQAAgBAAAAQAAAAABAAQAAAAAAAAIADACgADdBiIgFgFIAHAFgAGUlLIgDgCIAFACg");
	this.shape_2.setTransform(151.7,104.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#F3F3F3","#DBDBDB","#000000"],[0,0.882,1],51.4,176.2,0,51.4,176.2,0).s().p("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");
	this.shape_3.setTransform(51.425,176.15);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#FFFFFF","#9F9F9F"],[0,1],-46.6,-22.8,0,-46.6,-22.8,39).s().p("AgFbXIAAvxIALACIAADLIgKAEIAACYIAKgFIAAKPgAgF7XIADgBIAIAoIgLAKg");
	this.shape_4.setTransform(102.975,176.2125);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.rf(["#FFFFFF","#9F9F9F"],[0,1],-15.9,-20.5,0,-15.9,-20.5,258.7).s().p("AgFAnIAAhOIALAGIAABJIgLgBg");
	this.shape_5.setTransform(102.975,171.525);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-15.9,33.7,0,-15.9,33.7,258.7).s().p("AgFSLIAAjaIALgBIAADeIgLgDgAgFM7IAAixIALAEIAAC3IgLgKgAgFGZIAAi1IALgBIAAC4IgLgCgAgFgwIALAGIAAA/IgLAGIAAAAgAAEhjIgJAAIAAknIADABIAIADIAAEjIgCAAgAgFoaIAAh5IALAAIAAB7IgLgCgAgFr/IAAkMIAIABIADAAIAAEMIgLgBgAgCyKIAIgDIAAArg");
	this.shape_6.setTransform(102.975,117.275);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ左右反転, new cjs.Rectangle(0.5,0.7,201.9,350.8), null);


(lib.青作品２号の紙だけ反転用５ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-33.3,19.5,0,16.6,10.1,281.1).s().p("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");
	this.shape.setTransform(151.25,170.25);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],34.8,5.3,0,34.8,5.3,260.2).s().p("An7QBQA4gQASAGQAeALBGA8QBNBBAAAgQAAAJgHAOIgQAaIADABQAgAAAYgPQAagSAAghQAAgZgMgRQgNgRgggNIAAgDIAvAQIA8AhQAkASAXAIQA+AWA3gMQAWgFAdgOQAOgHAOgIQgLADgUABIgCAAQgmACgZgIQg3gVgmgjQgmgjgRgHQgWgIgMABIgPAAIgBAAQgLAAgMgDIAVgDQAjgFAogKQArgHA9AWQALAEAZANQAZANALADIgggZIgYgSQgUgNgrgQQhPgbgqAOQgNAFgQADQgtAGhDgPIgYgIQANACAJgCIABAAQAPgBAIgGQARgLAAghQAAgcgLgVQgMgWgZgVIALAWQAGAKAAAMQAAAcggALQggALgrgPQgWgIhHglIAAjFIAIgCQAFgCAJABQAWAAAnANQBTAeAvAmQAyAlAVA2QAIARAEATIAAgOIgDgLIgEgMIAAAAIgHgOIgJgiQgFgQgGgLQgQgegVgOQgrgdgIgHQANAAAVAGQATAIAaAPIAoAcIAAgDQgqgzgXgRQgfgXhGgYQhMgcgzAGIAAiMQACABALgHQALgIARgCQASgDAlAcQAnAcBKAaQBDAXAgAZQAgAYAJAiQAEAOAAARIACABIAAghIAAgCQAAgGgDgIIgFgIIgKgbQgHgTgGgIQgMgRgkgRIg3gbIAAgCQA6AGAfgFQArgIAMgdIABgCIgDAAQgkAJgkgDQgngDgwgQQhOgbg2gtQghgagngYIAAj0QAKACAIAEQArAPAmAiQAOANApAwQALANBHAiQA1AbAAAjQAAAbh7gRIBGAcIAuASQBAAWARADQArAJABgdQAAgPgQgTQgJgJgIgGIApAQIAdALIAJAEQBwAnA3gMQAegHAMABQAdgBAvARQA9AVgBAnIAAANIAWgXQANgPgBgNQABgYgjgVQgZgRgxgRQhQgchKAJQhIAJgngOIgOgDQgygWg6gqQhAgugWgJQAgAMAUALQAXANAPAFQBMAbAsgJQAVgFAZgWQAZgVANgDIgDgBQhPALgEAAQghABg0gSQgfgLgfgQQg4geg2gvQhThIhDgXIgmgNIgOgCIAAkuQAEgVAIABIAWABIAOAAIAAgBQAXAIAeASIApAbQAMAHAYAfQANAQAGAKQAIAMgBAEQAAAEgUAMQgVAPABAUQAAAqAuARQAgALAYgEQASgCAYgOIgCgBQgWAHgHgBQgDAAgVgHQgkgNAAgVQAAgKAPgDQAPgEARAGQAQAFAhAQQAfANATABIAYgBIANAAQAiAAANAEQASAGAOAMQASAPAAARQAAAbgkAdIABABQAegLAPgOQAVgSAAgdQAAgRgKgQQgLgSgSgGQgHgDgHgBQAigEAlgYQA7glAEgyIAAgJQgIAVgnATQgSAJgtAQQAPgUACgEQAGgKAAgUQAAgZgPgOQgIgJgigTIAKALQAQARAAAbQABAbg1AsQghAbgjABQgXACgWgJQg9gWgbgiIgJgLQgOgTgRgjQgZgugPgTQgZggghgLQg+gXgfAOIgHAEIAAhDQAOgEATABQAkABAuARQAVAHAaAWQAZAWAaAJQAVAIAzAJIAjAIQgUgIgfgbQgxgqgXgFIAAgBQBSAgAigHIAogKIAPgIQALgGALAFQATAGA6AhIApAYQAkAUAHADIA3AQQADADAsANQg/gbgdgaQhCg+gVgFIAAAAIATAGQBAAOAoACQBBAEA/gTQhYgMgmgIQhDgMgugYQg/ghg0AFQgeACgpAUIBVhCQA0giBTAXIgogbQglgNg7AFQhBAGgYAaIgBACQgTAYgSAMIgCACQgiAVgngBQgMgBgNgCQhhgTgagHQgQgEgSgFIAAh/QANACALgFQASgIASAGIAXAKIAXAMQgVglg7gWQgNgEgEABIgJABIAAg+IAEgBQAPgDARAFQAcALAjAjQAjAjAjAMQAWAIARABIApACIgCAAQglAAgqg1Qgsg6gfgFIAAgBQARAAAZgEQALgDAbAKQAcAKAoAVQAnAWAcAJQAyASAeABQAcACAlgMIgBAAIgZADQgFACgYgJQgagJhig2Qg7ggglgSQgZgMgPgFQgPgFgggIQghgJgEACQgiAFgUABIAAhqIAHACQAiAFAWAAQAbgBA2ATQAsARAJAEQAWAKAjAfIAGgGQg8hEg0gTQgVgHgSACQAjgYArgJQAqgLAnAEIgBgGIgjgMIgBgCQghgJgYAGIg1ANQgUAFgPAGQgiAQgxgHIgDAAIAAiAQBaATBDADQAbABAbgBQAxgDAxgMQAJgDAWABQAUACAeADQA6AJAVgKQAfgPAwgcQgiAGg5gOQg3gNgTgBQglgFgTARIAAAAIAAgDIAAAAQA1hNApgaQBAgoBYAWIAAgCQgWgQgNgFIgqgQQhFgYgrANQggAJgdAmIgzBIQgkAoguARQAJgWADgLQAGgRAAgSQAAgogDgLIgHgaIgEgKQAIBJhMAjQg+AbhAgTIAAkFIQFB2IAAArIgtARQgiAMgggHIhegeQgjgLgTABIAGAMQAWADALAEIAbAMQASAIAMAFQgLAOhAAHQhFAGgVASQAJABCRgKQAngCAjADQA2AFArATIADABIAAEMIgVgIQgggLghAAQgggOgUgYIgNgRQgPgZAAgdQAAgjAbgaQAYgXAigJQgoAHgZAGQgvAMgLAYIgDgBQgFgsgBgrQgFAagLAVQgJAOAAAaIABACIAdAsIAZAfIAUAbIgJAEQANAZALAcIABABIgFACIgbAKQgPAAgUgFQgqgQgqgnQgqgog7gVIgagHIgZgGQAAAAAAABQAAAAAAAAQgBABAAAAQAAAAAAABIgCABQAQAGAhAJQAuAQAWAiIAAADQhAghhWgKQhTgLgbAVIALADQAzgGAsAKQARAEBWAeIA0ASQAmAOAJAGQAXANAhAiIgWAOQglAVgRAHQgUAIg6gLQhAgMgtAHQgDAAgEABQgvAIgXAbIhMBTQAggPAUgHQATgHAcgBQAbAAALgEQAKgDAmACQAlAEAzARQgDAIgSA8QgRA1gGAJIACACQAbgSAsgyQA4hAAZgVQAbgYAegPQAfgRAhgGQA9gLBDAZIAQAFIAAB8QgMgIgOgFQgkgMhQA8QhfBJgfAIQgyANgpACQg5ABg4gSQAWAQAXAUQAVAPAnAOQAgAKAygFIAsgIIATgEQgIAFgXASQgRANgSAIIAAAAIAJADQBBASAogqIAhgoQAVgZAVgMIACABQgOAQgDAaQgEApgDAIQgIAcgKAJQgLAJgUgCIAHAEQALADALgCQAPgEAQgQQAagaABgYQABgUASgWQAUgXATAGQAEACAMAHIAJAGIAAEjIgCgBQgfgKgQgTQgSgUAAgaQAAgOAJgRQADgIAEgEIgcAPQgSAMAAAZQAAANAEAFQACAFANAOIAAABQgbgTgUgYQgVgdAAgWIAAgFQABgFAEgCIgEABQgFACgDADQgHAGAAARQAAAJAFAOQADAKAEAFIgVgcQgMgRgOgJQgVgPgcgOQgagPgDACIACACIgQgBQAeAOAfAUQAXARAOAYQAQAYAOAPQASASAYALQgOgFgFAEQgGAEAAAPQAAATAcAWQAbAVAAgGIAIADQgJgFgDgJQgDgFAAgMQAAgOAFgCQAEgDALAEIAHACQAWAHARAOIAcAXIAABAIgLACQgTAGgIAKQgDABgSAfQgKARgMgEIgGgEQgJgGgKgSIgSgjQgPgagXgOQgSgLgJAAIgVgBIhOgXIBLAdQAyATAEAFQAHAJAFAZIAAAWQgJgfgbgMQgJgDgcgMQgrgQhSgkQBYAwAfAWQALAIACAFQALAQAUAhQANASAYAQQAQAKAQAHIgHgEQgQgCgRAPQgaAWiVgeQDEA2ASgNQAMgHADAAQAMgDAbAKIARAGQgZAFgUAbIgbApIAAAHQASgjAtgBQASgBAiAIIAAC3QhGgmgagEQg3gJhKg6QgygpgkgpIgBAAQAKASALAMQAGAHAAAQQAAAZgsgNIhCgaQgfgJgZAOQgPAHgaAUQhJAjgjgVIAAAFIAgAQQAWAIAYgFIApgOQA8gWBFAYIAWAIQAfAMAVALIBbA3QgkgDgxAEQgmADgOgFIgJgDIAhAWQATANAOAFQAiAMAugIQAtgIAuARQAnANADACIA2AqIAABJQgQgGgpgWQgsgYgNgFQgQgFgVAOQgSAMgEAKQAJgBAUACQAWADALAEQAiAMAaAhQAYAeAbAPIAAC4IgMgOQgUgbgggLQgWgJgTAOQgEADgdAgQgwAxhEgYIgSgGQgagKgIgHQgMgKAAgYQAAgDAEgGQAEgGAAgKIAAgCIgSANIAAABIgZAVQgRALgegKIgggPIAKAJQAKAMAAAPQAAASguASQAXgBAnAHQA+AKAtAQIARAGQAWAHAHAFQASALAAASQAAAJgnASIgDABQghAPgKACIAEACQABgEAsgFIAGgCQAsgFAYgCQAmgEArAMQATAEAJgSQAKgWAJAAQAggFAbAJIAADeQgLgHgNgEIgCgCQAAgLgPABQgMABglAKQgGABgWgCQgWgBgHgEQgVgHgIgSQgFgNAAgbIAAgCQgOARgQALIgWAMIgZgJQgvgQg3g6Ig2hBQAAAJAHAWIAOAqQhIghhKAhQgZAKgRAQQgOALgIANQgJARgCARIAAACIABgBQAEgIAPgRQASgUAHgCQAHgCAJgCQAIgDAXACQAtACARADQAOADApAOIANAEQAsARAGAEQAVANAAAiQAAApg5gBQgngEgagCIgmgCIAAADIAqANQAfAEA6AQQBEAUAfAGQAOADARABIALAGQACAEALAMQAJAOAAAJQAAAXgVAKIAAABIgKAFIALgDQAqgPAsgSIA8gZIAaASQATAOAQAIIAADLIgLgBIgOBPIv7Cqg");
	this.shape_1.setTransform(51.35,178.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],52.8,-45.1,0,52.8,-45.1,337.7).s().p("AgBABIADgBIgCABg");
	this.shape_2.setTransform(11.2,71.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用５, new cjs.Rectangle(-0.9,12,202.4,319.9), null);


(lib.青作品２号の紙だけ反転用４５ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-30.8,-4.2,0,-30.8,-4.2,119.3).s().p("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");
	this.shape.setTransform(123.45,175.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],67,2.9,0,115.8,12.3,281.3).s().p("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");
	this.shape_1.setTransform(52.05,176.875);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],43.3,-66.6,0,43.3,-66.6,337.7).s().p("ABcDYIAGgFIgFAFgAhhjVIAFgCIgDACg");
	this.shape_2.setTransform(20.75,92.625);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0.6,-0.3,0,0.6,-0.3,1.7).s().p("AAIgFIABADIgHADIgJAFIAPgLg");
	this.shape_3.setTransform(86.5,46.3125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用４５, new cjs.Rectangle(0.5,-0.6,148.9,351.6), null);


(lib.青作品２号の紙だけ反転用４ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],4.3,13.6,0,4.3,13.6,48.3).s().p("AhGDfIAAgCIABACgAAnDQIgBgEIABAEgABGjdIAAgBIABABg");
	this.shape.setTransform(101.95,87.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CCCCCC").s().p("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");
	this.shape_1.setTransform(102.025,166.125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],65.9,-11.1,0,115.8,-11.1,276.3).s().p("AoCZyIAAoFQA4gjASAAQAeAABGAjQBNAnAAAfQAAAKgHAQIgQAfIADAAQAggLAYgYQAagbAAghQAAgZgMgMQgNgNgggCIAAgDIAvAAIA8ALQAkAHAXAAQA+AAA3ggQAWgNAdgZIAcgYQgLAHgUAIIgCABQgmAPgZAAQg3AAgmgWQgmgXgRAAQgWAAgMAFIgQAFIAAABIgXAEIAVgKQAkgRAngYQArgVA9AAQAMAAAYAEQAZADALAAIgggOIgYgKQgUgGgrAAQhPAAgqAeQgNAJgQAIQgtAWhDAJIgYAAQAMgDAKgEIAAAAQAQgHAIgJQARgRAAghQAAgcgMgSQgLgRgZgMIALASQAGAHAAANQAAAcggAWQggAWgrAAQgWAAhHgMIAAjFIAIgGIANgFQAXgHAnAAQBTAAAvAUQAyAVAVAuQAIAPAEASIAAgOIgDgLIgEgKIgBgBIgGgMIgJgdQgFgPgGgIQgQgYgVgIQgrgOgIgEQANgFAVAAQATAAAaAHIAoANIAAgDQgqgkgXgJQgfgMhGAAQhMAAgzAXIAAiMQACABALgMQALgLARgJQASgIAlAOQAnAOBKAAQBDAAAgAOQAgAOAJAdQAEAOAAARIACAAIAAghIAAgCQAAgHgDgGIgFgHIgKgXQgHgQgGgGQgMgNgkgFIg3gHIAAgDQA6gNAfgRQArgWAMgiIABgBIgDAAQgkAVgkAKQgnALgwAAQhOAAg2gZQghgPgngKIAAjzIASgCQArAAAmAWQAOAIApAhQALAJBHAKQA1AHAAAkQAAAbh7AaIBGADIAuACQBAAAARgDQArgHABgcQAAgPgQgNQgJgHgIgDIApACIAdABIAJAAQBwAAA3gfQAegRAMgEQAdgKAvAAQA9AAgBAmIAAAOIAWggQANgTgBgNQABgYgjgJQgZgIgxAAQhQAAhKAjQhIAjgnAAIgOAAQgygDg6gWQhBgYgWgBQAhAAAUAFQAXAFAPAAQBMAAAsgZQAVgMAagfQAYgeANgHIgDAAQhPAngEACQghAMg0AAQgfAAgfgGQg4gKg2gcQhTgshDAAIgmABIgOADIAAksQAEgYAIgCIAWgGIAOgFIAAgBQAXAAAeAIIApAMQAMADAYAXQANALAGAIQAIAJgBAFQAAADgUATQgVAXABAUQAAAqAuAAQAgAAAYgNQASgIAYgWIgCAAQgWAOgHACQgDABgVAAQgkAAAAgUQAAgLAPgJQAPgJARAAQAQAAAhAEQAfADATgHIAXgIIAOgGQAigLANAAQASAAAOAGQASAJAAARQAAAbgkApIABAAQAegUAQgUQAUgaAAgcQAAgRgKgNQgKgOgTAAIgOACQAjgQAkglQA7g5AEg0IAAgJQgIAYgnAgQgSAPgtAhIARgfQAGgMAAgUQAAgZgOgJQgJgGgigGIAKAHQAQALAAAbQABAbg1A+QghAngkAOQgVAIgXAAQg9gBgbgXIgJgJQgOgPgRgcQgZgmgPgNQgZgYghAAQg+AAgfAZIgHAGIAAhDQAOgJATgGQAkgLAuAAQAVAAAaANQAZANAaAAQAVAAAzgHIAjgFQgUgCgfgPQgxgZgXADIAAgBQBSAEAigVIAogXIAPgNQALgJALAAQATAAA6ANIAqAJQAjAIAHAAIA3gCIAvgCQg/gEgdgRQhCgngVAEIAAAAIATgDQBAgIAogMQBBgSA/gpQhYATgmAGQhDAKgugHQg/gLg0AXQgeANgpAiIBVhgQA0g0BTgHIgogMQglAAg7AaQhBAcgYAjQgUAggSATIgCACQgiAignAMQgMAEgNACQhhAOgaADIgiADIAAh/QANgCALgJQASgPASAAIAXADIAXACQgVgeg7AAQgNAAgEADIgJAEIAAg+IAEgDQAPgIARAAQAcAAAjAXQAjAXAjAAQAWAAARgFIApgMIgCAAQglANgqgnQgsgpgfAFIAAgCQARgFAZgNQALgGAbAAQAcAAAoAIQAnAHAcAAQAyAAAegJQAcgIAlgZIgBAAIgZANQgFADgYAAQgaAAhigUQg7gMglgFQgZgDgPAAQgPAAggAEQghADgEACQgiASgUAIIAAhqIAHgCQAigFAWgIQAbgKA2AAQAsAAAJACQAWADAjASIAGgJQg8gug0AAQgVAAgSAIQAjgkArgZQAqgaAngKIgBgEIgjAAIgBgCQghADgYAOIg1AfQgUAMgPAMQgiAbgxALIgDABIAAiAQBagMBDgVQAbgIAbgKQAxgVAxgdQAKgGAVgGQAUgGAegHQA6gNAVgRQAfgZAwgtQgiASg5AHQg3AGgTAEQglAJgTAXIAAAAIAAABIAAgDIAAgBQA1heApgpQBAg/BYgIIAAgDQgWgIgNgBIgqgBQhFAAgrAcQggAVgdAwIgzBZQgkA2guAhQAJgaADgMQAGgTAAgSQAAgogDgKIgHgXIgEgJQAIBHhMA8Qg+AxhAAEIAAkFIQFjyIAAArIgtAgQgiAYggAEIheADQgjABgTAIIAGALQAWgFALAAQAKAAARACQASADAMAAQgLAShAAdQhFAegVAZQAJgCCRg8QAngQAigJQA2gOAsAEIADAAIAAEMIgVgBQggAAghAMQgggEgUgRQgHgFgGgHQgPgUAAgdQAAgiAbgkQAYgfAigVQgoAVgZAPQgvAcgLAcIgDAAQgFgrgBgqQgFAcgLAZQgJARAAAaIABACIAdAiIAZAVIAUAUIgJAHQANAWALAXIABACIgFADIgbATQgPAGgUAAQgqAAgqgZQgqgZg7AAQgIAAgSADIgZACQAAABAAAAQAAAAAAABQgBAAAAAAQAAABAAAAIgCACQAQAAAhgCQAuAAAWAbIAAADQhAgLhWATQhTAUgbAdIALAAQAzgZAsgFQARgCBWAAIA0AAQAmABAJACQAXAFAhAXIgXAWQgkAigRANQgUAPg6AJQg/AJguAXIgHAEQgvAagXAiIhMBuIA0goQATgOAcgLQAcgKAKgHQAKgIAmgKQAlgJAzgBQgDAJgSBCQgRA7gGALIACABQAbgbAshCQA4hTAZgeQAbgiAegZQAfgbAhgSQA9gfBDAAIAQAAIAAB7QgMgDgOAAQgkAAhQBYQhfBqgfATQgyAfgpAQQg5AWg4AAQAWAJAXAMQAVAIAnAAQAgAAAygYIAsgYIATgKQgIAIgXAaQgRATgSAOIAAAAIAJAAQBBgFAog4IAhgzQAVggAVgTIACAAQgOAVgDAbQgEAqgDAKQgIAegKANQgLAMgUAFQACABAFAAQALAAALgHQAPgJAQgVQAagjABgXQABgWASgcQAUgeATAAIAQADIAJADIAAEjIgCAAQgfAAgQgNQgSgOAAgaQAAgOAJgUQADgJAEgFIgcAYQgSATAAAYQAAANAEAFQACAEANAJIAAABQgbgKgUgRQgVgVAAgXIAAgEQABgGAEgDIgEADIgIAHQgHAJAAARQAAAJAFAMQAEAKADADIgVgWQgMgMgOgEQgVgHgcgFQgagFgDACIACABIgQAFQAeADAfAKQAXAJAOASQAQAUAOAJQASAMAYADQgOgBgFAHQgGAGAAAPQAAASAcAMQAbANAAgHIAIAAQgJgBgDgIQgDgFAAgLQAAgOAFgEQAEgEAKgBIAIAAQAWAAARAIIAcANIAABAIgLAGQgTAMgIANIgVAoQgKAUgMAAIgGgBQgJgEgKgOIgSgeQgPgUgXgFQgSgFgJADIgVAGIhOAEIBLACQAyADAEAEQAHAGAFAYIAAAWQgJgdgbgCQgJAAgdgBQgpgChTgHQBZAQAeALQAKAFADADQALANAUAaQANAOAYAHQASAFASAAIgLABQgQACgRAUQgaAhiVAVQDEgOASgTQAMgLADgCQAMgGAbAAIARAAQgZANgUAiIgbA0IAAAHQASgrAtgRQASgGAigEIAAC4QhGgOgaAFQg3ALhKghQgygXgkgeIgBAAQAKAPALAJQAGAFAAAQQAAAZgsADIhCgDQgfAAgZAYQgPANgaAcQhJA9gjgJIAAAFQAaAFAGAAQAWAAAYgOQAEgCAlgaQA8gqBFAAIAWAAQAfABAVAFIBbAVQgkALgxAVQgmAPgOAAIgJgBIAhALQATAHAOAAQAiAAAugXQAtgXAuAAQAnAAADABQAFABAxAUIAABKQgQAAgpgIQgsgJgNAAQgQAAgVAVQgSATgEAMQAJgEAUgFQAWgGALAAQAiAAAaAZQAYAWAbAFIAAC3IgMgKQgUgUggAAQgWAAgTAVIghAuQgwBChEAAIgSgBQgaAAgIgEQgMgGAAgYQAAgEAEgHQAEgHAAgKIAAgCIgSAUIgBABIgYAdQgRARgeAAQgHAAgZgDIAKAFQAKAJAAAOQAAATguAiQAXgJAngHQA+gMAtAAIARAAQAWABAHACQASAEAAASQAAAJgnAgIgDACQghAbgKAFIAEAAQABgDAsgWIAGgDQAsgVAYgLQAmgQArgEQATgBAJgWQAKgZAJgEQAggQAbAAIAADeQgLgDgNgBIgCAAQAAgKgPAFQgMAFglAXQgGADgWAGQgWAGgHAAQgVAAgIgPQgFgLAAgcIAAgCQgOAWgQAQIgWAVIgZgBQgvAAg3gnIg2guQAAAKAHATIAOAkQhIgHhKA7QgZAUgRAUQgOARgIARQgJASgCATIAAACIAAgBQAFgKAPgXQASgZAHgFIAQgKQAIgFAXgGQAtgPARgDQAOgCApAAIANAAQAsABAGACQAVAGAAAiQAAApg5ATIhBAQIgmALIAAADIAqAAQAfgIA6gDQBEgEAfgFQAOgDARgEIALACQACADALAJQAJAJAAAJQAAAXgVATIAAAAIAAAAIgMALIANgJQAqgeAsghIA8guIAaAJQATAHAQADIAADLIgLADIAACYIALgFIg3Hjg");
	this.shape_2.setTransform(52.05,167.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-78.4,0,11.1,-78.4,337.7).s().p("AgaFOIACgBIgBABgAGdEmIABAAIgCAAIABAAgAGfBxIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlBiIAGgFIgEAFgAmjlLIAFgCIgCACg");
	this.shape_3.setTransform(52.925,104.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_4.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用４, new cjs.Rectangle(0.5,-37.5,110.3,407.3), null);


(lib.青作品２号の紙だけ反転用３５ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-53.9,4.9,0,-53.9,4.9,216).s().p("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");
	this.shape.setTransform(137.4,171.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],66.8,7.8,0,116.6,20.5,285).s().p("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");
	this.shape_1.setTransform(51.175,179.125);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],52.8,-45.1,0,52.8,-45.1,337.7).s().p("AgBABIADgBIgCABg");
	this.shape_2.setTransform(11.2,71.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用３５, new cjs.Rectangle(-1.2,-6.1,181.1,355.90000000000003), null);


(lib.青作品２号の紙だけ反転用３ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#999999").s().p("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");
	this.shape.setTransform(22.425,167.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],24.3,2.6,0,24.3,2.6,276.3).s().p("AAZFOIgBgBIACABgAmPEmIABAAIABAAIgCAAgAmVBxQAAgBAAAAQAAgBAAAAQAAAAABAAQAAAAAAAAIADACgADdBiIgFgFIAHAFgAGUlLIgDgCIAFACg");
	this.shape_1.setTransform(151.7,104.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],64.8,-19.7,0,115.8,-19.7,276.3).s().p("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");
	this.shape_2.setTransform(52.05,176.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-78.4,0,11.1,-78.4,337.7).s().p("AgaFOIACgBIgBABgAGdEmIABAAIgCAAIABAAgAGfBxIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlBiIAGgFIgEAFgAmjlLIAFgCIgCACg");
	this.shape_3.setTransform(52.925,104.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_4.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用３, new cjs.Rectangle(-66,-26.8,258.3,388.8), null);


(lib.青作品２号の紙だけ反転用２５ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-213.1,-25.2,0,-213.1,-25.2,835.8).s().p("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");
	this.shape.setTransform(265.275,176.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],88.6,-26.8,0,88.6,-26.8,381.5).s().p("AAAAAIAAAAIABAAIgBAAg");
	this.shape_1.setTransform(116.6125,133.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#999999").s().p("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");
	this.shape_2.setTransform(52.05,176.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-78.4,0,11.1,-78.4,337.7).s().p("AgaFOIACgBIgBABgAGdEmIABAAIgCAAIABAAgAGfBxIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlBiIAGgFIgEAFgAmjlLIAFgCIgCACg");
	this.shape_3.setTransform(52.925,104.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_4.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用２５, new cjs.Rectangle(0.5,-10.3,429.5,373.1), null);


(lib.青作品２号の紙だけ反転用２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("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");
	this.shape.setTransform(49.35,174.25,0.5022,1,0,0,0,-120.2,0.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],88.6,-26.8,0,88.6,-26.8,381.5).s().p("AAAAAIAAAAIABAAIgBAAg");
	this.shape_1.setTransform(116.6125,133.825);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#999999").s().p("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");
	this.shape_2.setTransform(25.975,176.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-8.5,-100.6,0,-8.5,-100.6,337.7).s().p("AjeBwIACgBIgBABgADYBHIACAAIgDABIABgBgADbhtIADgBQAAgBABAAQAAAAAAABQAAAAAAAAQAAABAAAAg");
	this.shape_3.setTransform(72.575,126.695);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_4.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用２, new cjs.Rectangle(-0.3,-9.4,170.9,366), null);


(lib.青作品２号の紙だけ反転用１ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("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");
	this.shape.setTransform(133.575,172.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-19.9,35.9,0,-19.9,35.9,342.5).s().p("AAAABIgCgBIAFABg");
	this.shape_1.setTransform(213.35,71.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],26.1,-25.1,0,26.1,-25.1,193.3).s().p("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");
	this.shape_2.setTransform(39.425,176.1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-76.4,0,11.1,-76.4,337.7).s().p("AGdE6IABAAIgCAAIABAAgAGfCFIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlB2IAGgFIgEAFgAmjk3IAFgCIgCACg");
	this.shape_3.setTransform(52.925,102.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_4.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転用１, new cjs.Rectangle(0.9,-6.9,212.79999999999998,358.4), null);


(lib.青作品２号の紙だけ反転完了 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-34.2,23.3,0,17.1,12.5,297.4).s().p("AoQWFIAGgDIgEgBIAEgBIAAjMQAQgKAUgQIAZgUIA+ATQAtAOArAKIAOADIgOgEQgVgKAAgYQAAgIAKgOQALgNACgFIAMgHIAfgHQAfgJBFgaQA7gXAggGIArgTIAAgCQgPABgXAEIAAAAIhDAOQg6AGAAgpQAAgiAVgQQAGgEAtgUIABgBIAMgFQAqgSAOgFQARgFAvgFQAXgFAIACIAQADQAIACASARQAPAQAFAHIAAAAIAAABIAAgCQgGg1hHgYQhKgahKAoIAOgrQAIgWAAgJIg4BFQg3BAgxAWIgZALIgVgKQgSgKgOgQIAAACQAAAcgFAOQgIATgVAJQgIAEgWADQgWAEgGgBQglgGgOACQgOABAAAKIgDABQgOAHgKAIIAAjeQAagMAiAAQAJAAAKAVQAKASATgIQArgPAnAAQAYAAAvABIAEABQAuABAAADIAGgCQgLgBgigLIgCgCIgDAAQgmgOAAgIQAAgSASgNIARgJIAegOQAugUA/gRQAogKAXgBQgvgNAAgTQAAgPAKgNIALgJIggARQgfANgRgJIgYgSIgBgBIgSgMIAAACQAAAKACAGQAEAFABAEQAAAYgNALQgKAKgqASQhFAfgxgtQgegcgEgDQgUgNgWAMQghANgUAdIgMAQIAAi3QAbgSAYghQAbglAjgOQAMgFAVgFQAVgEAKABQgFgLgSgKQgWgMgPAGQgOAHgtAdQgqAagQAIIAAhKQAygsAFgDIArgVQAvgUAuAEQAuADAjgPQAPgHATgPIAggZIgJAEQgOAGgmABQgyACglAFQBJgxAUgNQAVgOAggQIAWgKQBHgeA9APIArAKQAXADAXgKIAfgTIAAgFQgiAYhMgcQgagRgPgGQgagMgfAOIhDAfQgtASAAgZQAAgQAHgIQALgPAKgSIgBAAQgkAug1AuQhJBCg5ANQgbAHhHAuIAAi5QAjgMASgBQAJgBAIACQAhADAPAbIAAgHQgSgZgMgOIgHgKQgQgQgWgCIARgHQAPgGAKgDQAHgCAEAAIAFgBIAPAHQASALDIhIQiYAsgagUQgSgNgQAFIgKAEQASgIASgMQAYgTANgTIAgg1QALgSB8hNQiOBLgYAHQgbAPgJAhIAAgWQAFgaAHgJQAGgKB9g4IhPAdIgWAFQgIgBgTAOQgYAQgOAbIgTAlQgLAWgKAGIgCABIgBABQgNAGgLgQIgVgeQgJgJgSgEIgMgBIAAhAIAcgZQASgQAXgLIAGgCQAMgEAEACQAFADAAAOQAAAKgDAHQgEAIgIAFIAHgDQAAAHAdgZQAcgZAAgSQAAgPgGgDQgGgEgOAGQAZgNASgUQAOgQAQgaQAPgYAXgVQAfgYAfgPIgRACIAEgCQgEgBgbAQQgcASgWAQQgOALgMASIgVAgIAHgRQAFgPAAgJQAAgRgHgFIgIgEIgEgBQADACABAEIAAABIABAEQAAAXgWAeQgPATgTASIgOAMIAAgCIALgMIAEgHQAFgIAAgNQAAgXgTgMQgRgGgLgFIAHALQAKAQgBAOQAAAagSAWQgRAUgfAOIgCABIAAkiIAKgHIAPgLQAUgJAUAWQATATABAWQACAXAZAXQAQANAPAEQAMABAKgFQAHgCACgCQgWAEgKgIQgLgIgIgaQgCgJgEgpQgEgZgOgOIACgBQAVAKAWAWIAhAkQAoAnBDgYIAJgFIAAAAQgSgGgRgLQgXgQgJgFIAJACIABAAIA2AFQAzABAhgPQAogRAVgSQAXgWAXgSQg6AYg6AEQgqACgygIQgEgBgEAAQghgLhXg4QhRg1glARQgQAGgLAJIAAh7IAQgIQBEgeA9AEQAiADAiANQAdAMAdAWQAYATA5A5QAuAvAcAOIAAgCQgGgIgQg0QgSg6gFgHQA0gWAngIQAmgHAKAEQALACAcgCQAcgDAUAGQAUAFAhAMIhOhLQgYgYgvgFIgFAAIgBAAQgvgDhBATQg8ARgUgGQgQgGgjgRIgZgMQAhgmAXgPQAJgGAogSIA0gXQBXgnATgGQAsgPA0ACIAMgEQgcgRhVASQhYAShAAoIAAgDQAWglAtgTIA0gVQAAAAgBAAQAAgBAAAAQAAAAgBAAQAAAAAAgBQgBAAAAAAQAAAAgBAAQAAAAAAAAQAAgBAAAAIgZAIQgSAFgIAEQg9AbgrAsQgqAsgrATQgUAIgQABIgKAAQgLgCgGgFIgFgBIABgCQALgcANgbIgJgEIAUgdIAaghIAegvIAAgBQAAgagIgOQgMgUgFgZQAAAqgHAuIgCABQgMgXgvgIQgagDgpgDQAkAFAXAVQAcAYAAAiQAAAdgQAbQgFAJgHAJQgVAaghARQghADggAPIgWALIAAkNIADgBQAtgXA2gLQAkgHAogBQCSgFALgBQgXgRhFABQhBgBgNgNQAOgFARgKQASgLAKgEQALgEAXgFIAGgPQgUACgjAOIhgAnQghAKgigHQgRgEgdgJIAAgeIQaj/IgCEbQgQAHgQACQgxALgvgQQhOgaAIhLIgDALIgHAaQgDALAAAoQAAATAFAQQADAKAKAWQgvgMglgmIg0hCQgegigggHQgsgJhGAfIgrAUQgNAHgXASIAAADQBaggBBAiQAqAWA1BFIABADIAAADIgBgBIgBgBQgTgNglAIQgSADg5AUQg6ASgigDQAwAXAhALQAVAIA7gNIAwgJIADgBQAWgDAJACQAwAHAwgBIABAAQAAAAABAAQAAgBAAAAQAAAAABAAQAAAAAAABQAcgCAcgEQAygGBAgSIAggJIADgCIALgDIAACAIgDABQgyALgjgMQgQgFgTgDQgIgCgugFQgZgEgiAMIgBADIgjAPIgBAFQAogIAqAHQAtAGAjAUQgSAAgWAKQg1AXg9BJIAGAGQAkgiAXgNQAJgFAtgUQA3gYAbgCQAWgCAigKIACAAIAGgCIAABrQgUAAgjgCQgEgBgiAMQggAKgPAIQgQAGgZAPQgmAVg8AnQhkA/gbALQgYAMgEgCQgWgCgFABIAAAAQAmAIAcgEQAfgEAygWQAdgNAogZQAmgYAdgNIADgBQAagMAMABQAYABATgCIAAACQghAJgtA+QgqA4gmAEIgBABIAqgGQAQgDAWgJQAlgRAjgmQAkgnAcgNQARgHAQABIAEABIAAA+IgIAAQgGgBgNAHQg8AagWAnQAHgCASgLIAWgMQAUgJASAHQALAEANgEIAAB/IgkAMQgaAKhiAdQg3AQgsgYIgBgBQgUgLgUgXQgYgZhDABQg8AAglARIgpAfQBUgeA1AcIBWA6QgpgQgeAAQg0ACg7AiIgHAEQgvAdhEAUQgnAKhaAVQBBANBCgLQAsgHBJgYIAIgCIAAAAIgIAEQgYANg4A6QgeAdhBAgIAygTQAmgOASgJQAGgCAkgZQAlgYAFgDQA7gnATgJQAMgFALAEIAPAHIApAFQAjAFBUgpIAAABQgYAIgyAuQggAfgUAKIAkgLQA0gPAUgKQAbgMAagYQAagYAVgKQAxgVAjgFQAUgCAOACIAABEQgDgDgEgBQgfgKg/AbQgiAQgaAiQgOAUgaAxQgSAkgOAVIgKAMQgbAkg+AcQgPAIgPACIgKACIgMABQghgBgfgVQg1gnABgbQAAgcAQgRIALgMQgjAVgJAKQgOAQAAAZQAAAUAFAJQACAEAQATQgugMgTgIQgmgPgKgTIAAAJQAFAxA7AfQAmAVAjABQgHAAgHAEQgTAIgMATQgJARAAASQAAAcAVAQQAQAMAfAGIABAAQglgXAAgcQAAgQATgRQAPgOARgHQANgHAjgDIAGAAIALgBIANgBIAHAAQAVgDAegQQAigSAQgIQARgHAQACQAQACAAALQgBATgkARIgZAKQgHAAgWgDIgDABQAZAKASABQAZACAggOQAwgWAAgqQAAgUgWgMQgUgLAAgDQAAgFAIgOQAGgKAMgQQAagiALgIIArgfQAfgVAWgKQAAgBABACIANgBIAWgEQAJgBAEAVIAAEtIgOAEQgEABgjAPQhEAdhWBSQg3A1g5AiQgfAUgfANQg1AXgiADIhUgCIgEABQANABAaASQAaATAWADQAtAFBNgiQAPgGAXgPQAVgOAhgOQgYAKhAA1Qg8AvgzAaIgOAGQgnAShKgDQhKgChTAkQgxAXgaATQgjAYAAAYQAAAOANANIAXAVIgBgMQAAgnA+gbQAwgWAdgCQAMgCAfAEQA3AGBygyIAKgFIAdgOIAqgUQgJAHgIALQgQATAAAQQAAAbAtgLQAQgGBBgcIAwgXIBGgiQh8AdAAgaQAAgkA3ghQBHgpAMgOQAqgzANgOQAngmAsgVIASgGIAAD0QgnAagiAfIgeAZQguAhg7AaQgxAVgoAHQgkAHgkgGIgDABIAAACQAMAcAsACQAgADA7gMIAAADIg4AfQgkAVgNATQgGAIgHATIgKAcIgFAJQgDAIgBAGIAAACIAAAhIADAAQgCg2AvgoQAhgdBEgeQBMghAmgfIATgOQAZgRANAAQASABALAGQALAHACgCIAACMQg0AAhNAiQhHAfghAaQgWATgsA4IAAACIAqgeQAagTAUgJQAVgJANgBQgJAJgqAgQgXARgQAfQgFALgGASIgKAhIgLAbIgCANIAAANQARhPBCg5QAxgpBVgmQAngRAYgDIANgBIAIACIAADFQhIAsgWAKQgtAUghgIQgfgJAAgcQgBgMAGgKIANgXQgaAYgNAVQgMAYAAAcQABAiARAJQAOAIAggGIgXAKQg2AQgoADQgcACgVgFQgsgMhQAkQgsAUgUAPIgYAVIgiAcQAMgFAZgPQAZgPALgFQA/gbArACQA0AIAsAAQAAgBAAAAQAAAAAAAAQABAAAAABQAAAAAAAAQgWAGgQABQgNABgWAKQgRAHgnAoQgnAog3AYQgaALgmABIgCABQgVABgMgCIAbAMIABAAQAeALAYADQA3AHA/gbQAXgLAmgXIA8glIAvgVIAAACQgfARgOASQgMASAAAZQAAAhAbAPQAYANAggDIADgBIgPgZQgIgNABgJQgBggBQhKQBGhCAfgNQATgIA4AKIgJHvg");
	this.shape.setTransform(156.8,172.35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],35.2,10.8,0,35.2,10.8,266.3).s().p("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");
	this.shape_1.setTransform(52.15,178.825);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転完了, new cjs.Rectangle(-0.9,18.5,210.6,313.8), null);


(lib.青作品２号の紙だけ反転おさえつけ完了 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#CCCCCC").s().p("AC/JrQgkgFhLgOIgvgJIhAgKQgJgBgFACQgDACgIALQgKAOgXAFQgMACgagBIgagBQgOgCgKgFQgLgHgHgNQgGgNABgOQABgOgDgEQgDgFgHgCIgOgCQgUgCgQgMQgRgNgCgTQgBgLAFgLQAFgLAKgHQATgOAaAFIANADQAJACAFAAQAIAAANgFQAOgHAGgBQASgCAWANIASAMQAKAHAIADQALAFAPADIAcAEIAjAJIAjAKQBJAUBHAGQAqADAQAIQAPAHAJALQAJANAAAPQgBAOgLALQgKALgOAFQgMAEgRAAQgNAAgRgDgAjAE/QgNgFgIgNQgJgNACgOQACgKAGgJQABgLAIgJIgGgCQgZgHgJgRQgEgJgBgOIAAgZIgDgaIgFgbQgDggAMgTQAIgLANgGQAMgHAOAAQAPgBAMAHQAOAGAHAMQAGALACAVIAJBRQADATgDALQgCAJgFAHIAIADQAVAHAHAUQADAJgCALIgBACQADAMgEAKQgHARgWAKQgQAIgPAAQgNAAgMgGgAhylqQgKgGgGgJQgHgKAAgLQAAgWAVgOQALgHAMgDQgSgIgKgDQgMgDgTgCIgfgEQgmgJgKgZQgFgMADgMQghADgSAAIgBheIARgCIBDgEQAmgDAcACQArADAPAVQAIALgBAPQgBAPgJAKIgCACQATAFAUAIQAbALAJANQAHAKAAAOQABAHgBAGIACABQAMAKAEANQADAMgFAMQgFANgLAHQgMALgSABIgBAEQgIARgUAIQgNAGgNAAQgPAAgOgIg");
	this.shape.setTransform(47.8013,250.0143);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-32.9,-68.5,0,17.4,-79.1,297.4).s().p("AoKHxIgBACIAAgBIAEgaIgBi4QARgKATgQIAagUIA+ATIAwAOIAHABIASAFIAAAjQgegCgOAEQgPAEgKAKQgLALgBANQgBANAIAMQAIAMAMAGQARAJAjACQAjABBJgCQBMgBA+gDQA+gDAugEIHvgIIgEDogAoIhkQAbgNAiABQAIAAALAVQAJASATgIQAsgPAmAAIAHAAIAAApIAABTIgMgMIAAACQAAAcgGAOQgHASgVAKQgIADgXAEQgWAEgGgBQgkgGgOABQgPABAAALIgCAAQgOAHgLAIgAoImHQAcgRAYghQAbglAjgOQAMgFAUgFQAWgEAKAAQgDgGgHgGIgBAAIgBgBIgMgHQgVgMgQAGQgNAHgtAdQgrAagQAIIAAhKQAygtAFgCIArgVQAvgUAuAEIAGAAIg4FbIgGAhIgcgYQgTgNgXALQggAOgVAdIgMAQg");
	this.shape_1.setTransform(158.35,261.7423);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-39.1,-61.6,0,11.2,-72.2,297.4).s().p("AmDIzQgjgCgRgJQgMgGgIgMQgIgMABgNQABgNAMgLQAKgKAOgEQAOgEAeACIAAgjIAAhUIAPAEIAOADIgOgFQgKgEgFgIIAAgmIADgFQALgNADgFIAMgHIAfgHQAfgJBFgaQA7gXAggGIArgTIAAgDQgPACgXAEIgBAAIhCAOQg6AGAAgqQAAghAVgQQAGgEAtgVIABAAIAMgFQAqgTAOgEQARgFAvgFQAYgFAIACIAQADQAHABARASQAQAPAFAIIAAAAIAAABIAAgCQgGg1hGgYQhLgZhKAnIAOgqQAIgWAAgJIg4BEQgaAfgZAVQgcAWgZALIgZAMIgWgLQgKgFgJgIIAAgpIAAhTQAYgBAoACIAFAAQAuACAAADIAFgCQgLgBghgMIgDgBIgCAAQgmgOAAgIQAAgSASgNIARgJIAegOQAugVA/gQQAngKAYgCQgvgMAAgTQAAgPAKgNIALgKIghASQgeANgSgJIgYgSIAAgBIgTgMIAAACQAAAKADAFQAEAGAAADQAAAYgMAMQgLAJgpATQgiAPhVAPIA4lbIAAhRIBTgBIGSgHIgLAIIgTANIgDACQgcATgaANIgNAGQgNAGgSAEQgiAHgxgCQgwgBgzAOQgcAIgeANQgxAWgaAUQgjAYAAAYQAAAIAEAHQADAGAGAFIAWAWIAAgNQAAgmA9gcQAxgVAdgDQAMgBAfAEQA0AFBsgtIAJgEIAAgBIAKgFIAdgNIAAAAIAXgLIANgGIAGgDIgCACQgIAGgHAJIgCADIgGAIQgFAHgCAHQgBAFAAAFQAAAYAggFIANgDQAQgFBBgdIAUgJIARgIIALgFIACgCIBEggQghAIgZADQhCALAAgUQAAgLAFgLIAEgHQAGgJAKgJIB5gCICCgCIABAAIAAA1QgVAPgTARIgQAOIgFAEIgaAUQgtAig7AaQgxAVgoAHQgkAGgkgFIgEABIABACQAMAcAsACQAgADA7gMIAAACIgCABIAAAAIg2AfQglAUgMAUQgGAIgHATIgKAcIgFAJQgDAHgBAHIAAACIAAAhIADgBQgCg1AvgoQAhgdBEgeIACgBQBKghAmgeIATgOQAYgSAOABQAPAAAKAFIAAAtIARgBIAABnQg0AAhNAiQhIAfggAaQgNALgUAXIAAABIgXAaIgLAOIAAACIArgeIABgBIACgBIAAgBQAYgRATgIQAUgJAOgBQgJAIgrAhIgKAIIAAABIgCACQgPAPgLAWQgFALgGASIgKAgIgMAbIgBAMIAAAOIABgDQARhKA9g3IAEgDQAYgVAigUQAhgUArgSQAngRAXgEIAOAAIAIACIAADEQhIAsgWAKQgtAUghgIQgggJAAgcQAAgMAGgKIAMgXQgaAXgMAWQgGAMgDANQgDANAAAOQAAAhARAJQAPAJAggGIgXAKQg2AQgoADIgVABQgQgBgNgEQgXgGgkAIQgcAHglAQQgoASgUAPIgEACIgYAUIghAdQALgFAagPQAZgPAMgFQA9gcAsACQAzAIAqAAIACAAQAAAAABAAQAAAAAAAAQAAAAAAAAQAAAAABABQgWAGgQABQgNAAgWAKQgSAIgmAnQgmAog4AZQgTAIgYADIgWABIgBABQgVABgMgCIAbAMIABAAQAeALAYADQAcAEAegGQAcgFAggOQAXgKAmgXIA7gmIAwgVIAAADQggAQgNATQgMARAAAaQAAAgAbAQQAYANAggDIADgBIgQgZQgHgNAAgKQAAgfBQhKQAiggAZgTQAagVAQgHQATgIA4AKIgEFbInuAIQgwAEg9ADQg/ADhMABIhHABIglAAg");
	this.shape_2.setTransform(164.5444,246.4446);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-33.4,85.9,0,16.9,75.3,297.4).s().p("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");
	this.shape_3.setTransform(160.65,108.025);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-7.6,-190.3,0,-7.6,-190.3,819.2).s().p("ABKBDIgJgFQgMgCgRgDIgcgHIgHAHQgKAHgPAEQgQADgPgDQgQgDgKgLQgJgIgHgTIgLgZQgGgNgBgJQgCgRALgPQALgPARgFQAQgFARAEQARAEALAMIACACIAGABQALAAAQAGIAcAIQANAEAbAFQASAFALAJIABBdQgagBgQgIg");
	this.shape_4.setTransform(7.6846,190.3934);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-32.4,-52.5,0,17.8,-63.1,297.4).s().p("AoKKUIAAABIgKAOgAlFGcIAAgCQAAgHAGgKIAAAVIgGgCgAIVoCIAAAqIg5ABQAbgXAegUgAEmnoIAMgHIAIgBIgDABIgLAFIgRAIIALgGgAk/n6IAAAEIgGAAIAGgEgAGwphQAngmAsgUIASgHIAABgIiCACIAdghg");
	this.shape_5.setTransform(156.1,248.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#CCCCCC").s().p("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");
	this.shape_6.setTransform(44.7125,177.325);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],-99,-209.9,0,-99,-209.9,819.2).s().p("AAuApQg3gTgQgDQgUgEgaARIguhVQA5gOA5AKQAxAKAEACQAFACA/AgIAABJQgVgEgzgRg");
	this.shape_7.setTransform(99.075,209.9417);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],55.1,-65,0,55.1,-65,285.8).s().p("AmYJCIAqgBIgqAFgAmXI3IBZAEIhMAAIALACIgZADgABQD0QgogcgUgEQgYgFgNACIgRABQgMAAgOgBIAYgEQAmgGArgNQAhgEApAEIAABOQgVgJgSgLgAB0AfIADgBIAAABgAinkiQg0gKgrgQQgbgLgYgMQgkgVgsgRIAAjMIAUADQAxAJApAbQAQAKAsAmQANAKBOAXQA6ASABAfQgBAWiGgGQAZAHAzAMIA0ALQBGAPARABIAAA8QgmALgoABIgDAAQgqAAgzgMgABxmpIgOgDQg4gOg/gfQhHgigYgGIgBAAIAAAAQAkAHAXAJQAYAJARAEQBTASAxgNIAAAAICzgYQgOAHgVAOIgUAOIh5AkIgLACIALAEIAAADIgGgCgAEun4IBrgPIhrAgg");
	this.shape_8.setTransform(19.4,257.15);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],75.3,-17,0,75.3,-17,323.7).s().p("AlcQmIAZgDIgMgCIBNAAIAAAFIgxABIgpABIgMAAgACEMfQgQgDgWgHIgQgLIBjAbQgWgCgXgEgADFBCIgSgHIgLgEIALgCIBVgUQAQgFATgLIAUgNQAVgOAOgHIAHgDIAAACIAAARIAABkIAAAAIgOABQg1AAhhgigACzhyIAABYIgGAAIgBAAQgjADg5gMQgjgHgigMQg9gUg8gjIgcgRIgBAAIgcgPIFAgFIAQAUQgRAAgLgFIAAAEIAiALIADABIgFgHIAigbQBcAoATgFIArgNIAABpIAAAAIhhAQgABcl+QgTgEgRgGQgxgPgYgXIgLgLIgHgIQgPgRgSgaQgfgtgRgRQgggegrgJQhMgRgnARIgKADIAAhDQASgEAYgCQAtgBA6ANQAaAGAhATQAfAUAhAHQAaAGA+AGIAtAFQgZgIgogYQg8gmgdgDIAAgBQBgAYAsgIIAFgBIACgBIAwgLIASgKQAOgGAOADQAXAEBDAbIAGACIA1AUIAoAQIAACbIg1ATIAXgZQAHgLAAgUQAAgYgTgNQgLgJgqgPIAMAJQATAQACAbQACAbhAAuIgDACQgpAegtAFIgLAAQgXAAgWgEgAEVqiIAAgBIAYAFIA5AFIADAAIAAAhQg+gogWgCgAEkrVQhOgbhCAJQgmAEgyAXQBkhFAGgDQBAgnBqAQIgzgXQgvgLhKALQhSALgdAcQgPARgPAMIgRAMIgEABQgkAXgqAEIgLABIgfgBQh6gMgggEQgVgCgXgFIAAh/QARACAOgGQAVgJAYAEIAcAJIAeAJQgagkhKgPQgQgEgHABIgLABIAAg+QAEABACgBQATgFAVAEQAjAJArAfQAsAhAtAJQAbAHAVgCIAzgBIgBgBQgvAEg1gxQg3g3gngCIAAgCQAWgBAfgGQAOgDAhAHQAkAHAyASQAwATAiAHQA+ANAmgBQAjgBAvgOIgCgBIgfAGQgGACgegGIgkgLIAOgvQApgRAYgIQAYgKAkgDQAjgDANgEQAIgDAUgBIAACRIAAAxIAACiIAAAAQgngHgegLg");
	this.shape_9.setTransform(13.4625,208.5375);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],17.8,10.2,0,17.8,10.2,323.6).s().p("AmMMIIAAgWIgBioIAfgGIAfCjIAFAaIhCAMgAEnh/IgGgCQgMgHgNgQQgQgagGgHQgLgOgOgJIAlg8QAjATAAgHIAJABQgLgDgFgIQgCgGAAgLQAAgOAGgDQAFgDANADQADgBAGACQAbAEAXANIAjASIAABAIgQAEQgXAIgKAKQgDACgXAiQgLAPgNAAIgEAAgACoi6QgLgBgkgJIgBAAQg0gMhmgZIBHgGQA5AKAlAJQA/ANAEAFQAJAJAGAYIAAAWQgLgfgigIgAjWk5IAAAAIANAEQAWAEAvAGQADABAYADIAhAFIAmA5IhbASIgCAJIAAgJQgLAWgwAYIgcAMgAGLlCQgmgGgWgQQgWgSAAgaQAAgOALgTQADgIAGgEQgNAIgWAJQgXAQABAYQgBANAFAGIAUAPIAAACQgRgIgOgJIgHgFQgLgHgJgJQgcgZAAgXIAAgEIABgBQABgFAFgDIgGACQgFADgEADQgJAHAAARQAAAJAGAOQAEAJADAEIgYgZQgPgPgRgIQgbgMgkgLQgggKgEABIACABIgTABIgVAlQhuAAgugDQgpgDgigFIAAihIAVAAQAcAMAdASQAZAMAyAJQAoAIA9gNIAkgJIAUgEIAYgHQgLAHgdAVQgVAOgWAKIAAABIALACQBSAJAygvIApgrQAagbAbgPIACABQgTARgDAbQgFAogEAKQgIAdgOAJQgNALgaAAQACACAHABQAKACAJgCIAJgCQASgGAUgSQAggdABgXQACgVAWgYQAagaAZAFQAEAAAPAGIAMAFIAAEjIgDgBgADqlMIARAFQgRgDgIAGgAjWp6IAAiQIADgBIABAAIAcgBQAwgBA/AKQgEAJgXA+QgUA3gIAJIACACg");
	this.shape_10.setTransform(71.05,180.0906);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ反転おさえつけ完了, new cjs.Rectangle(-22.6,17,235.9,307), null);


(lib.青作品２号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],23.8,-69.1,0,23.8,-69.1,276.3).s().p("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");
	this.shape.setTransform(152.175,176.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],35,-25.1,0,35,-25.1,258.7).s().p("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");
	this.shape_1.setTransform(52.05,176.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-78.4,0,11.1,-78.4,337.7).s().p("AgaFOIACgBIgBABgAGdEmIABAAIgCAAIABAAgAGfBxIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlBiIAGgFIgEAFgAmjlLIAFgCIgCACg");
	this.shape_2.setTransform(52.925,104.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_3.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品２号の紙だけ, new cjs.Rectangle(0.5,0.7,201.9,350.8), null);


(lib.下は切らないで = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF6486").s().p("AgzAiQgEgJAAgdQAAgXACgWIALADQAHACgGADQgCAVAAAQQAAAWADAIQACAKAGAAQAGAAAEgJIAGgNIALAIQgFAMgGAHQgHAJgIAAQgOAAgGgQgAAPgjIALgGQAYAaAGAjIgOAEQgHglgUgWg");
	this.shape.setTransform(73.3,24.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF6486").s().p("AgQA6IgEgMIANAAQAbAAAGgHQAHgGAAgHQgBgHgFgFQgFgFgLAAQgXAAgUAXIgLgBIAGg5IALACQAGACgGACIgDAjQATgQAYAAQAOAAAJAIQAHAHAAAMQAAAMgJAJQgLALgdAAgAgfgvIAEgKQAQAEAZAJIgGALQgSgIgVgGg");
	this.shape_1.setTransform(61,24.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6486").s().p("AgYAOQgHgHgBgGQABgFAFgFQAjgiAKgRIAKAIQAFAGgHgCQgJANgiAgQAAABgBAAQAAABgBAAQAAABAAAAQAAAAAAAAQAAADACACQAeAYATAVIgLAKQgTgWgbgYg");
	this.shape_2.setTransform(51.25,24.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF6486").s().p("AA0AmIAAgrQAAgJgGgFQgFgFgJAAQgIAAgIAIQgEAEgEALIAAAnIgPAAIAAgtQAAgHgGgGQgEgEgJAAQgIAAgIAHQgGAGgCAHIAAAqIgQAAIAAhKIAQAAIAAAOQAMgPAPAAQAOAAAIAIQADAFAEAGIAGgIQAKgLANAAQAQAAAHAHQAJAJAAALIAAAwg");
	this.shape_3.setTransform(39.025,25.675);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF6486").s().p("AgcAcQgMgLABgRQAAgPAMgMQALgLARAAQASAAALALQAHAHACAIIgRAAIgFgHQgHgGgJAAQgKAAgIAHQgGAHgBALQAAAMAHAHQAHAHALAAQAKAAAHgHQAFgFAAgGIASAAQgDALgIAJQgLALgTAAQgRAAgLgLg");
	this.shape_4.setTransform(26.6,25.775);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF6486").s().p("AgTA5IAthiIhDAAIAAgPIBTAAIAAAPIgrBig");
	this.shape_5.setTransform(15.425,23.75);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF6486").s().p("AgDAIQgPgJgKAAQgLAAgGAHQgHAIgBADIgOgJQAGgJAJgIQAKgKANAAQANAAAQAKQARAKAMAAQAJAAAJgIQAEgEAEgHIANALQgHAJgIAIQgLAKgPAAQgLAAgTgMg");
	this.shape_6.setTransform(1.375,23.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF6486").s().p("AgeAuQgKgJgEgQIARAAQADAKAGAGQAGAGAMAAQAOAAAHgHQAIgIAAgLQAAgMgGgFQgIgIgMAAQgSAAgJALIgRAAIAGg8IBLAAIAAAPIg+AAIgEAiQAMgMATAAQASAAAMALQAKAKAAAQQAAARgLALQgNANgVAAQgTAAgLgMg");
	this.shape_7.setTransform(-12.875,23.875);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF0033").s().p("Au5EpQgGAAgFgFQgEgEAAgHIAAgIQgCgDAAgEIAAohIABAAIAAAAIABgBIgBgFQABgDADgDQAEgFAGAAIdnAAQAEAAADACQAEgCAEAAQAHAAAEAFQAFAEAAAHIAAIxQAAAHgFAEQgEAFgHAAgAu8D/IgBAAIAAABIAGATIAAABIACAAIAAgBIAAgBIgGgTIAAAAIgBAAIAAAAgAurD/QADACABAEIAAAFIdTAAIAAoTIAAAAI9XAAg");
	this.shape_8.setTransform(189.15,29.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AA2EjIgBAAIAAgBIAAgUIAAgBIABAAIABAAIABABIAAAUIgBABIAAAAIgBAAgABhEfIgBgBIgGgTIAAgBIABAAIABAAIABAAIAGATIgBABIAAABIAAAAIgBAAgAAMEdIgBAAIAAgBIAFgTIABgBIABAAIAAAAIABABIgFATIgBABIgBAAIAAAAgAgeEKIgBAAIABgBIAKgRIAAgBIABABIABAAIgBABIgKARIAAABIAAAAIgBgBgAg/DvIgBAAIAAgBIAAgBIAPgNIABAAIABAAIAAABIAAABIgPANIgBAAIAAAAgAhXDKIAAAAIAAgBIAAgBIAUgHIABAAIAAABIAAAAIAAABIgTAHIgBAAIgBAAgAhhCfIgBgBIAAgBIABAAIAVgCIAAAAIABABIAAABIgBAAIgUACIAAAAIgBAAgAhHihIgSgIIgBgBIAAgBIABgBIABAAIASAIIABABIAAABIgBABIAAAAIgBAAgAgzjCIgQgMIgBgBIABgBIAAAAIABAAIAQAMIABABIAAABIgBAAIAAAAIgBAAgAgZjeIgBgBIgNgPIAAAAIAAgBIABgBIABABIANAPIAAABIAAABIgBAAIAAAAgAAFj0IAAgBIgIgSIgBgBIABAAIABAAIAAAAIAIASIABABIgBABIgBAAIAAAAgAAokCIgBgBIgGgTIAAgBIABgBIABAAIABABIAGATIAAABIgBABIAAAAIgBAAgABOkMIgBAAIAAgBIgEgUIAAgBIABAAIABAAIAAABIADAPIABAFIAAABIgBAAg");
	this.shape_9.setTransform(84.3001,27.9998);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.下は切らないで, new cjs.Rectangle(-20.6,-2,306.8,60.8), null);


(lib.切りとり２ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("AiPhPQB1ABAzAJQB3AWAABDQAAAGgOARQgNAQgCAAQgCAAgBAEQgCAEgIAAIg5AHQg3AGguAAQgzgEgkgD");
	this.shape.setTransform(14.4,7.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f().s("#666666").ss(1,1,1).p("AAABMIAAiX");
	this.shape_1.setTransform(0,7.625);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],28.2,72.6,0,28.2,72.6,327.1).s().p("AiPBJIAAiYQB1ABAzAJQB3AWAABCQAAAGgOASQgNAQgCAAQgCAAgBAEQgCAEgIAAIg4AHQg4AFguABIhXgHg");
	this.shape_2.setTransform(14.4,7.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.切りとり２, new cjs.Rectangle(-1,-1,30.8,17.9), null);


(lib.切りとり１ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#000000").ss(0.1,1,1).p("ACZhUQgPgBgGAAQh2AGgCAAQheAIgKAAQgFAAgKADQgKAEgFAAQgFAAgCAEQgDADgFAAQgMAAgCARQgBAJABASQAABRCnAPQA/AFBKgD");
	this.shape.setTransform(15.25,8.6181);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#9F9F9F"],[0.137,1],-27.3,71.7,0,-27.3,71.7,327.1).s().p("AARBTQiogPAAhRQgBgSABgJQACgRAMAAQAFAAADgDQACgEAFAAQAGAAAJgEQAKgDAGAAIBngIIB4gGIAVABIAACpIg4ABQgqAAgmgDg");
	this.shape_1.setTransform(15.25,8.6181);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.切りとり１, new cjs.Rectangle(-1,-1,32.5,19.3), null);


(lib.矢印まとめ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー 1
	this.instance = new lib.矢印();
	this.instance.setTransform(34.55,254.45,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_1 = new lib.矢印();
	this.instance_1.setTransform(34.55,197.95,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_2 = new lib.矢印();
	this.instance_2.setTransform(34.55,118.95,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_3 = new lib.矢印();
	this.instance_3.setTransform(34.55,78.45,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_4 = new lib.矢印();
	this.instance_4.setTransform(34.55,4.05,0.3181,0.5532,79.735,0,0,15,62);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-6.7,69.2,272);


(lib.緑作品２号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品２号の前の紙のひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品２号の前の紙の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙緑の白();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.緑作品２号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品２号の前の紙();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品２号の前の紙();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙緑();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号完成品, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.緑作品１号完成品のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品１の前パーツ();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品１の前パーツ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙緑();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１号完成品のコピー, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.緑作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品１の前パーツの白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品１の前パーツの白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙緑の白();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.緑作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射緑();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.緑作品１の前パーツ();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.緑作品１の前パーツ();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙緑();
	this.instance_3.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１号完成品, new cjs.Rectangle(-0.8,0,206.60000000000002,416), null);


(lib.テープ裏に貼る右側 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.テープ３();
	this.instance.setTransform(12.45,5,0.2916,0.2916,0,0,0,43.6,17.2);

	this.instance_1 = new lib.テープ３();
	this.instance_1.setTransform(17.2,120,0.2942,0.2942,0,0,0,43.1,17.5);

	this.instance_2 = new lib.テープ３();
	this.instance_2.setTransform(18.75,78.2,0.3043,0.3043,0,0,0,43.2,17.6);

	this.instance_3 = new lib.テープ３();
	this.instance_3.setTransform(21.45,192.1,0.3217,0.3217,0,0,0,43.1,17.6);

	this.instance_4 = new lib.テープ３();
	this.instance_4.setTransform(18.8,234.25,0.3314,0.3314,0,0,0,43.1,17.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ裏に貼る右側, new cjs.Rectangle(0,0,36.1,240.2), null);


(lib.テープの貼り方１ムーブ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_23 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(1));

	// かんたんですがテープが見えます
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFF00").s().p("AggBHQAigUAAgXQgIAFgIAAQgMAAgHgGQgIgJAAgKQAAgKAIgJQAJgJAMABQAIAAAIACIAAgQIhNAFIgDgPIBQgDIAAghIAMAAQAIABgHAFIAAAaIA8gEIAAAPIg8ACIAAAbQAEALAAAQQgBAkgnAZgAgXgDQgEAEAAAHQAAAGAEAEQADADAHAAQAJAAAEgFQADgEABgHQgBgFgDgEQgDgDgIAAQgHAAgFAEg");
	this.shape.setTransform(413.1,27.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFF00").s().p("AgLAwQgQgQAAgXQAAghAagSIhDAJIgFgQQBFgFBFgMIADAQQgYAAgPAGQgQAFgNAOQgMANAAAUQAAARAKALQANAOAoABIgFAPQgqgCgPgQgAAZgMIAHgJIAcASIgIAHQgPgKgMgGgAAogdIAHgIIAbARIgHAIIgbgRg");
	this.shape_1.setTransform(396.8,28.2);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFF00").s().p("AhBBGQATgsAIgwIgfACIgDgOQAUAAAQgCIAFgmIAOADQAHACgGAEIgFAcQAPgCANgEIADAOIgiAGQgKA9gPAlgAAqBKQgbAAgXgNIAHgNQAQAKAbAAIAeAAIAAAQgAABgCQAegMAjAAIADAOQgpABgXAKg");
	this.shape_2.setTransform(379.95,27.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFF00").s().p("AhOBEQAVggAPgyIgeAEIgBgPQANAAAWgDQAGgVAEgXIAPAFQAIAEgIACIgJAgQAJgBAJgBQAIAAAFAGQAJAIAAAdQAAAogMAMQgGAHgKAAQgMAAgOgPIAJgNQALALAGAAQADAAAEgDQAGgHAAgkQAAgSgDgEQgDgCgGAAIgRABQgPAzgVAlgAAagjIANgJQAcAdAMApIgQAGQgNgsgYgXg");
	this.shape_3.setTransform(362.85,27.45);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFF00").s().p("AgQBBQAugWAAguQAAgvgDgaIAPAAQAHAAgGAGQACAWAAAuQAAA0gxAbgAgoAVQgFgFAAglQAAgcADgXIAQAAQAFACgFADQgEARAAAdQAAAdADABQACAAAEgDIAQgSIAJAKQgLAOgKAIQgGAFgIgBQgFAAgEgDg");
	this.shape_4.setTransform(347.0259,28);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFF00").s().p("AgjgJIgjANIgHgNIAmgOQgDgQgDgbIAOAAQAIABgHAEQAAAMAFAVIAigNIABggIAOAAQAIABgHAEIgCAYIANgBQAUAAAKAKQAMAMAAARQAAAQgIAJQgLAKgRAAQgXAAgNgMIAGgNQAQAKAMAAQAMAAAHgHQAEgEAAgJQAAgLgHgHQgIgIgMAAQgOAAgOAGIgeAMQAMAtASAlIgPAGQgQgmgMgtg");
	this.shape_5.setTransform(331.5,27.775);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFF00").s().p("AgXBHQgIgHAAgLQAAgJAIgHQAJgJAQAAQAMAAAHACIAAgqIANAAQAIABgHAEIAAAoQASAGATAKIgJANQgPgJgNgEQgCAOgHAHQgIAJgPAAQgTAAgHgIgAgMAsQgEAEAAAFQAAAFADADQAEAEAKAAQAKAAAEgEQAGgHAAgLQgIgDgLAAQgKAAgEAEgAhIAoQAWgnAKgeQgMABgQAAIgDgOIAkgCIAIgiIANAFQAHACgHADIgHAXQAMgCAMgDIADAPQgSAEgNABQgLAigWArgAAVgkIAFgOIAvARIgGAOQgegMgQgFg");
	this.shape_6.setTransform(302.225,27.575);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFF00").s().p("AAAAxIgFgeQgBgIgJAAQgSAAgMAVQgIAMgIAUIgQgIQAdgtAohSIAPAIQAEAFgHABQgNAVgVAlQAMgEAJAAQAJAAAEAEQAFAFABAPIAEAbQACAJAKAAQAJAAAGgGQANgOAIgmIAQAHQgKAogMAMQgOAOgSAAQgWAAgCgXg");
	this.shape_7.setTransform(285.475,27.525);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFF00").s().p("AhBBGQATgsAHgwIgeACIgCgOQATAAAQgCIAEgmIAPADQAIACgHAEIgGAcQAQgCANgEIADAOIgiAGQgKA9gQAlgAApBKQgaAAgXgNIAGgNQASAKAZAAIAgAAIAAAQgAABgCQAegMAjAAIADAOQgpABgXAKg");
	this.shape_8.setTransform(268.4,27.475);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFF00").s().p("AAAAxIgFgeQgBgIgJAAQgSAAgMAVQgIAMgIAUIgQgIQAdgtAohSIAPAIQAEAFgHABQgNAVgVAlQAMgEAJAAQAJAAAEAEQAFAFABAPIAEAbQACAJAKAAQAJAAAGgGQANgOAIgmIAQAHQgKAogMAMQgOAOgSAAQgWAAgCgXg");
	this.shape_9.setTransform(251.575,27.525);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFF00").s().p("AhNBEQAUggAQgyIgfAEIgCgPQANAAAXgDQAGgVAEgXIAPAFQAJAEgJACIgJAgQAIgBAKgBQAJAAAFAGQAIAIAAAdQAAAogMAMQgGAHgKAAQgNAAgNgPIAJgNQALALAGAAQAEAAADgDQAGgHAAgkQAAgSgDgEQgCgCgHAAIgRABQgPAzgUAlgAAagjIANgJQAcAdALApIgPAGQgNgsgYgXg");
	this.shape_10.setTransform(234,27.45);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFF00").s().p("AhRBIQAVggAPgyIgfAEIgBgPQANAAAXgDQAFgVAFgXIAPAFQAIAEgJACIgIAgQAIgBAJAAQAJAAAFAFQAIAIAAAdQABAogMAMQgHAHgJAAQgNAAgOgPIAJgNQAMALAFAAQAEAAADgCQAHgIAAgjQAAgTgEgEQgCgCgGAAIgSABQgPAzgUAlgAAWgfIAOgJQAcAeALAoIgQAHQgNgtgYgXgAAfg0IAIgIQAOAHAOANIgJAJQgQgOgLgHgAAthEIAJgIQANAHAPAMIgIAJQgQgMgNgIg");
	this.shape_11.setTransform(204.4,27.025);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFF00").s().p("AggBHQAigUAAgXQgHAFgKAAQgMAAgGgGQgJgJAAgKQAAgKAJgJQAIgJANABQAJAAAGACIAAgQIhMAFIgDgPIBPgDIAAghIANAAQAIABgGAFIAAAaIA7gEIAAAPIg7ACIAAAbQACALAAAQQgBAkgmAZgAgXgDQgEAEAAAHQAAAGADAEQAEADAHAAQAJAAAEgFQAEgEgBgHQABgFgEgEQgEgDgGAAQgIAAgFAEg");
	this.shape_12.setTransform(186.15,27.75);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFF00").s().p("AgxBDQgFgFAAgMQgBgKAIgHQAIgJAUAAIARAAIAAgVIg1ABIAAgMIA1gCIAAgYIhCABIAAgOIBCgCIAAgbIAMAAQAHABgGAFIAAAUIA6gCIAAANIg6ADIAAAZIAugBIAAANIguABIAAAaQAdAGAbANIgHAQQgbgRgWgFQAAASgJAJQgHAJgUAAQgOAAgKgKgAglAqQgEAEAAAFQAAAFAEADQAEAFALAAQAIAAAGgGQAGgGAAgOIgQgBQgOAAgFAFg");
	this.shape_13.setTransform(169.6,27.65);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFF00").s().p("AAgBJQgaAAAAgWIAAgRQAAgJgJAAQgKAAgIAJQgTAQgQAUIgNgIQAigoAsgnIg+AHIgEgPQA9gEARgDIAGgDIAMAMQgbATgRATQANgCAEABQAIADAAAJIAAAYQABAIAHAAIAqAAIgEAPgAgmg3IACgRQAbAGAlAAIgCAPQgfgBghgDg");
	this.shape_14.setTransform(153.5,27.675);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFF00").s().p("AAFA/QAWgVAHgeQgYgKgZgCQgTAogGAGQgIAJgMAAQgIgBgGgFQgGgHAAgMQAAgPAOgOQAPgOAaAAIAQgpIgnAJIgHgOQAXgDAWgFIAIgDIALAJQAHAEgIADQgIAPgKAaQAVADAZAIQACgQgBgZIANADQAIABgGAFQAAAXgCAOQAOAEARAKIgHAOIgagOQgHAfgVAXgAg3AJQgMALAAAKQAAAEADADQACACAEAAQAHAAAFgIIARgfQgRAAgJAJg");
	this.shape_15.setTransform(136.425,28.1);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFF00").s().p("AguA7QgJgKAAgaIAAhcIAPAAQAGABgFAEIAABXQAAASAGAHQAIAHAQABQAaAAAcggIALAOQgeAggiAAQgaAAgMgLg");
	this.shape_16.setTransform(121.1,27.9);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFF00").s().p("AgTA7QgVAAgJgIQgIgIAAgOQAAgIACgKIARACQgEAKAAAGQAAAGAEAEQAFAFAPAAIBMAAIAAAPgAgvgrIAAgPIBaAAIAAAPg");
	this.shape_17.setTransform(106.55,27.9);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFF00").s().p("AggBHQAigUAAgXQgHAFgKAAQgMAAgGgGQgJgJAAgKQAAgKAJgJQAIgJANABQAJAAAGACIAAgQIhMAFIgDgPIBPgDIAAghIANAAQAIABgGAFIAAAaIA7gEIAAAPIg7ACIAAAbQACALAAAQQgBAkgmAZgAgXgDQgEAEAAAHQAAAGADAEQAEADAHAAQAJAAAEgFQAEgEgBgHQABgFgEgEQgEgDgGAAQgIAAgFAEg");
	this.shape_18.setTransform(90.4,27.75);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFF00").s().p("AhRBIQAUggAQgyIgfAEIgBgPQANAAAXgDQAFgVAFgXIAPAFQAIAEgJACIgIAgQAIgBAJAAQAJAAAFAFQAIAIAAAdQABAogMAMQgHAHgJAAQgNAAgOgPIAJgNQAMALAGAAQADAAADgCQAHgIAAgjQAAgTgDgEQgDgCgGAAIgSABQgPAzgUAlgAAWgfIANgJQAdAeALAoIgQAHQgMgtgZgXgAAfg0IAJgIQANAHAOANIgJAJQgPgOgMgHgAAthEIAIgIQANAHAQAMIgIAJQgQgMgNgIg");
	this.shape_19.setTransform(73.35,27.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFF00").s().p("Ag6BAQBXgVAEhIIhpAAIAAgPIBnAAIATANQgEBUhcAagAAngsQgFgFAAgJQAAgIAFgGQAGgGAIAAQAJAAAFAGQAGAGAAAIQAAAJgGAFQgFAGgJAAQgIAAgGgGgAAshDQgDAEAAAFQAAAGADADQAEAEAFAAQAGAAADgEQAEgDAAgGQAAgFgEgEQgDgDgGAAQgFAAgEADg");
	this.shape_20.setTransform(56.225,26.725);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFF00").s().p("AhNAIIAAgPICbAAIAAAPg");
	this.shape_21.setTransform(39.425,27.675);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFF00").s().p("AgeA8QAdgYAAgmIAAgJIhGAAIAAgQICPAAIAAAQIg6AAIAAAJQAAArgeAdgAgug2IAAgPIBdAAIAAAPg");
	this.shape_22.setTransform(22.5,28.375);

	this.instance = new lib.かんたんですがテープが見えます();
	this.instance.setTransform(226.35,13.5,1,1,0,0,0,172.9,13.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},23).wait(1));

	// レイヤー_1
	this.instance_1 = new lib.テープ３();
	this.instance_1.setTransform(21.75,320.6,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_2 = new lib.テープ３おもて();
	this.instance_2.setTransform(124.55,333.9,0.2447,0.2484,0,2.4818,172.5399,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_1}]},12).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:44,scaleX:0.2635,scaleY:0.267,skewX:2.2866,skewY:173.1157,x:116.7,y:332.9},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_3 = new lib.テープ３うら();
	this.instance_3.setTransform(124.5,334,0.2447,0.2484,0,2.4818,172.5399,2.5,17.6);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:1.3587,skewY:169.9843,x:124.55},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:0.5491,skewY:170.0043,x:124.65,y:334.05,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:-0.0598,skewY:169.9558,x:124.85,y:334,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_4 = new lib.テープ３();
	this.instance_4.setTransform(21.75,270.2,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_5 = new lib.テープ３おもて();
	this.instance_5.setTransform(124.55,283.5,0.2447,0.2484,0,2.4818,172.5399,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4}]}).to({state:[{t:this.instance_4}]},12).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_5}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:44,regY:17.7,scaleX:0.2635,scaleY:0.267,skewX:2.2866,skewY:173.1157,x:116.7,y:282.55},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_6 = new lib.テープ３うら();
	this.instance_6.setTransform(124.5,283.6,0.2447,0.2484,0,2.4818,172.5399,2.5,17.6);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:1.3587,skewY:169.9843,x:124.55},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:0.5491,skewY:170.0043,x:124.65,y:283.65,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:-0.0598,skewY:169.9558,x:124.85,y:283.6,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_7 = new lib.テープ３();
	this.instance_7.setTransform(21.75,186.25,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_8 = new lib.テープ３おもて();
	this.instance_8.setTransform(124.55,199.55,0.2447,0.2484,0,2.4818,172.5399,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7}]}).to({state:[{t:this.instance_7}]},12).to({state:[{t:this.instance_8,p:{alpha:1}}]},1).to({state:[{t:this.instance_8,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({regX:43.8,regY:17.7,scaleX:0.2635,scaleY:0.267,skewX:2.2866,skewY:173.1157,x:116.7,y:198.6},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_9 = new lib.テープ３うら();
	this.instance_9.setTransform(124.5,199.65,0.2447,0.2484,0,2.4818,172.5399,2.5,17.6);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:1.3587,skewY:169.9843,x:124.55},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:0.5491,skewY:170.0043,x:124.65,y:199.7,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:-0.0598,skewY:169.9558,x:124.85,y:199.65,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_10 = new lib.テープ３();
	this.instance_10.setTransform(21.75,144.25,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_11 = new lib.テープ３おもて();
	this.instance_11.setTransform(124.55,157.55,0.2447,0.2484,0,2.4818,172.5399,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10}]}).to({state:[{t:this.instance_10}]},12).to({state:[{t:this.instance_11,p:{alpha:1}}]},1).to({state:[{t:this.instance_11,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({regX:44,regY:17.7,scaleX:0.2635,scaleY:0.267,skewX:2.2866,skewY:173.1157,x:116.7,y:156.6},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_12 = new lib.テープ３うら();
	this.instance_12.setTransform(124.5,157.65,0.2447,0.2484,0,2.4818,172.5399,2.5,17.6);
	this.instance_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:1.3587,skewY:169.9843,x:124.55},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:0.5491,skewY:170.0043,x:124.65,y:157.7,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:-0.0598,skewY:169.9558,x:124.85,y:157.65,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_13 = new lib.テープ３();
	this.instance_13.setTransform(21.75,75.75,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_14 = new lib.テープ３おもて();
	this.instance_14.setTransform(124.55,89.05,0.2447,0.2484,0,2.4818,172.5399,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13}]}).to({state:[{t:this.instance_13}]},12).to({state:[{t:this.instance_14,p:{alpha:1}}]},1).to({state:[{t:this.instance_14,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({regX:44,scaleX:0.2635,scaleY:0.267,skewX:2.2866,skewY:173.1157,x:116.7,y:88.05},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_15 = new lib.テープ３うら();
	this.instance_15.setTransform(124.5,89.15,0.2447,0.2484,0,2.4818,172.5399,2.5,17.6);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:1.3587,skewY:169.9843,x:124.55},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:0.5491,skewY:170.0043,x:124.65,y:89.2,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:-0.0598,skewY:169.9558,x:124.85,y:89.15,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_16 = new lib.テープ３();
	this.instance_16.setTransform(405.7,321.8,0.4894,0.4897,0,-3.0294,-1.079,44.1,17.5);

	this.instance_17 = new lib.テープ３おもて();
	this.instance_17.setTransform(303.55,337,0.2458,0.2489,0,-5.5048,6.3453,44.1,17.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16}]}).to({state:[{t:this.instance_16}]},12).to({state:[{t:this.instance_17,p:{alpha:1}}]},1).to({state:[{t:this.instance_17,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({regY:17.6,scaleX:0.2645,scaleY:0.2674,skewX:-5.3134,skewY:5.7714,x:311.45,y:335.95},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_18 = new lib.テープ３うら();
	this.instance_18.setTransform(303.7,337.1,0.2458,0.2489,0,-5.5048,6.3453,2.6,17.9);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(13).to({_off:false},0).to({regX:3.2,scaleX:0.1123,scaleY:0.2487,skewX:-4.3839,skewY:8.8763,x:303.6},5).to({regX:2,regY:18.2,scaleX:0.0583,scaleY:0.2486,skewX:-3.5787,skewY:8.8431,x:303.5,alpha:0.3281},2).to({regX:4.7,regY:17.9,scaleX:0.0042,skewX:-2.9699,skewY:8.7462,x:303.3,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_19 = new lib.テープ３();
	this.instance_19.setTransform(406.2,270.4,0.4894,0.4894,0,0,-0.4251,44.1,17.5);

	this.instance_20 = new lib.テープ３おもて();
	this.instance_20.setTransform(303.4,284.4,0.2445,0.2484,0,-2.4825,7.0376,44.1,17.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19}]}).to({state:[{t:this.instance_19}]},12).to({state:[{t:this.instance_20,p:{alpha:1}}]},1).to({state:[{t:this.instance_20,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_19).to({regX:44.2,regY:17.8,scaleX:0.2633,scaleY:0.2669,skewX:-2.2906,skewY:6.4623,x:311.35,y:283.45},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_21 = new lib.テープ３うら();
	this.instance_21.setTransform(303.45,284.55,0.2445,0.2484,0,-2.4825,7.0376,2.5,17.9);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(13).to({_off:false},0).to({regX:3.1,scaleX:0.1115,skewX:-1.359,skewY:9.5989,x:303.4},5).to({regX:1.9,regY:18.2,scaleX:0.0579,skewX:-0.5491,skewY:9.5791,x:303.3,alpha:0.3281},2).to({regX:1.1,regY:17.9,scaleX:0.0042,skewX:0.0598,skewY:9.428,x:303.1,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_22 = new lib.テープ３();
	this.instance_22.setTransform(406.45,187.75,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_23 = new lib.テープ３おもて();
	this.instance_23.setTransform(303.65,201.05,0.2447,0.2484,0,-2.4818,7.4596,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_22}]}).to({state:[{t:this.instance_22}]},12).to({state:[{t:this.instance_23,p:{alpha:1}}]},1).to({state:[{t:this.instance_23,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_22).to({regX:44.2,regY:17.7,scaleX:0.2635,scaleY:0.267,skewX:-2.2866,skewY:6.8843,x:311.6,y:200.1},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_24 = new lib.テープ３うら();
	this.instance_24.setTransform(303.7,201.15,0.2447,0.2484,0,-2.4818,7.4596,2.5,17.6);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:-1.3587,skewY:10.0157,x:303.65},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:-0.5491,skewY:9.9957,x:303.55,y:201.2,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:0.0598,skewY:10.0442,x:303.35,y:201.15,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_25 = new lib.テープ３();
	this.instance_25.setTransform(406.45,145.75,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_26 = new lib.テープ３おもて();
	this.instance_26.setTransform(303.65,159.05,0.2447,0.2484,0,-2.4818,7.4596,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25}]}).to({state:[{t:this.instance_25}]},12).to({state:[{t:this.instance_26,p:{alpha:1}}]},1).to({state:[{t:this.instance_26,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_25).to({regX:44.2,scaleX:0.2635,scaleY:0.267,skewX:-2.2866,skewY:6.8843,x:311.65,y:158.1},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_27 = new lib.テープ３うら();
	this.instance_27.setTransform(303.7,159.15,0.2447,0.2484,0,-2.4818,7.4596,2.5,17.6);
	this.instance_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:-1.3587,skewY:10.0157,x:303.65},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:-0.5491,skewY:9.9957,x:303.55,y:159.2,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:0.0598,skewY:10.0442,x:303.35,y:159.15,alpha:1},2).wait(2));

	// レイヤー_1
	this.instance_28 = new lib.テープ３();
	this.instance_28.setTransform(406.45,75.75,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_29 = new lib.テープ３おもて();
	this.instance_29.setTransform(303.65,89.05,0.2447,0.2484,0,-2.4818,7.4596,44.1,17.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28}]}).to({state:[{t:this.instance_28}]},12).to({state:[{t:this.instance_29,p:{alpha:1}}]},1).to({state:[{t:this.instance_29,p:{alpha:0.9414}}]},10).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_28).to({regX:44.2,scaleX:0.2635,scaleY:0.267,skewX:-2.2866,skewY:6.8843,x:311.6,y:88.05},12).to({_off:true},1).wait(11));

	// レイヤー_2
	this.instance_30 = new lib.テープ３うら();
	this.instance_30.setTransform(303.7,89.15,0.2447,0.2484,0,-2.4818,7.4596,2.5,17.6);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(13).to({_off:false},0).to({regX:3.1,regY:17.7,scaleX:0.1117,skewX:-1.3587,skewY:10.0157,x:303.65},5).to({regX:1.9,regY:18.1,scaleX:0.0579,skewX:-0.5491,skewY:9.9957,x:303.55,y:89.2,alpha:0.3281},2).to({regX:1.1,regY:17.7,scaleX:0.0042,skewX:0.0598,skewY:10.0442,x:303.35,y:89.15,alpha:1},2).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,16.8,428.2,326);


(lib.テープ３そのまま貼り = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// テープ３
	this.instance = new lib.テープ３();
	this.instance.setTransform(28.9,-28.15,0.3396,0.3147,0,0,22.0801,43.2,17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// テープ３
	this.instance_1 = new lib.テープ３();
	this.instance_1.setTransform(31.1,45.55,0.3276,0.2889,0,0,16.2463,43.2,17.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// テープ３
	this.instance_2 = new lib.テープ３();
	this.instance_2.setTransform(31.8,84.3,0.3467,0.2904,0,0,17.3575,43.2,18.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// テープ３
	this.instance_3 = new lib.テープ３();
	this.instance_3.setTransform(32.05,164.1,0.3554,0.3002,0,0,18.4272,43.1,17.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// テープ３
	this.instance_4 = new lib.テープ３();
	this.instance_4.setTransform(31.1,223.35,0.3703,0.2978,0,0,15.5906,43.1,17.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ３そのまま貼り, new cjs.Rectangle(15.6,-39,31.799999999999997,272.1), null);


(lib.黄作品２号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品黄２号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品黄２号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙黄の白();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品２号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.黄作品２号完成品のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品黄２号();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品黄２号();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙黄();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品２号完成品のコピー, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.黄作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品黄１号の白左();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品黄１号の白右();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙黄の白();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品１号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.黄作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射黄();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.前紙の部品黄１号();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.前紙の部品黄１号();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙黄();
	this.instance_3.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品１号完成品, new cjs.Rectangle(-0.8,0,206.60000000000002,416), null);


(lib.白い紙を切って開くムービー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// 白画用紙_ひだり
	this.instance = new lib.青作品２の前パーツの白真っ直ぐ版();
	this.instance.setTransform(87,139.3,0.7982,0.7802,0,0,0.1555,107.7,177.8);

	this.instance_1 = new lib.青作品２の前パーツの白真っ直ぐ版の少しくらい谷津();
	this.instance_1.setTransform(82.45,139.25,0.5122,0.7802,0,0,118.4554,107.8,177.6);
	this.instance_1._off = true;

	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],-8.9,-60,0,-8.9,-60,262.5).s().p("AlFDeIAAgBIABABIgBAAgACwBoIgEgFIAEAFgAFDjbIgCgCIAFADg");
	this.shape.setTransform(123.2,83.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-54.1,-59.4,0,-54.1,-59.4,236.6).s().p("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");
	this.shape_1.setTransform(123.4665,143.25);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("AACAEQgGgEgGgIIAVAQQgFgBgEgDg");
	this.shape_2.setTransform(96.225,37.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],-48.6,-59.4,0,-48.6,-59.4,213.4).s().p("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");
	this.shape_3.setTransform(119.4207,143.25);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#000B4D","#00276B","#2B6DE0","#3FC4FF","#001C59","#00041C"],[0.086,0.204,0.573,0.729,0.957,1],23.6,-82.1,0,23.6,-82.1,262.5).s().p("AAAAAIAAAAIAAAAIAAAAg");
	this.shape_4.setTransform(90.675,105.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},9).to({state:[{t:this.instance}]},5).to({state:[{t:this.instance}]},3).to({state:[{t:this.instance}]},2).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},4).to({state:[{t:this.instance}]},2).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_4},{t:this.shape_3}]},1).wait(2));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({regY:177.7,scaleX:0.496,skewY:47.8231,x:85.15,y:139.25},3).to({regX:107.5,regY:177.8,scaleX:0.5067,skewY:94.7923,x:83.35,y:139.2},2).to({_off:true},1).to({_off:false,regX:107.7,scaleX:0.7982,skewY:179.8445,x:79.7,y:139.3},4).to({scaleX:0.8,skewY:183.9023},2).to({_off:true},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(20).to({_off:false},0).to({_off:true,regX:107.7,regY:177.8,scaleX:0.7982,skewY:179.8445,x:79.7,y:139.3},4).wait(6));

	// 白画用紙_ひだり_３
	this.instance_2 = new lib.青作品２の前パーツの白真っ直ぐ版();
	this.instance_2.setTransform(86.2,139.15,0.802,0.7811,0,0,0,106.2,177.2);
	this.instance_2.alpha = 0;

	this.instance_3 = new lib.青作品２の前パーツの白真っ直ぐ版の少しくらい谷津();
	this.instance_3.setTransform(86.2,139.15,0.8031,0.7811,0,0,-2.971,106.2,177.2);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],29,-6.4,0,29,-6.4,165.4).s().p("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");
	this.shape_5.setTransform(44.65,143.25);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],27.1,-6.4,0,27.1,-6.4,154).s().p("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");
	this.shape_6.setTransform(47.225,143.25);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2}]}).to({state:[{t:this.instance_2}]},9).to({state:[{t:this.instance_2}]},5).to({state:[{t:this.instance_2}]},10).to({state:[{t:this.instance_3}]},2).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).wait(2));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},9).wait(15).to({_off:true,scaleX:0.8031,skewY:-2.971},2).wait(4));

	// 白画用紙_ひだり
	this.instance_4 = new lib.白画用紙ひだり();
	this.instance_4.setTransform(85.05,141.4,1,1,0,0,-179.4894,0.6,122.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({alpha:0},9).to({_off:true},5).wait(16));

	// 白画用紙_ひだり_３
	this.instance_5 = new lib.白画用紙ひだり３();
	this.instance_5.setTransform(42.2,140,1,1,0,0,0,42.2,121.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({alpha:0},9).to({_off:true},5).wait(16));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-35.2,165.7,302.4);


(lib.橙作品１号完成品のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.橙作品１号前紙();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.橙作品１号前紙();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙オレンジ();
	this.instance_2.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号完成品のコピー, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.橙作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.橙作品１号前紙の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.橙作品１号前紙の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙オレンジの白();
	this.instance_2.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.橙作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射オレンジ();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.橙作品１号前紙();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.橙作品１号前紙();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙オレンジ();
	this.instance_3.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号完成品, new cjs.Rectangle(-0.8,0,206.60000000000002,416), null);


(lib.青作品完成品２号のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.instance = new lib.青作品２の前パーツ();
	this.instance.setTransform(51.7,176,1,1,0,0,0,51.3,176);

	this.instance_1 = new lib.青作品２の前パーツ();
	this.instance_1.setTransform(101.55,178,0.967,1,0,0,180,104.4,178);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// 後の紙
	this.instance_2 = new lib.後紙あお２();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// 床の影
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#2D2B7E","#020101"],[0.004,0.89],54,-3.4,0,54,-3.4,104.2).s().p("AgTAFIABgJIAmAJg");
	this.shape.setTransform(102,413.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#3A38B4","#004B6B","#020101"],[0.09,0.447,0.89],130.7,57.5,0,130.7,57.5,123.4).s().p("AC5AjIl2gzIADgSIF4BFg");
	this.shape_1.setTransform(25.225,352.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#00FFFF","#001C59","#020101"],[0.035,0.624,0.988],47.4,37.3,0,47.4,37.3,36.1).s().p("AgBAKQgFgOgEgGIAVAEIgDARg");
	this.shape_2.setTransform(5.425,349.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品完成品２号のコピー, new cjs.Rectangle(0.5,0.7,202,413.3), null);


(lib.青作品完成品２号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.instance = new lib.青作品２の前パーツ();
	this.instance.setTransform(51.7,176,1,1,0,0,0,51.3,176);

	this.instance_1 = new lib.青作品２の前パーツ();
	this.instance_1.setTransform(101.55,178,0.967,1,0,0,180,104.4,178);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// 後の紙
	this.instance_2 = new lib.後紙あお２();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// 床の影
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#2E6DE7","#020101"],[0.004,0.89],0.4,24.1,0,0.4,24.1,98.3).s().p("AoLlDIABgHIA7AJIAKABIF4A0IJDBQIAODlIAIEOIgngLIvUAfg");
	this.shape.setTransform(51.575,382.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#2E6DE7","#020101"],[0.004,0.89],3.2,28.6,0,3.2,28.6,104.2).s().p("AnmFGIgIkOIAIjMIBagHIhNgXIB+APIAagNIMwiUIABAGIgsKEg");
	this.shape_1.setTransform(152.75,381.45);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#2D2B7E","#020101"],[0.004,0.89],54,-3.4,0,54,-3.4,104.2).s().p("AgTAFIABgJIAmAJg");
	this.shape_2.setTransform(102,413.475);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#3A38B4","#004B6B","#020101"],[0.09,0.447,0.89],130.7,57.5,0,130.7,57.5,123.4).s().p("AC5AjIl2gzIADgSIF4BFg");
	this.shape_3.setTransform(25.225,352.525);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["#00FFFF","#001C59","#020101"],[0.035,0.624,0.988],47.4,37.3,0,47.4,37.3,36.1).s().p("AgBAKQgFgOgEgGIAVAEIgDARg");
	this.shape_4.setTransform(5.425,349.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品完成品２号, new cjs.Rectangle(-0.8,0.7,203.3,415.3), null);


(lib.色画用紙３枚 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.緑画用紙();
	this.instance.setTransform(304,222.2,1.103,1.096,0,-8.6027,-9.8848,174.3,213.1);

	this.instance_1 = new lib.黄色画用紙();
	this.instance_1.setTransform(302.55,220.35,1.1062,1.0929,0,-16.355,-17.4944,173.4,211);

	this.instance_2 = new lib.赤画用紙();
	this.instance_2.setTransform(305.1,210.15,1.1034,1.0922,0,-29.5877,-29.2867,174.2,212.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.色画用紙３枚, new cjs.Rectangle(-24.9,0,364.09999999999997,389.3), null);


(lib.青作品完成品１号の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.instance = new lib.青作品１白の前パーツ左();
	this.instance.setTransform(51.7,176,1,1,0,0,0,51.3,176);

	this.instance_1 = new lib.青作品１白の前パーツ右();
	this.instance_1.setTransform(101.55,178,0.967,1,0,0,180,104.4,178);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// 後の紙
	this.instance_2 = new lib.後紙あおの白();
	this.instance_2.setTransform(101.05,180.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品完成品１号の白, new cjs.Rectangle(-0.9,0,204.70000000000002,352), null);


(lib.青作品完成品１号 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.instance = new lib.青作品１の前パーツ();
	this.instance.setTransform(51.7,176,1,1,0,0,0,51.3,176);

	this.instance_1 = new lib.青作品１の前パーツ();
	this.instance_1.setTransform(101.55,178,0.967,1,0,0,180,104.4,178);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// 後の紙
	this.instance_2 = new lib.後紙あお();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// 由佳の影
	this.instance_3 = new lib.床反射青();
	this.instance_3.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#2D2B7E","#020101"],[0.004,0.89],54,-3.4,0,54,-3.4,104.2).s().p("AgTAFIABgJIAmAJg");
	this.shape.setTransform(102,413.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#3A38B4","#004B6B","#020101"],[0.09,0.447,0.89],130.7,57.5,0,130.7,57.5,123.4).s().p("AC5AjIl2gzIADgSIF4BFg");
	this.shape_1.setTransform(25.225,352.525);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#00FFFF","#001C59","#020101"],[0.035,0.624,0.988],47.4,37.3,0,47.4,37.3,36.1).s().p("AgBAKQgFgOgEgGIAVAEIgDARg");
	this.shape_2.setTransform(5.425,349.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品完成品１号, new cjs.Rectangle(-0.9,0,204.70000000000002,416), null);


(lib.色画用紙全部 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.桃色画用紙();
	this.instance.setTransform(313.3,383.65,1.2528,1.2528,44.7814,0,0,174.4,213.1);

	this.instance_1 = new lib.橙画用紙();
	this.instance_1.setTransform(313.25,383.6,1.2528,1.2528,37.5738,0,0,174.3,213);

	this.instance_2 = new lib.紫画用紙();
	this.instance_2.setTransform(313.2,383.7,1.2528,1.2528,28.3637,0,0,174.5,213.1);

	this.instance_3 = new lib.水色画用紙();
	this.instance_3.setTransform(313.3,383.65,1.2527,1.2527,19.3888,0,0,174.5,213);

	this.instance_4 = new lib.緑画用紙();
	this.instance_4.setTransform(313.25,383.6,1.2527,1.2527,11.4194,0,0,174.4,213);

	this.instance_5 = new lib.黄色画用紙();
	this.instance_5.setTransform(312.2,381.1,1.2528,1.2528,3.7369,0,0,173.3,211);

	this.instance_6 = new lib.赤画用紙();
	this.instance_6.setTransform(319.4,383.7,1.2528,1.2528,-32.1616,0,0,135.2,249.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.色画用紙全部, new cjs.Rectangle(-42,0,538.2,533.8), null);


(lib.色画用紙上３枚 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.桃色画用紙();
	this.instance.setTransform(259.05,306.45,1.0896,1.1094,0,24.5339,23.6917,174.4,213.1);

	this.instance_1 = new lib.橙画用紙();
	this.instance_1.setTransform(259,306.55,1.0919,1.1071,0,17.4417,16.3692,174.3,213.1);

	this.instance_2 = new lib.紫画用紙();
	this.instance_2.setTransform(259,306.55,1.0955,1.1035,0,8.3311,7.0629,174.5,213.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.色画用紙上３枚, new cjs.Rectangle(0,0,356,371), null);


(lib.青作品2号の紙だけ反転用４５ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.青作品２号の紙だけ反転用３５();
	this.instance.setTransform(116.1,157.2,0.571,0.8811,0,0,177.0757,0.4,176.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品2号の紙だけ反転用４５, new cjs.Rectangle(13.8,-0.6,103.3,316.1), null);


(lib.青作品完成品２号の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],23.5,-69.1,0,23.5,-69.1,276.3).s().p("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");
	this.shape.setTransform(152.55,176.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// 青作品_２の前パーツ__の白
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],35,-25.1,0,35,-25.1,258.7).s().p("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");
	this.shape_1.setTransform(52.05,176.1);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],11.1,-78.4,0,11.1,-78.4,337.7).s().p("AgaFOIACgBIgBABgAGdEmIABAAIgCAAIABAAgAGfBxIAEgCQAAAAAAAAQAAAAAAAAQABAAAAABQAAAAAAABgAjlBiIAGgFIgEAFgAmjlLIAFgCIgCACg");
	this.shape_2.setTransform(52.925,104.45);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],0,0,0,0,0,1.7).s().p("AAOgJQgHAJgJAFIgLAFIAbgTg");
	this.shape_3.setTransform(87.025,45.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1}]}).wait(1));

	// 後の紙
	this.instance = new lib.後紙あおの白();
	this.instance.setTransform(101.05,178.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品完成品２号の白, new cjs.Rectangle(0.5,0.7,201.9,350.8), null);


(lib.はさみ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.はさみ上();
	this.instance.setTransform(374.8,-609.7,1,1,0,0,0,244.2,66.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.はさみ上();
	this.instance_1.setTransform(380.8,-607.35,1,1,0,180,0,250.2,88.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.はさみ, new cjs.Rectangle(130.8,-672.3,437.3,149.19999999999993), null);


(lib.赤作品１号完成品の白のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.テープ２();
	this.instance.setTransform(5.5,307.65,1,1,0,0,0,5.5,6);
	this.instance.alpha = 0.4414;

	this.instance_1 = new lib.テープ２();
	this.instance_1.setTransform(200.35,319.7,1,1,0,0,0,5.5,6);
	this.instance_1.alpha = 0.4414;

	this.instance_2 = new lib.テープ２();
	this.instance_2.setTransform(5.65,93.85,1,1,0,0,0,5.5,6);
	this.instance_2.alpha = 0.4414;

	this.instance_3 = new lib.テープ２();
	this.instance_3.setTransform(5.65,197.15,1,1,0,0,0,5.5,6);
	this.instance_3.alpha = 0.4414;

	this.instance_4 = new lib.テープ２();
	this.instance_4.setTransform(5.65,143.8,1,1,0,0,0,5.5,6);
	this.instance_4.alpha = 0.4414;

	this.instance_5 = new lib.テープ２();
	this.instance_5.setTransform(5.65,44.25,1,1,0,0,0,5.5,6);
	this.instance_5.alpha = 0.4414;

	this.instance_6 = new lib.テープ２();
	this.instance_6.setTransform(200.35,93.85,1,1,0,0,0,5.5,6);
	this.instance_6.alpha = 0.4414;

	this.instance_7 = new lib.テープ２();
	this.instance_7.setTransform(200.35,197.15,1,1,0,0,0,5.5,6);
	this.instance_7.alpha = 0.4414;

	this.instance_8 = new lib.テープ２();
	this.instance_8.setTransform(200.35,143.8,1,1,0,0,0,5.5,6);
	this.instance_8.alpha = 0.4414;

	this.instance_9 = new lib.テープ２();
	this.instance_9.setTransform(200.35,44.25,1,1,0,0,0,5.5,6);
	this.instance_9.alpha = 0.4414;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_2
	this.instance_10 = new lib.前紙の部品赤１号の白ひだり();
	this.instance_10.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_11 = new lib.前紙の部品赤１号の白みぎ();
	this.instance_11.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(1));

	// レイヤー_1
	this.instance_12 = new lib.後紙あおの白();
	this.instance_12.setTransform(205.8,179.7,1.0208,1,0,0,0,201.2,154.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.赤作品１号完成品の白のコピー, new cjs.Rectangle(0,7.1,206,344.9), null);


(lib.赤作品１号完成品の白の失敗作 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 失敗作の一部１
	this.instance = new lib.失敗作の一部１();
	this.instance.setTransform(109.4,255.25,1,1,0,0,0,109,248.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(5).to({scaleY:1.0051,skewX:5.7516},0).to({scaleY:1.0004,skewX:-1.4649},5).to({scaleY:1.0104,skewX:8.2087},4).to({scaleY:1,skewX:-0.4258},3).to({skewX:0},5).to({scaleY:0.5465,skewX:156.6291},22).wait(26));

	// レイヤー_2
	this.shape = new cjs.Shape();
	this.shape.graphics.rf(["#DEDEDE","#9A9A9A","#000000"],[0,0.894,1],41.3,-157.5,0,41.3,-157.5,289).s().p("AoAE7IAAr2QApgDAggHQAgAjA2AgQAvAdBNAlIAAgJQgYgmgTg7QgOgqgJgaIMKAAIAeAjIAABTQgrgFgRAAQgyAAhOAWQhPAWgiAAQg6AAhdgjQgwgSg6gaIgIAAQCTBLA4AYQCrBMBKAAQASAAAqgFQAhgEAZgFIAALug");
	this.shape.setTransform(51.725,302.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.rf(["#FFFFFF","#D9D9D9","#000000"],[0.157,0.898,1],28.6,-194.5,0,28.6,-194.5,287.5).s().p("AoBj/QAZAFAhAEQAqAFASAAQBKAACshMQA4gYCThLIgIAAQg6AagwASQhdAjg6AAQgiAAhPgWQhPgWgxAAQgRAAgsAFIAAhTIAfgjIMLAAQgKAagNAqQgTA7gZAmIAAAJQBOglAugdQA2ggAhgjQAgAHApADIAAL2IwDC0g");
	this.shape_1.setTransform(154.425,302.525);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_1},{t:this.shape}]},22).to({state:[{t:this.shape_1},{t:this.shape}]},22).wait(26));

	// レイヤー_1
	this.instance_1 = new lib.後紙あおの白();
	this.instance_1.setTransform(207.25,170.8,1.0208,1,0,0,0,201.2,154.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(70));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0.4,6.2,355,373.6);


(lib.赤作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品赤１号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品赤１号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙赤の白();
	this.instance_2.setTransform(205.8,179.7,1.0208,1,0,0,0,201.2,154.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.赤作品１号完成品の白, new cjs.Rectangle(0.4,7.1,205.4,344.9), null);


(lib.赤作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射赤();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.前紙の部品赤１号();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.前紙の部品赤１号();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙赤();
	this.instance_3.setTransform(0.55,180.4,1.0226,1,0,0,0,0.5,155);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.赤作品１号完成品, new cjs.Rectangle(-0.8,7.1,206.60000000000002,408.9), null);


(lib.桃作品１号完成品のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品桃１号();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品桃１号();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙桃();
	this.instance_2.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.桃作品１号完成品のコピー, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.桃作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品桃１号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品桃１号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙桃の白();
	this.instance_2.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.桃作品１号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.桃作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射ピンク();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.前紙の部品桃１号();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.前紙の部品桃１号();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙桃();
	this.instance_3.setTransform(1.05,180.9,1.0211,1,0,0,0,0.5,155.5);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#0000FF").ss(1,1,1).p("Ah6AjQAUgRAQgZQAKgPAQgZQAcgqA0AAQA/AAAXAtQATAjgDBUIAAAFQgBhHgVgSQgQgPg5AAQg3AAgfAgQgUAUgcA+");
	this.shape.setTransform(146.2649,83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_3}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.桃作品１号完成品, new cjs.Rectangle(-0.8,0,206.60000000000002,416), null);


(lib._66 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_1
	this.instance = new lib._60();
	this.instance.setTransform(197.15,163.3,1,1,0,0,0,150.1,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:193.2},9).wait(1));

	// 切り方ヒント_基本計_紙
	this.instance_1 = new lib._60();
	this.instance_1.setTransform(196.35,163.3,1,1,0,0,0,149.3,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(42.2,-148.8,306,474.40000000000003);


(lib._55 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_1
	this.instance = new lib._50();
	this.instance.setTransform(197.15,163.3,1,1,0,0,0,150.1,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:194.25},9).wait(1));

	// 切り方ヒント_基本計_紙
	this.instance_1 = new lib._50();
	this.instance_1.setTransform(196.35,163.3,1,1,0,0,0,149.3,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(46.6,-148.8,298.29999999999995,474.40000000000003);


(lib._44 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_1
	this.instance = new lib._40();
	this.instance.setTransform(197.15,163.3,1,1,0,0,0,150.1,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:192.25},9).wait(1));

	// 切り方ヒント_基本計_紙
	this.instance_1 = new lib._40();
	this.instance_1.setTransform(196.35,163.3,1,1,0,0,0,149.3,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(45.6,-148.8,298.29999999999995,474.40000000000003);


(lib._33 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_1
	this.instance = new lib._30();
	this.instance.setTransform(197.15,163.3,1,1,0,0,0,150.1,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:192.7},9).wait(1));

	// 切り方ヒント_基本計_紙
	this.instance_1 = new lib._30();
	this.instance_1.setTransform(196.35,163.3,1,1,0,0,0,149.3,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(46.6,-148.8,296.7,474.40000000000003);


(lib._22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_1
	this.instance = new lib._20();
	this.instance.setTransform(168.05,163.3,0.8056,1,0,0,0,150.2,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:165.95},9).wait(1));

	// 切り方ヒント_基本計_紙
	this.instance_1 = new lib._20();
	this.instance_1.setTransform(167.35,163.3,0.8056,1,0,0,0,149.3,163.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(46.7,-120,240.7,445.7);


(lib._11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// レイヤー_3
	this.instance = new lib._10();
	this.instance.setTransform(121,164.5,0.8056,1,0,0,0,150.2,164.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewY:180,x:118},9).wait(1));

	// レイヤー_1
	this.instance_1 = new lib._10();
	this.instance_1.setTransform(60,162.5,0.8056,1,0,0,0,74.5,162.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-0.4,-120.1,239.8,445.79999999999995);


(lib._002 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.青作品２号の紙だけ左右反転();
	this.instance.setTransform(82.45,154.55,0.8811,0.8811,0,0,0,0.5,176.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// テープ３_そのまま貼り
	this.instance_1 = new lib.テープ３そのまま貼り();
	this.instance_1.setTransform(96.5,147.65,1.0702,0.9985,0,0,-20.859,50.2,98.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib._002, new cjs.Rectangle(61.9,0,198.49999999999997,309.1), null);


(lib.紫作品１号完成品のコピー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品むらさき();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品むらさき();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙むらさき();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.紫作品１号完成品のコピー, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.紫作品１号完成品の白 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品むらさきの白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品むらさきの白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// レイヤー_1
	this.instance_2 = new lib.後紙むらさきの白();
	this.instance_2.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FF0000").ss(1,1,1).p("AAA4mMAAAAxN");
	this.shape.setTransform(103,182.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance_2}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.紫作品１号完成品の白, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.紫作品１号完成品 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.床反射紫();
	this.instance.setTransform(100.65,382.4,1,1,0,0,0,101.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// レイヤー_2
	this.instance_1 = new lib.前紙の部品むらさき();
	this.instance_1.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_2 = new lib.前紙の部品むらさき();
	this.instance_2.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// レイヤー_1
	this.instance_3 = new lib.後紙むらさき();
	this.instance_3.setTransform(102.05,179.4,1,1,0,0,0,100.5,154);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.紫作品１号完成品, new cjs.Rectangle(-0.8,0,206.60000000000002,416), null);


(lib.感動前 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.青作品完成品２号の白();
	this.instance.setTransform(555.35,342,1.0969,1.0969,0,0,0,101.5,176.1);

	this.instance_1 = new lib.橙作品１号完成品の白();
	this.instance_1.setTransform(984.95,343.9,0.9416,0.9416,0,0,0,103.2,176);

	this.instance_2 = new lib.緑作品１号完成品の白();
	this.instance_2.setTransform(322.25,352.25,0.8926,0.8926,0,0,0,103.1,176);

	this.instance_3 = new lib.黄作品２号完成品の白();
	this.instance_3.setTransform(775.65,340.3,0.9215,0.9215,0,0,0,103.2,176);

	this.instance_4 = new lib.緑作品２号完成品の白();
	this.instance_4.setTransform(746.5,142.85,0.6593,0.6593,0,0,0,103.2,176.2);

	this.instance_5 = new lib.桃作品１号完成品の白();
	this.instance_5.setTransform(103.5,350.95,0.982,0.982,0,0,0,105.8,175.9);

	this.instance_6 = new lib.赤作品１号完成品の白();
	this.instance_6.setTransform(550.9,141.2,0.8193,0.8193,0,0,0,102.8,179.4);

	this.instance_7 = new lib.青作品完成品１号の白();
	this.instance_7.setTransform(154.35,152.65,0.7978,0.6784,0,0,0,101.3,208);

	this.instance_8 = new lib.黄作品１号完成品の白();
	this.instance_8.setTransform(343,139.4,0.6934,0.6934,0,0,0,92,168.5);

	this.instance_9 = new lib.紫作品１号完成品の白();
	this.instance_9.setTransform(932.2,151.75,0.7966,0.7966,0,0,0,103.2,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.感動前, new cjs.Rectangle(0,0,1081.6,534.4), null);


(lib.感動 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.青作品完成品２号のコピー();
	this.instance.setTransform(555.35,342,1.0969,1.0969,0,0,0,101.5,176.1);

	this.instance_1 = new lib.橙作品１号完成品のコピー();
	this.instance_1.setTransform(984.95,343.9,0.9416,0.9416,0,0,0,103.2,176);

	this.instance_2 = new lib.緑作品１号完成品のコピー();
	this.instance_2.setTransform(322.25,352.25,0.8926,0.8926,0,0,0,103.1,176);

	this.instance_3 = new lib.黄作品２号完成品のコピー();
	this.instance_3.setTransform(775.65,340.3,0.9215,0.9215,0,0,0,103.2,176);

	this.instance_4 = new lib.緑作品２号完成品();
	this.instance_4.setTransform(746.5,142.85,0.6593,0.6593,0,0,0,103.2,176.2);

	this.instance_5 = new lib.桃作品１号完成品のコピー();
	this.instance_5.setTransform(103.5,350.95,0.982,0.982,0,0,0,105.8,175.9);

	this.instance_6 = new lib.赤作品１号完成品();
	this.instance_6.setTransform(550.9,141.2,0.8193,0.8193,0,0,0,102.8,179.4);

	this.instance_7 = new lib.青作品完成品１号();
	this.instance_7.setTransform(154.35,152.65,0.7978,0.6784,0,0,0,101.3,208);

	this.instance_8 = new lib.黄作品１号完成品();
	this.instance_8.setTransform(343,139.4,0.6934,0.6934,0,0,0,92,168.5);

	this.instance_9 = new lib.紫作品１号完成品のコピー();
	this.instance_9.setTransform(932.2,151.75,0.7966,0.7966,0,0,0,103.2,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.感動, new cjs.Rectangle(0,0,1081.6,603), null);


(lib.緑作品２号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品２号の前の紙のひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品２号の前の紙の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品２号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.緑作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.緑作品１の前パーツの白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.緑作品１の前パーツの白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.緑作品１号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.黄作品２号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品黄２号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品黄２号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品２号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.黄作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品黄１号の白左();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品黄１号の白右();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.黄作品１号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.橙作品１号の紙あけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.橙作品１号前紙の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.橙作品１号前紙の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.橙作品１号の紙あけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.青作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 前の紙
	this.instance = new lib.青作品１白の前パーツ左();
	this.instance.setTransform(51.7,176,1,1,0,0,0,51.3,176);

	this.instance_1 = new lib.青作品１白の前パーツ右();
	this.instance_1.setTransform(101.55,178,0.967,1,0,0,180,104.4,178);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.青作品１号の紙だけ, new cjs.Rectangle(-0.9,0,204.70000000000002,352), null);


(lib.赤作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品赤１号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品赤１号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.赤作品１号の紙だけ, new cjs.Rectangle(0.4,7.1,205.4,344.9), null);


(lib.桃作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品桃１号の白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品桃１号の白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.桃作品１号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.紫作品１号の紙だけ = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_2
	this.instance = new lib.前紙の部品むらさきの白ひだり();
	this.instance.setTransform(51.7,176,0.999,1,0,0,180,51.4,176);

	this.instance_1 = new lib.前紙の部品むらさきの白みぎ();
	this.instance_1.setTransform(154.45,176,1,1,0,0,0,51.4,176);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.紫作品１号の紙だけ, new cjs.Rectangle(0.4,0,205.4,352), null);


(lib.下は切らないでムービー = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_3
	this.instance = new lib.ライト１();
	this.instance.setTransform(188.65,39.4,1,1,0,0,0,33.8,17.4);
	this.instance.alpha = 0.3281;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.0391},11).to({alpha:0.3203},11).wait(1));

	// レイヤー_4
	this.instance_1 = new lib.下は切らないで("synched",0);
	this.instance_1.setTransform(153.7,35.25,1,1,0,0,0,153.7,28.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.1094},11).to({alpha:1},11).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-20.6,4.4,306.8,60.699999999999996);


(lib.テープ内側せつめい = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.矢印まとめ();
	this.instance.setTransform(-15.45,120.2,0.3313,1,0,0,180,34.6,129.2);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF99CC").s().p("AgeBUQgMgLAAgRQABgKAHgJQAKgJAMAAQAOAAALALQANANAEAbQAOgCAKgKQALgLAAgSQAAgUgMgLQgLgLgZAAQgdAAgQALQgQALgYAcIgPgOQBBhAAggrIg6AGIgHgUQAtAAAggFIAJgEIAJAKQALAKgPACIg0A8QARgEAMAAQAjAAAQAQQAQAPAAAZQAAAbgOAOQgVAWgiAAQgeAAgPgPgAgVAvQgEAEgBAGQABAIAHAIQAJAJAOgBIAHAAQgCgXgJgIQgEgGgHAAQgHgBgEAEg");
	this.shape.setTransform(-40.45,244.75);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FF99CC").s().p("AgcBTQgJgJAAgPQAAgMAHgIQALgKAUAAQAMAAAMACQACgegCgfIhCAFIAAgTIBAgEQgBgYgDgVIATAAQAKADgIAFIACAkIAwgCIAAATIguABQACAigCAiQAbAKAZASIgLARQgTgPgWgLQAAARgKAKQgLAKgVAAQgTAAgLgKgAgPAyQgFAFAAAEQAAAIAEADQAGAHALgBQANABAFgHQAHgHgBgOQgPgEgJAAQgLAAgFAFgAhfAeQAAhHALgsIAUAEQAGACgHAEQgKAfAABKQAAAjAFAUIgVAEQgEgZAAgig");
	this.shape_1.setTransform(-39.725,220.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF99CC").s().p("AgKA+QgVgWAAgdQAAgpAhgYIhWAMIgFgVQBYgGBYgPIADAVQgfAAgSAGQgUAHgRARQgQARAAAaQAAAWANANQASASAzACIgHAUQg1gDgUgUg");
	this.shape_2.setTransform(-40.625,198.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FF99CC").s().p("AgSBYQgiAAAAgiIAAhBIgtADIgDgSIAwgDIAAgtIAQAAQAJABgHAFIAAAnIBCgFIAAg1IARAAQAJABgIAGIAAAtIAxgDIACATIgzABIAAAgQAAAZgYAAIgcAAIgEgUIAdAAQAJABAAgKIAAgbIhCAFIAABAQAAAQARAAIBXAAIgDAUg");
	this.shape_3.setTransform(-40.575,174.65);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FF99CC").s().p("AALBjQguAAgSgTQgOgNAAgRQAAgRAJgKQARgQAiAAQAhAAAFADQgVgagIgTQgkADgkAAIgGgSQAsAAAbgCQgJgZgDgVIATAAQAIABgHAGQAEARAHAVQAggDAWgGIAFAUIg0AGQASAiAlAYIgNAQQghgPggAAQgeAAgLALQgFAGgBAKQABAJAHAIQAOAMAtAAIAfAAIgEAUg");
	this.shape_4.setTransform(-40.3,152.675);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FF99CC").s().p("AhYBbQAYg4AKg+QgWACgQAAIgEgSQAZAAATgCIAHgwIASAEQAKADgIAEQgDALgFAZQAWgDAPgFIAEASIgrAIQgNBPgVAugAAwBgQgiAAgegQIAJgRQAWANAhAAIAoAAIAAAUgAgCgBQAlgQAtAAIADASQg0ACgeANgAAkhCIAIgNIAjAYIgIAMIgjgXgAA2hUIAIgNQAOAJAVAPIgIAMQgUgOgPgJg");
	this.shape_5.setTransform(-40.1,128.85);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FF99CC").s().p("AAHBQQAbgaAJgnQgfgMgfgDQgZAzgIAIQgKALgPAAQgLAAgHgHQgIgIAAgRQAAgSASgSQAUgTAhAAIAUg0IgyALIgJgSQAegDAbgGIALgFIAOAMQAJAFgKADQgKAUgOAiQAcADAgALQACgVgBggIARAEQAKABgIAGQAAAdgCASQARAHAXALIgJASIgigSQgJApgbAdgAhHALQgPAPAAAMQAAAGAEADQACADAGAAQAIAAAGgKQAGgIAQggQgVAAgMALg");
	this.shape_6.setTransform(-40.325,105.925);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF99CC").s().p("AgcBTQgJgJAAgPQAAgMAHgHQALgLAUAAQAMAAAMACQACgegCgfIhCAFIAAgTIBAgEQgBgYgDgVIATAAQAKACgIAGIACAkIAwgCIAAATIguACQACAhgCAiQAbAKAZASIgLARQgTgOgWgLQAAAQgKAKQgLALgVAAQgTAAgLgLgAgPAyQgFAFAAAEQAAAIAEADQAGAGALAAQANAAAFgGQAHgHgBgOQgPgEgJAAQgLAAgFAFgAhfAfQAAhIALgsIAUADQAGADgHAEQgKAfAABLQAAAiAFAUIgVAEQgEgZAAghg");
	this.shape_7.setTransform(-39.725,82.8);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FF99CC").s().p("AAAA+IgHgmQgBgKgLAAQgXgBgQAbQgKAQgKAZIgUgKQAlg6AzhpIASALQAHAGgJABQgSAcgaAvQAPgEAMAAQALAAAFAEQAGAHACATIAFAiQACALANAAQALAAAJgIQARgRAJgxIAUAJQgLAzgRARQgSASgWAAQgcgBgDgeg");
	this.shape_8.setTransform(-40.425,60.1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FF99CC").s().p("AgvBXIAGgWQAWALANAAQAKAAAEgEQAGgGAAgNQAAgPgJgIQgJgLgOgGQgVgKgFgDQgEgFAAgIQAAgIAIgPIAWAJQgHAKAAADQAAADAKAEQAbAMAKAKQAOAOAAAYQAAAXgMAMQgKAKgUABQgSAAgXgMgAhoBBQAYgXAbgXIARAOQgiAbgTAVgAArAJIAQgKQAdAaARAdIgRANQgZgngUgTgAgrhIIALgSQAdAPAeAJIgKAUQgqgQgSgKgAAphFIAJgLQASALAOALIgJALQgSgOgOgIgAA2hXIAJgLQATALANALIgJALQgSgOgOgIg");
	this.shape_9.setTransform(-40.125,36.85);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FF99CC").s().p("AAAA+IgHgmQgBgKgLAAQgXAAgQAaQgKAQgKAZIgUgKQAlg6AzhoIASAKQAHAGgJABQgSAcgaAvQAPgEAMAAQALAAAFAEQAGAHACATIAFAiQACALANAAQALABAJgJQARgQAJgyIAUAJQgLAzgRAQQgSATgWgBQgcAAgDgeg");
	this.shape_10.setTransform(-40.425,14.1);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FF99CC").s().p("AgcBTQgJgJAAgOQAAgNAHgHQALgLAUAAQAMAAAMADQACgfgCgeIhCAEIAAgTIBAgDQgBgagDgTIATAAQAKACgIAFIACAlIAwgDIAAATIguACQACAhgCAiQAbAKAZASIgLARQgTgPgWgKQAAAQgKAKQgLALgVAAQgTAAgLgLgAgPAzQgFAEAAAFQAAAGAEAEQAGAGALABQANgBAFgGQAHgHgBgNQgPgFgJAAQgLAAgFAGgAhfAfQAAhIALgsIAUADQAGADgHAEQgKAfAABLQAAAiAFAVIgVADQgEgZAAghg");
	this.shape_11.setTransform(-39.725,-9.2);

	this.instance_1 = new lib.テープ３そのまま貼り();
	this.instance_1.setTransform(328.7,119.35,1,1,0,0,0,341.3,83.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ内側せつめい, new cjs.Rectangle(-53.9,-21.7,88.69999999999999,290.4), null);


(lib.テープ内側左側 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// レイヤー_1
	this.instance = new lib.テープ３そのまま貼り();
	this.instance.setTransform(328.7,119.35,1,1,0,0,0,341.3,83.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.テープ内側左側, new cjs.Rectangle(3,-3.5,31.799999999999997,272.2), null);


// stage content:
(lib.lampshadeHTML5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {top:0,zairyou:1,mihon:3,m20:4,m30:5,m40:6,m50:7,m60:8,m70:9,m80:10,tukuru:11,t10:21,t20:22,t30:28,t35:29,t40:50,t50:51,t60:52,t70:53,t80:75,t90:83,t100:98,t110:99,t120:115,t123:116,t125:137,t130:138,t140:139,t145:140,t150:141,t160:142,t170:143,t180:144,t190:145,t200:146,t210:147,t220:148,t230:149,t240:150,t250:151,t260:152,t270:153,t280:154,t290:155,t300:156,t310:157,t320:158,t330:159,t340:160,t350:161,t355:162,t360:163,t370:164,t380:173,t390:203,t400:207,t410:224,t420:225,t430:226,t440:227,t450:228,t470:309,t490:336,t500:337,t510:338,t520:390,t530:391,t540:429};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,3,4,5,6,7,8,9,10,11,21,22,28,29,50,51,52,53,75,83,98,99,115,116,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,173,203,207,224,225,226,227,228,309,336,337,338,390,391,429];
	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		
		this.zairyou_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame()
		{
			this.gotoAndStop("zairyou");
		}
		
		;
		
		
		
		this.mihon_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_2.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_2()
		{
			this.gotoAndStop("mihon");
		}
		
		;
		
		
		this.tukuru_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_3.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_3()
		{
			this.gotoAndStop("tukuru");
		}
		
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_4.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_4()
		{
			this.gotoAndStop("t550");
		}
		
		;
		
		
		/* クリックして特定のフレームに移動し、停止
		特定のシンボルインスタンス上でクリックすると、再生ヘッドがタイムラインの指定フレームに移動し、ムービーが停止します。
		メインタイムラインまたはムービークリップタイムライン上で使用できます。
		
		手順 :
		1. 以下のコード内の数値 5 を、シンボルインスタンスのクリック時に再生ヘッドが移動するフレームの番号に置き換えます。
		2. EaselJS のフレーム番号は、1 ではなく 0 から始まります。
		*/
		
		
		this.rinji.addEventListener("click", fl_ClickToGoToAndStopAtFrame_75.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_75()
		{
			this.gotoAndStop("t430");
		}
	}
	this.frame_1 = function() {
		this.stop();
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_6.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_6()
		{
			this.gotoAndStop("top");
		}
	}
	this.frame_3 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_7.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_7()
		{
			this.gotoAndStop("zairyou");
		}
	}
	this.frame_4 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_8.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_8()
		{
			this.gotoAndStop("mihon");
		}
	}
	this.frame_5 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_9.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_9()
		{
			this.gotoAndStop("m20");
		}
	}
	this.frame_6 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_10.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_10()
		{
			this.gotoAndStop("m30");
		}
	}
	this.frame_7 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_11.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_11()
		{
			this.gotoAndStop("m40");
		}
	}
	this.frame_8 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_12.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_12()
		{
			this.gotoAndStop("m50");
		}
	}
	this.frame_9 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_13.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_13()
		{
			this.gotoAndStop("m60");
		}
	}
	this.frame_10 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_14.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_14()
		{
			this.gotoAndStop("m70");
		}
	}
	this.frame_11 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_15.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_15()
		{
			this.gotoAndStop("m80");
		}
	}
	this.frame_21 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_16.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_16()
		{
			this.gotoAndStop("tukuru");
		}
	}
	this.frame_22 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_17.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_17()
		{
			this.gotoAndStop("t10");
		}
	}
	this.frame_28 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_18.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_18()
		{
			this.gotoAndStop("t20");
		}
	}
	this.frame_29 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_19.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_19()
		{
			this.gotoAndStop("t30");
		}
	}
	this.frame_50 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_20.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_20()
		{
			this.gotoAndStop("t35");
		}
	}
	this.frame_51 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_21.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_21()
		{
			this.gotoAndStop("t40");
		}
	}
	this.frame_52 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_22.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_22()
		{
			this.gotoAndStop("t50");
		}
	}
	this.frame_53 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_23.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_23()
		{
			this.gotoAndStop("t60");
		}
	}
	this.frame_75 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_24.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_24()
		{
			this.gotoAndStop("t70");
		}
	}
	this.frame_83 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_25.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_25()
		{
			this.gotoAndStop("t80");
		}
	}
	this.frame_98 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_26.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_26()
		{
			this.gotoAndStop("t90");
		}
	}
	this.frame_99 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_27.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_27()
		{
			this.gotoAndStop("t100");
		}
	}
	this.frame_115 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_29.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_29()
		{
			this.gotoAndStop("t110");
		}
	}
	this.frame_116 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_29.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_29()
		{
			this.gotoAndStop("t120");
		}
	}
	this.frame_137 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_29.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_29()
		{
			this.gotoAndStop("t123");
		}
	}
	this.frame_138 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_30.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_30()
		{
			this.gotoAndStop("t125");
		}
	}
	this.frame_139 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_31.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_31()
		{
			this.gotoAndStop("t130");
		}
	}
	this.frame_140 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_32.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_32()
		{
			this.gotoAndStop("t140");
		}
	}
	this.frame_141 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_33.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_33()
		{
			this.gotoAndStop("t145");
		}
	}
	this.frame_142 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_34.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_34()
		{
			this.gotoAndStop("t150");
		}
	}
	this.frame_143 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_35.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_35()
		{
			this.gotoAndStop("t160");
		}
	}
	this.frame_144 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_36.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_36()
		{
			this.gotoAndStop("t170");
		}
	}
	this.frame_145 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_37.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_37()
		{
			this.gotoAndStop("t180");
		}
	}
	this.frame_146 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_38.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_38()
		{
			this.gotoAndStop("t190");
		}
	}
	this.frame_147 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_39.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_39()
		{
			this.gotoAndStop("t200");
		}
	}
	this.frame_148 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_40.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_40()
		{
			this.gotoAndStop("t210");
		}
	}
	this.frame_149 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_41.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_41()
		{
			this.gotoAndStop("t220");
		}
	}
	this.frame_150 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_42.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_42()
		{
			this.gotoAndStop("t230");
		}
	}
	this.frame_151 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_43.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_43()
		{
			this.gotoAndStop("t240");
		}
	}
	this.frame_152 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_44.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_44()
		{
			this.gotoAndStop("t250");
		}
	}
	this.frame_153 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_45.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_45()
		{
			this.gotoAndStop("t260");
		}
	}
	this.frame_154 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_47.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_47()
		{
			this.gotoAndStop("t270");
		}
	}
	this.frame_155 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_46.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_46()
		{
			this.gotoAndStop("t280");
		}
	}
	this.frame_156 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_48.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_48()
		{
			this.gotoAndStop("t290");
		}
	}
	this.frame_157 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_49.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_49()
		{
			this.gotoAndStop("t300");
		}
	}
	this.frame_158 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_50.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_50()
		{
			this.gotoAndStop("t310");
		}
	}
	this.frame_159 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_51.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_51()
		{
			this.gotoAndStop("t320");
		}
	}
	this.frame_160 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_52.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_52()
		{
			this.gotoAndStop("t330");
		}
	}
	this.frame_161 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_53.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_53()
		{
			this.gotoAndStop("t340");
		}
	}
	this.frame_162 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_54.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_54()
		{
			this.gotoAndStop("t350");
		}
	}
	this.frame_163 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_55.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_55()
		{
			this.gotoAndStop("t355");
		}
	}
	this.frame_164 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_56.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_56()
		{
			this.gotoAndStop("t360");
		}
	}
	this.frame_173 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_57.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_57()
		{
			this.gotoAndStop("t370");
		}
	}
	this.frame_203 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_58.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_58()
		{
			this.gotoAndStop("t380");
		}
	}
	this.frame_207 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_59.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_59()
		{
			this.gotoAndStop("t390");
		}
	}
	this.frame_224 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_60.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_60()
		{
			this.gotoAndStop("t400");
		}
	}
	this.frame_225 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_61.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_61()
		{
			this.gotoAndStop("t410");
		}
	}
	this.frame_226 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_62.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_62()
		{
			this.gotoAndStop("t420");
		}
	}
	this.frame_227 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_63.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_63()
		{
			this.gotoAndStop("t430");
		}
	}
	this.frame_228 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_64.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_64()
		{
			this.gotoAndStop("t440");
		}
	}
	this.frame_309 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_66.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_66()
		{
			this.gotoAndStop("t450");
		}
	}
	this.frame_336 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_68.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_68()
		{
			this.gotoAndStop("t470");
		}
	}
	this.frame_337 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_69.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_69()
		{
			this.gotoAndStop("t490");
		}
	}
	this.frame_338 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_70.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_70()
		{
			this.gotoAndStop("t500");
		}
	}
	this.frame_390 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_71.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_71()
		{
			this.gotoAndStop("t510");
		}
	}
	this.frame_391 = function() {
		this.stop();
		
		
		this.next_btm.addEventListener("click", fl_MouseClickHandler.bind(this));
		function fl_MouseClickHandler()
		{
		   this.play();
		}
		;
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_72.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_72()
		{
			this.gotoAndStop("t520");
		}
	}
	this.frame_429 = function() {
		this.stop();
		
		
		
		
		this.back_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_73.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_73()
		{
			this.gotoAndStop("t530");
		}
		
		
		
		
		this.gototop_btm.addEventListener("click", fl_ClickToGoToAndStopAtFrame_76.bind(this));
		
		function fl_ClickToGoToAndStopAtFrame_76()
		{
			this.gotoAndStop("top");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(2).call(this.frame_3).wait(1).call(this.frame_4).wait(1).call(this.frame_5).wait(1).call(this.frame_6).wait(1).call(this.frame_7).wait(1).call(this.frame_8).wait(1).call(this.frame_9).wait(1).call(this.frame_10).wait(1).call(this.frame_11).wait(10).call(this.frame_21).wait(1).call(this.frame_22).wait(6).call(this.frame_28).wait(1).call(this.frame_29).wait(21).call(this.frame_50).wait(1).call(this.frame_51).wait(1).call(this.frame_52).wait(1).call(this.frame_53).wait(22).call(this.frame_75).wait(8).call(this.frame_83).wait(15).call(this.frame_98).wait(1).call(this.frame_99).wait(16).call(this.frame_115).wait(1).call(this.frame_116).wait(21).call(this.frame_137).wait(1).call(this.frame_138).wait(1).call(this.frame_139).wait(1).call(this.frame_140).wait(1).call(this.frame_141).wait(1).call(this.frame_142).wait(1).call(this.frame_143).wait(1).call(this.frame_144).wait(1).call(this.frame_145).wait(1).call(this.frame_146).wait(1).call(this.frame_147).wait(1).call(this.frame_148).wait(1).call(this.frame_149).wait(1).call(this.frame_150).wait(1).call(this.frame_151).wait(1).call(this.frame_152).wait(1).call(this.frame_153).wait(1).call(this.frame_154).wait(1).call(this.frame_155).wait(1).call(this.frame_156).wait(1).call(this.frame_157).wait(1).call(this.frame_158).wait(1).call(this.frame_159).wait(1).call(this.frame_160).wait(1).call(this.frame_161).wait(1).call(this.frame_162).wait(1).call(this.frame_163).wait(1).call(this.frame_164).wait(9).call(this.frame_173).wait(30).call(this.frame_203).wait(4).call(this.frame_207).wait(17).call(this.frame_224).wait(1).call(this.frame_225).wait(1).call(this.frame_226).wait(1).call(this.frame_227).wait(1).call(this.frame_228).wait(81).call(this.frame_309).wait(27).call(this.frame_336).wait(1).call(this.frame_337).wait(1).call(this.frame_338).wait(52).call(this.frame_390).wait(1).call(this.frame_391).wait(38).call(this.frame_429).wait(1));

	// button
	this.back_btm = new lib.back_btm();
	this.back_btm.name = "back_btm";
	this.back_btm.setTransform(19.65,386.75,0.49,0.49,0,0,0,33.5,15);

	this.tukuru_btm = new lib.tukuru_btm();
	this.tukuru_btm.name = "tukuru_btm";
	this.tukuru_btm.setTransform(281.05,250.8,1,1,0,0,0,85.5,12);

	this.mihon_btm = new lib.mihon_btm();
	this.mihon_btm.name = "mihon_btm";
	this.mihon_btm.setTransform(281.05,214.3,1,1,0,0,0,85.5,12);

	this.zairyou_btm = new lib.zairyou_btm();
	this.zairyou_btm.name = "zairyou_btm";
	this.zairyou_btm.setTransform(281.05,180.05,1,1,0,0,0,85.5,12);

	this.next_btm = new lib.next_btm();
	this.next_btm.name = "next_btm";
	this.next_btm.setTransform(515.45,384,1,1,0,0,0,33.6,15);

	this.gototop_btm = new lib.gototop_btm();
	this.gototop_btm.name = "gototop_btm";
	this.gototop_btm.setTransform(515.45,384,1,1,0,0,0,33.6,15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.zairyou_btm},{t:this.mihon_btm},{t:this.tukuru_btm},{t:this.back_btm,p:{regX:33.5,scaleX:0.49,scaleY:0.49,x:19.65,y:386.75}}]}).to({state:[{t:this.next_btm},{t:this.back_btm,p:{regX:33.6,scaleX:1,scaleY:1,x:36.45,y:384}}]},1).to({state:[{t:this.gototop_btm},{t:this.back_btm,p:{regX:33.6,scaleX:1,scaleY:1,x:36.45,y:384}}]},428).wait(1));

	// 言葉
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgHAIQgDgDAAgFQAAgDADgEQADgDAEAAQAFAAADADQADAEAAADQAAAFgDADQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape.setTransform(279.875,386.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgLQAAgNALgIIgeAEIgCgHQAfgCAegFIABAGQgLAAgGADQgHACgGAGQgFAGAAAIQAAAIAFAFQAFAGASAAIgCAHQgTgBgGgHgAAMgFIADgDIAMAHIgEADIgLgHgAASgNIADgDIAMAIIgDADIgMgIg");
	this.shape_1.setTransform(274.525,384.15);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_2.setTransform(267.175,383.875);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgPAXIAAgtIAHAAIAAAEQADgEAFgBQAHAAAEAFQAFAFAAAIQAAAJgFAFQgEAEgHAAQgFAAgDgFIAAAPgAgFgOQgDADAAAEIAAAFQAAADADADQADAEACAAQADAAADgDQADgDAAgHQAAgGgDgEQgDgCgDAAQgCAAgDADg");
	this.shape_3.setTransform(261.675,385.5);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgKAfIAAgGQAFACAEAAQACAAACgCIABgDIAAgjIAHAAIAAAjQAAAEgDADQgEADgFAAQgFAAgEgBgAAEgXIAAgIIAHAAIAAAIg");
	this.shape_4.setTransform(258.075,384.625);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgDAEIAAgGIAHAAIAAAGg");
	this.shape_5.setTransform(257.125,386.35);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgKASIAAgiIAFAAIAAAJIAEgFQAEgFAIAAIAAAHIgDAAQgFAAgDAEQgDADgCADIAAASg");
	this.shape_6.setTransform(255.1,384.925);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgKANQgGgFAAgIQAAgHAGgGQAEgEAGAAQAHAAAFAEQAFAGAAAHQAAAIgFAFQgFAFgHAAQgGAAgEgFgAgFgJQgEAEAAAFQAAAHAEADQACADADgBQAEABADgDQADgDAAgHQAAgFgEgEQgCgDgEAAQgDAAgCADg");
	this.shape_7.setTransform(251.475,384.95);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgDAEIAAgGIAHAAIAAAGg");
	this.shape_8.setTransform(248.625,386.35);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AgNAPQgCgCAAgEQAAgFACgCQAEgDAFgBIAGgCIAFgBQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAgBgBAAQgBgDgEAAQgDAAgCADIgCADIgHAAQABgFADgDQAEgDAGAAQAHAAADADQAEAEAAAEIAAASQAAAEACACIgHAAQgBgBAAAAQAAAAAAgBQgBgBAAAAQAAgBAAgBQgEAFgHAAQgFAAgEgDgAAEABIgHABQgBABAAAAQgBAAAAAAQgBAAAAABQAAAAgBAAQAAABgBAAQAAABAAAAQAAABgBAAQAAAAAAABQAAAAAAABQABAAAAABQAAAAAAABQABAAAAABQAAAAABAAQAAAAAAAAQABAAABAAQAAAAABAAQAEAAAEgDIACgDIAAgGIgDABg");
	this.shape_9.setTransform(245.925,384.95);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("AgCAbIAAg1IAFAAIAAA1g");
	this.shape_10.setTransform(243.15,384.025);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AgNAPQgCgCAAgEQAAgFACgCQAEgDAFgBIAGgCIAFgBQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAgBgBAAQgBgDgEAAQgDAAgCADIgCADIgHAAQABgFADgDQAEgDAGAAQAHAAADADQAEAEAAAEIAAASQAAAEACACIgHAAQgBgBAAAAQAAAAAAgBQgBgBAAAAQAAgBAAgBQgEAFgHAAQgFAAgEgDgAAEABIgHABQgBABAAAAQgBAAAAAAQgBAAAAABQAAAAgBAAQAAABgBAAQAAABAAAAQAAABgBAAQAAAAAAABQAAAAAAABQABAAAAABQAAAAAAABQABAAAAABQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAEAAAEgDIACgDIAAgGIgDABg");
	this.shape_11.setTransform(240.425,384.95);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#FFFFFF").s().p("AgCAbIAAg1IAFAAIAAA1g");
	this.shape_12.setTransform(237.65,384.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AgPAXIAAgtIAHAAIAAAEQADgEAFgBQAHAAAEAFQAFAFAAAIQAAAJgFAFQgEAEgHAAQgFAAgDgFIAAAPgAgFgOQgDADAAAEIAAAFQAAADADADQADAEACAAQADAAADgDQADgDAAgHQAAgGgDgEQgDgCgDAAQgCAAgDADg");
	this.shape_13.setTransform(234.825,385.5);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#FFFFFF").s().p("AgDAEIAAgGIAHAAIAAAGg");
	this.shape_14.setTransform(232.025,386.35);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#FFFFFF").s().p("AgKAOQgEgCAAgGIAHAAIABAFQACACAEAAQAFAAACgCIABgDIgBgDIgFgCIgHgCIgFgBQgDgEAAgCQAAgEADgEQAEgDAGAAQAHAAADADQADAEAAAEIgFAAIgCgEQgCgCgEAAQgDAAgCACQAAAAAAABQAAAAgBABQAAAAAAABQAAAAAAABIAAACIAHACIAIACIADACQACACAAAEQAAADgDADQgDAEgIAAQgHAAgDgEg");
	this.shape_15.setTransform(229.35,384.95);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#FFFFFF").s().p("AgCAbIAAgiIAFAAIAAAigAgCgRIAAgIIAFAAIAAAIg");
	this.shape_16.setTransform(226.65,384.05);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#FFFFFF").s().p("AgPAXIAAgtIAHAAIAAAEQADgEAFgBQAHAAAEAFQAFAFAAAIQAAAJgFAFQgEAEgHAAQgFAAgDgFIAAAPgAgFgOQgDADAAAEIAAAFQAAADADADQADAEACAAQADAAADgDQADgDAAgHQAAgGgDgEQgDgCgDAAQgCAAgDADg");
	this.shape_17.setTransform(223.825,385.5);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#FFFFFF").s().p("AgNAPQgCgCAAgEQAAgFACgCQAEgDAFgBIAGgCIAFgBQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAgBgBAAQgBgDgEAAQgDAAgCADIgCADIgHAAQABgFADgDQAEgDAGAAQAHAAADADQAEAEAAAEIAAASQAAAEACACIgHAAQgBgBAAAAQAAAAAAgBQgBgBAAAAQAAgBAAgBQgEAFgHAAQgFAAgEgDgAAEABIgHABQgBABAAAAQgBAAAAAAQgBAAAAABQAAAAgBAAQAAABgBAAQAAABAAAAQgBABAAAAQAAAAAAABQAAAAAAABQAAAAABABQAAAAAAABQABAAAAABQAAAAABAAQAAAAABAAQAAAAABAAQAAAAABAAQAEAAAEgDIACgDIAAgGIgDABg");
	this.shape_18.setTransform(219.975,384.95);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#FFFFFF").s().p("AgCAbIAAg1IAFAAIAAA1g");
	this.shape_19.setTransform(217.2,384.025);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#FFFFFF").s().p("AgPAVQgIgIAAgMQAAgNAJgIQAGgGAJAAQAKAAAGAGQAHAHAAAKQAAAKgGAFQgDAEgEAAQgBAAgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBIgCgDQgEAFgEAAQgDAAgDgDQgDgDAAgGQAAgJAGgGQAEgEAEAAQAEAAACADIABgDIAGAAIgEAWIAAAEIACAAQAAAAABAAQABAAAAAAQABAAAAgBQABAAAAAAQAEgFAAgIQAAgKgFgFQgFgGgJAAQgHAAgGAGQgHAHAAANQAAAKAGAHQAGAGAHAAQAJAAAGgFIACACQgHAFgKAAQgJAAgGgGgAgBgJQgFAFAAAIQAAAEACACIACABQABAAAAAAQABAAAAgBQAAAAAAAAQABAAAAgBIACgCIAEgQQgCgDgDAAQgCAAgBADg");
	this.shape_20.setTransform(213.675,384.025);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#FFFFFF").s().p("AABAbIAAgpIgIAAIAAgDIADAAQAEAAABgDQADgDABgDIADAAIAAA1g");
	this.shape_21.setTransform(208.675,383.975);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#FFFFFF").s().p("AgKAXQgGgGAAgNIAAgGQAAgNAGgHQAEgEAGgBQAGABAFAEQAGAHAAANIAAAGQAAANgGAGQgFAFgGgBQgGABgEgFgAgEgSQgFAEAAAMIAAAGQAAAKAFAFQACADACAAQADAAADgDQADgEAAgLIAAgGQAAgMgDgEQgDgDgDABQgCgBgCADg");
	this.shape_22.setTransform(205,384);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#FFFFFF").s().p("AgNAPQgCgCAAgEQAAgFACgCQAEgDAFgBIAGgCIAFgBQAAgBAAAAQAAgBAAAAQAAgBgBAAQAAgBgBAAQgBgDgEAAQgDAAgCADIgCADIgHAAQABgFADgDQAEgDAGAAQAHAAADADQAEAEAAAEIAAASQAAAEACACIgHAAQgBgBAAAAQAAAAAAgBQgBgBAAAAQAAgBAAgBQgEAFgHAAQgFAAgEgDgAAEABIgHABQgBABAAAAQgBAAAAAAQgBAAAAABQgBAAAAAAQAAABgBAAQAAABAAAAQAAABgBAAQAAAAAAABQAAAAAAABQABAAAAABQAAAAAAABQABAAAAABQAAAAABAAQAAAAAAAAQABAAABAAQAAAAABAAQAEAAAEgDIACgDIAAgGIgDABg");
	this.shape_23.setTransform(201.125,384.95);

	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f("#FFFFFF").s().p("AATASIAAgYQAAAAAAgBQAAAAgBgBQAAAAAAAAQAAgBgBAAQAAAAgBgBQAAAAgBAAQAAAAgBgBQgBAAAAAAQgEAAgDADQgDACAAADIAAAVIgFAAIAAgYIgCgDQgBgCgEAAQgDAAgCADQgDACAAADIAAAVIgHAAIAAgiIAHAAIAAAFQAEgGAFAAQAGAAACADIADAEQAEgHAHAAQAFAAADADQADADAAAEIAAAZg");
	this.shape_24.setTransform(196.225,384.925);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("#FFFFFF").s().p("AgLAPQgEgDAAgEIAAgZIAHAAIAAAXQAAAEACABQAAABABAAQAAAAABAAQAAABABAAQAAAAABAAQAEAAADgDQAEgFAAgFIAAgRIAHAAIAAAiIgHAAIAAgGQgFAHgGAAQgGAAgDgDg");
	this.shape_25.setTransform(191.3,384.975);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f("#FFFFFF").s().p("AAJASIAAgXQAAgBAAgBQAAAAgBgBQAAAAAAgBQAAAAgBgBQgBgCgEAAQgCAAgEADQgEAFAAAEIAAASIgGAAIAAgiIAGAAIAAAGQAGgHAFAAQAGAAAEAEQACACAAAEIAAAZg");
	this.shape_26.setTransform(187.3,384.925);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("#FFFFFF").s().p("AAJAbIAAgYQAAgDgCgBQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAgBAAQgCAAgCADQgEACgCAHIAAASIgHAAIAAg1IAHAAIAAAZQAFgHAFAAQAHAAADADQADADABAEIAAAZg");
	this.shape_27.setTransform(183.3,384.025);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f("#FFFFFF").s().p("AgKANQgGgFAAgIQAAgHAGgGQAEgEAGAAQAHAAAFAEQAFAGAAAHQAAAIgFAFQgFAFgHAAQgGAAgEgFgAgFgJQgEAEAAAFQAAAHAEADQACADADgBQAEABADgDQADgDAAgHQAAgFgEgEQgCgDgEAAQgDAAgCADg");
	this.shape_28.setTransform(179.275,384.95);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("#FFFFFF").s().p("AgJAcQgDgCAAgGQAAgEACgCQAEgEAHAAIAIABIAAgUIgWABIAAgHIAVgBIgBgQIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAAAgBABIABANIARgBIAAAHIgRAAIAAAXQAKADAIAHIgDAFQgHgEgIgFQAAAHgDACQgEAFgHAAQgGAAgEgFgAgFARIgBADQAAABAAABQAAAAAAABQAAAAABABQAAAAAAABQACABAEAAQAEAAACgBQACgDAAgFIgIgBQgEAAgCABgAggAKQAAgYAEgPIAGABQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAQgDALAAAZQAAANABAGIgHACQgBgJAAgMg");
	this.shape_29.setTransform(173.475,383.9);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("#FFFFFF").s().p("AgGAfQgMAAAAgNIAAgVIgPABIgBgHIAQgBIAAgQIAGAAQABABAAAAQABAAAAABQAAAAgBAAQAAABAAAAIAAANIAWgBIAAgSIAGAAQABAAAAAAQABAAAAAAQAAABgBAAQAAABgBAAIAAAQIASgBIAAAGIgSAAIAAALQAAAJgIAAIgJAAIgBgHIAJAAQABAAAAAAQABAAAAgBQABAAAAgBQAAgBAAAAIAAgKIgWACIAAAWQAAAFAFABIAfAAIgCAHg");
	this.shape_30.setTransform(165.2,384);

	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#FFFFFF").s().p("AgQAkIAAgcIgNAPIgFgFIAIgJQAHgHADgFIAAgIIgPAEIgCgGIARgDIAAgTIAFAAQABAAABABQAAAAAAAAQAAABAAAAQAAAAgBABIAAANIAFADQAAAAABABQAAAAAAAAQAAABgBAAQAAAAgBABIgEAFIAAAEQANgLAMAAQAKAAAFAFQAFAGAAAIQAAAKgFAFQgHAHgNAFIgDgGQAMgEAFgGQAEgEAAgHQAAgFgEgFQgEgDgFAAQgMAAgNAMIAAAhg");
	this.shape_31.setTransform(157.175,383.925);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#FFFFFF").s().p("AgWAjIAAgfIAuAAIAAAeIgHAAIAAgDIghAAIAAAEgAgQAZIAhAAIAAgPIghAAgAgigGQAXgKAHgSIAIABQAAAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAQAMAPAUAHIgDAHQgVgIgMgRQgFAMgKAHIAhAAIAAAGIgiAAIAAgGQgFAFgHADg");
	this.shape_32.setTransform(149.2,383.925);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#FFFFFF").s().p("AgdATQgCgEAAgRIACgaIAGACQABAAAAABQABAAAAAAQAAABgBAAQAAABgBAAIgBAVQAAAMACAFQABAGADgBQADAAADgEIADgIIAHAFIgHALQgEAEgEAAQgIAAgEgJgAAIgTIAHgEQAOAPADATIgIADQgEgVgMgMg");
	this.shape_33.setTransform(141.55,384);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f("#FFFFFF").s().p("AgfAjIAAhFIAcAAIAAAdIgGAAIAAgCIgQAAIAAAqgAgZgMIAQAAIAAgGIgQAAgAgZgXIAQAAIAAgGIgQAAgAAUAiIgBgGIAGAAIABgBIAAgiIgQAAIAAACIgGAAIAAgdIAcAAIAAA/QAAAFgFAAgAAKgMIAQAAIAAgGIgQAAgAAKgXIAQAAIAAgGIgQAAgAgOAcIAAgcIAdAAIAAAaIgGAAIAAgDIgRAAIAAAFgAgIASIARAAIAAgNIgRAAg");
	this.shape_34.setTransform(133.7,384.025);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#FFFFFF").s().p("AgcAfQgDgDAAgFQAAgJAFgFQAFgFAGgDIAAgMIgOAAIgBgGIAPgBIAAgPIAHAAQAAAAABAAQAAAAAAABQAAAAAAAAQgBABAAAAIAAAMQAHgBAEgCIACAGIgNAEIAAAMQAIgCAEAAQANAAAHAFQAFAFAAAIQAAAHgEAEQgEAFgHAAQgHAAgEgEIgEgGIAFgEIAEAFQACADAEAAQAEAAACgDQADgCAAgFQAAgFgFgEQgEgEgJAAQgGAAgHACIAAARQAAAGgEADQgDADgGAAQgEAAgDgDgAgVANQgEAEAAAGQAAAAAAABQAAABAAAAQAAABABAAQAAABAAAAQABAAAAAAQAAABABAAQAAAAABAAQAAAAABAAQAFAAAAgIIAAgMIgGAFgAAMgUIAEgGQALAHAFAHIgFAFQgHgIgIgFg");
	this.shape_35.setTransform(126.025,383.925);

	this.shape_36 = new cjs.Shape();
	this.shape_36.graphics.f("#FFFFFF").s().p("AgHAIQgDgEAAgEQAAgEADgDQADgDAEAAQAFAAADADQADADAAAEQAAAEgDAEQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_36.setTransform(344.075,376.35);

	this.shape_37 = new cjs.Shape();
	this.shape_37.graphics.f("#FFFFFF").s().p("AgdAUQgCgGAAgQIABgaIAHACQABAAAAABQABAAAAAAQAAABgBAAQAAAAgBABIgBAVQAAAMABAFQACAFADABQADAAADgGIAEgHIAFAFIgFAKQgFAFgEABQgIgBgEgIgAAJgUIAGgDQAOAOADAVIgJABQgDgUgLgNg");
	this.shape_37.setTransform(338.5,373.95);

	this.shape_38 = new cjs.Shape();
	this.shape_38.graphics.f("#FFFFFF").s().p("AADAiQgOAAgHgGQgFgFAAgGQAAgGAEgDQAFgGAMAAQALAAACACQgIgJgDgGIgYAAIgCgGIAZgBIgFgPIAGAAQABAAABAAQAAAAAAAAQAAABAAAAQAAAAgBABIAEANQALgBAIgCIACAHIgSACQAFAMAOAHIgFAGQgMgFgKAAQgKAAgFAEQgBACAAADQAAADACADQAFAFAPgBIALAAIgBAHg");
	this.shape_38.setTransform(331.6,373.85);

	this.shape_39 = new cjs.Shape();
	this.shape_39.graphics.f("#FFFFFF").s().p("AgeAgQAJgUADgUIgNAAIgCgGIAQgBIACgRIAGABQABABABAAQAAAAAAABQAAAAAAAAQAAABgBAAIgCANIAMgDIABAGIgOADQgFAbgHAQgAARAhQgMAAgKgFIADgGQAHAFAMAAIAOAAIAAAGgAAAAAQAMgFAQAAIABAGQgSAAgKAEgAANgWIACgEIANAIIgDAEIgMgIgAATgdIADgEIAMAJIgDADIgMgIg");
	this.shape_39.setTransform(324.875,373.7);

	this.shape_40 = new cjs.Shape();
	this.shape_40.graphics.f("#FFFFFF").s().p("AgNAIQgFgEABgDQgBgDAEgDQATgTAGgJIAGAEQACADgEAAQgEAGgTATIgCABQAAAAAAABQAAAAAAABQABAAAAAAQAAABABAAQAQAOALAMIgGAGQgLgNgPgOg");
	this.shape_40.setTransform(318.8,373.8);

	this.shape_41 = new cjs.Shape();
	this.shape_41.graphics.f("#FFFFFF").s().p("AgJAiIgBgFIAHAAIABgBIAAgLIgNAAIAAgEIANAAIAAgHIgJAAIAAgFIAJAAIAAgFIgJAAQgCAUgSAOIgEgGQAQgNACgTIgQAAIAAgGIAWAAIAAAEIAJAAIAAgKIAFAAIAJgGIgmAAIAAgGIAsAAIACgBIAEAEQABABAAABQAAAAAAAAQAAABgBAAQAAAAgBgBIgUANIAAAEIAIAAIAAgFIAGAAIAAADIAAAHQAGgEAFgIIAFAFQABABAAAAQAAABAAAAQAAAAgBAAQAAAAgBAAQgGAHgHADQADALAOALIgFAIQgRgQgCgSIgJAAIAAAFIAIAAIAAAFIgIAAIAAAHIANAAIAAAEIgNAAIAAANQAAAFgDgBg");
	this.shape_41.setTransform(312.375,373.95);

	this.shape_42 = new cjs.Shape();
	this.shape_42.graphics.f("#FFFFFF").s().p("AgJAgIgBgHIAGAAQAAAAABAAQAAAAAAAAQAAAAABAAQAAAAAAgBIAAgmIAEABIAPgLIgtAAIAAgGIAyAAIACgBIAFAGQAAAAAAAAQAAAAAAABQAAAAAAAAQgBAAAAAAQgJAIgPAJIAAAjQAAAEgEAAg");
	this.shape_42.setTransform(304.4393,374.025);

	this.shape_43 = new cjs.Shape();
	this.shape_43.graphics.f("#FFFFFF").s().p("AgNAhQgKAAgEgDQgDgEAAgGIABgJIAHABIgCAIQAAAAABABQAAABAAAAQAAABABAAQAAABABAAQACACAGAAIAhAAIAAAHgAgagMIAAgHIAoAAIAAAHgAAMgVIAEgEIALAIIgCAEIgNgIgAARgcIADgEIAMAIIgDAEIgMgIg");
	this.shape_43.setTransform(297.05,373.425);

	this.shape_44 = new cjs.Shape();
	this.shape_44.graphics.f("#FFFFFF").s().p("AAHAbQAKgDAFgFQAFgFgBgHQABgIgFgEQgGgHgKAAQgDAMgGAOIAFAHIgEADIgEgFIgGAHQgEAEgEABQgEgBgEgEQgEgDAAgIQAAgLAMgMIgDgSIAGAAQABABAAAAQABAAAAAAQAAABAAAAQgBAAAAABIACAMQAIgGAHgBIADgOIAGACQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAIgCAKQALABAHAHQAHAGAAALQAAALgGAGQgGAGgKADgAgaAPQAAAFADADQAAAAABAAQAAAAABABQAAAAABAAQAAAAAAAAIAEgCIAFgHQgDgHgEgJQgIAIAAAIgAgNgFQAEAKACADQAFgJACgKQgHABgGAFg");
	this.shape_44.setTransform(289.25,373.75);

	this.shape_45 = new cjs.Shape();
	this.shape_45.graphics.f("#FFFFFF").s().p("AgUAbQgEgEAAgLIAAgpIAHAAQAAAAABAAQAAABAAAAQAAAAAAABQAAAAgBAAIAAAnQAAAIADACQAEAEAHAAQALAAAMgOIAFAGQgOAPgOAAQgLAAgGgGgAgDgVIADgEIALAIIgDAEIgLgIgAACgcIADgEIAMAIIgDAEIgMgIg");
	this.shape_45.setTransform(282.575,373.825);

	this.shape_46 = new cjs.Shape();
	this.shape_46.graphics.f("#FFFFFF").s().p("AgiAeQAJgOAHgVIgNABIgBgHIAQgBIAEgTIAHACQAEABgEABIgEAPIAIgBQADAAACACQAEAEAAAMQAAASgFAFQgDAEgEAAQgGgBgFgHIAEgFQAFAFACAAIADgBQACgEAAgPQAAgIgBgCQAAAAAAAAQAAgBgBAAQAAAAgBAAQAAAAgBAAIgIABQgHAWgJARgAAMgPIAFgEQANANAFASIgHADQgGgUgKgKg");
	this.shape_46.setTransform(275.275,373.75);

	this.shape_47 = new cjs.Shape();
	this.shape_47.graphics.f("#FFFFFF").s().p("AgJAhIgCgHIAHAAQAPAAAEgEQAEgDAAgEQAAgEgEgDQgCgDgHAAQgNAAgLANIgGAAIADghIAHACQABAAAAAAQAAABAAAAQAAAAAAABQAAAAgBAAIgCATQALgIANAAQAIAAAFAEQAEAEAAAHQAAAHgFAFQgGAGgRAAgAgSgbIADgFIAXAHIgDAHQgKgFgNgEg");
	this.shape_47.setTransform(268.075,373.825);

	this.shape_48 = new cjs.Shape();
	this.shape_48.graphics.f("#FFFFFF").s().p("AADAdQANgBAEgFQAEgDAAgGQAAgHgEgEQgEgDgHAAQgFAPgFAHIABAEIgFAEIgCgDQgIAGgFAAQgEAAgDgDQgDgDAAgGQAAgLAGgHQAFgDAEgDIABgMIgNABIgBgHIAOAAIACgOIAFAAQABAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIgBALQAOgBAKgCIACAHIgbACIAAAKQAFgCAGAAIABgFIAGABQABAAAAAAQABAAAAABQAAAAAAAAQAAABgBAAIgBADQAKAAAGAGQAFAFABAJQAAAJgGAFQgFAGgNACgAgTAHQgGAGAAAJQAAAAAAABQAAABABAAQAAABAAAAQABABAAAAIADABQAFAAAFgGQgDgJgBgJIgFAEgAgIAAQABAIADAHQAEgHACgJQgFAAgFABg");
	this.shape_48.setTransform(261.05,373.875);

	this.shape_49 = new cjs.Shape();
	this.shape_49.graphics.f("#FFFFFF").s().p("AgHAIQgDgEAAgEQAAgEADgDQADgDAEAAQAFAAADADQADADAAAEQAAAEgDAEQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_49.setTransform(253.825,376.35);

	this.shape_50 = new cjs.Shape();
	this.shape_50.graphics.f("#FFFFFF").s().p("AgcAfQAIgUAEgUIgOAAIgBgGIAPAAIADgRIAGABQABAAAAAAQABABAAAAQAAAAAAABQgBAAAAAAIgDANIAMgDIABAHIgOACQgFAbgGAQgAASAhQgLAAgKgGIADgGQAHAFALAAIAOAAIAAAHgAAAAAQAOgGAPAAIACAGQgSAAgLAFg");
	this.shape_50.setTransform(248.175,373.775);

	this.shape_51 = new cjs.Shape();
	this.shape_51.graphics.f("#FFFFFF").s().p("AgUAaQgEgEAAgLIAAgqIAHAAQABABAAAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAnQAAAHADADQAEAEAHgBQALAAAMgNIAFAGQgOAPgOAAQgLgBgGgFg");
	this.shape_51.setTransform(241.725,373.95);

	this.shape_52 = new cjs.Shape();
	this.shape_52.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgKQAAgOALgJIgeAFIgCgHQAfgDAegEIABAHQgLAAgGACQgHACgGAGQgFAGAAAJQAAAHAFAFQAFAGASABIgCAGQgTAAgGgIgAAMgFIADgEIAMAIIgEADIgLgHgAASgMIADgEIAMAHIgDAFIgMgIg");
	this.shape_52.setTransform(234.925,374.1);

	this.shape_53 = new cjs.Shape();
	this.shape_53.graphics.f("#FFFFFF").s().p("AAAAWIgCgNQAAgEgEAAQgIAAgGAJQgDAGgDAJIgHgEQAMgUASgkIAGAEQAAAAABABQAAAAAAAAQAAABgBAAQAAAAgBAAIgPAaQAGgBADAAQAEAAACABQABACABAGIACAMQABAEAEAAQAFAAACgCQAGgGAEgRIAGADQgDARgHAGQgGAGgHAAQgKAAgBgKg");
	this.shape_53.setTransform(227.35,373.775);

	this.shape_54 = new cjs.Shape();
	this.shape_54.graphics.f("#FFFFFF").s().p("AgGAfQgMgBABgLIAAgWIgQABIgBgHIARgBIAAgPIAFAAQABAAAAAAQABAAAAABQAAAAgBAAQAAABgBAAIAAANIAXgCIAAgSIAGAAQABABAAAAQABAAAAAAQAAABgBAAQAAABAAAAIAAAPIARAAIAAAGIgRABIAAAKQAAAIgJAAIgJAAIgBgGIAJAAQABAAAAAAQABAAAAgBQABAAAAgBQAAgBAAAAIAAgJIgXABIAAAWQABAFAFAAIAfAAIgCAIg");
	this.shape_54.setTransform(219.45,373.95);

	this.shape_55 = new cjs.Shape();
	this.shape_55.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_55.setTransform(211.875,373.825);

	this.shape_56 = new cjs.Shape();
	this.shape_56.graphics.f("#FFFFFF").s().p("AgDAiQgNAAgFgFQgDgDAAgGQAAgFADgDQAFgGAQAAIALABIgIgIQgNABgSAAIgBgFQAQAAANgCIgCgIIgYABIgBgGIAXAAIgCgNIAGAAQAAAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIACAKIAQgEIACAHIgRADIAEAHQAKgBAKgDIADAHIgTADQAEAFAIAGIgFAFQgMgCgGAAQgMAAgEADQgCADAAACQAAADACACQADADALAAIASAAIgBAGg");
	this.shape_56.setTransform(204.975,373.775);

	this.shape_57 = new cjs.Shape();
	this.shape_57.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgKQAAgOALgJIgeAFIgCgHQAfgDAegEIABAHQgLAAgGACQgHACgGAGQgFAGAAAJQAAAHAFAFQAFAGASABIgCAGQgTAAgGgIgAAMgFIADgEIAMAIIgEADIgLgHgAASgMIADgEIAMAHIgDAFIgMgIg");
	this.shape_57.setTransform(198.125,374.1);

	this.shape_58 = new cjs.Shape();
	this.shape_58.graphics.f("#FFFFFF").s().p("AgXAkIAAgVIAvAAIAAAUIgGAAIAAgCIgjAAIAAADgAgRAdIAjAAIAAgJIgjAAgAghALIAAgGIARAAIgDgFIAGgBIAEAGIAGAAIAAgHIgfAAIAAgFIAfAAIAAgFIgWAAIAAgFIAWAAIAAgFIgbAAIAAgFIAQAAIgEgFIAGgDIAGAIIAMAAIAEgJIAHACQABAAAAAAQAAABAAAAQAAAAgBAAQAAAAgBABIgDAFIASAAIAAAFIgcAAIAAAFIAWAAIAAAFIgWAAIAAAFIAgAAIAAAFIgUAAIAFACQAAAAABAAQAAAAgBAAQAAAAAAAAQAAAAgBAAIgCAFIARAAIAAAGgAADAFIAIAAIADgHIgLAAg");
	this.shape_58.setTransform(190.425,373.85);

	this.shape_59 = new cjs.Shape();
	this.shape_59.graphics.f("#FFFFFF").s().p("AgLAeQAQgHAGgIQgGgIgDgKQgBADgEAGIgEgFQAKgLABgZIAHABQAAAAAAABQAAAAAAAAQAAAAAAABQgBAAAAABIgCALIAaAAIAAAHIgGAAQgBAPgIAOQAHAHAJAEIgDAGQgJgEgJgIQgGAIgPAHgAAOAKQAGgJABgOIgPAAQACANAGAKgAgZAaQgHAAAAgGIAAgcIAUAAIAAgOIgWAAIAAgGIAdAAIAAAaIgUAAIAAAVQAAAAAAAAQAAAAAAABQAAAAAAAAQABAAAAAAIAMAAQABAAAAAAQABgBAAAAQAAgBABAAQAAgBAAgBIABgGIAIACIgDAIQgBAGgHAAg");
	this.shape_59.setTransform(182.45,373.95);

	this.shape_60 = new cjs.Shape();
	this.shape_60.graphics.f("#FFFFFF").s().p("AgKgDIAFgGQAJAGAHAGIgGAHQgGgIgJgFg");
	this.shape_60.setTransform(174.95,376.5);

	this.shape_61 = new cjs.Shape();
	this.shape_61.graphics.f("#FFFFFF").s().p("AgjAgQAJgOAHgWIgOACIgBgHIAQgBIAFgUIAGACQAEACgEABIgEAOIAIAAQADAAADACQADAEAAAMQAAASgFAFQgCADgEAAQgGAAgGgHIAEgFQAFAFADAAIACgBQADgEAAgPQAAgIgBgCQAAAAgBgBQAAAAAAAAQgBAAAAAAQgBAAgBAAIgIABQgGAWgJAQgAAKgNIAGgEQANANAEARIgHADQgFgTgLgKgAAOgXIAEgDIAMAIIgEAFIgMgKgAAUgeIAEgDQAGADAGAFIgDAEIgNgJg");
	this.shape_61.setTransform(169.275,373.575);

	this.shape_62 = new cjs.Shape();
	this.shape_62.graphics.f("#FFFFFF").s().p("AgOAgQAPgJAAgKQgDACgEAAQgFAAgDgDQgEgEAAgFQAAgEAEgDQAEgEAFAAIAGABIAAgHIghACIgBgGIAigCIAAgPIAGAAQABAAAAABQABAAAAAAQAAABAAAAQgBAAAAABIAAAMIAagCIAAAGIgaACIAAAMIABALQAAAQgRALgAgKgBQgCABAAADQAAABAAABQAAAAABABQAAAAAAABQAAAAABABQABABAEAAQADAAACgCQAAAAAAgBQAAAAABgBQAAAAAAgBQAAgBAAAAQAAgDgBgBQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAAAAAQgEAAgCACg");
	this.shape_62.setTransform(161.175,373.875);

	this.shape_63 = new cjs.Shape();
	this.shape_63.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgKQAAgOALgJIgeAFIgCgHQAfgDAegEIABAHQgLAAgGACQgHACgGAGQgFAGAAAJQAAAHAFAFQAFAGASABIgCAGQgTAAgGgIgAAMgFIADgEIAMAIIgEADIgLgHgAASgMIADgEIAMAHIgDAFIgMgIg");
	this.shape_63.setTransform(153.925,374.1);

	this.shape_64 = new cjs.Shape();
	this.shape_64.graphics.f("#FFFFFF").s().p("AgEAiIgCgHQAUABAGgGQADgCAAgFQAAgEgEgDQgCgCgHAAQgIAAgFADIgNAJIgFgFIADgEIAGgVIgPABIgBgGIARgBIACgPIAGACQADABgCACIgCAKIASgDIACAGIgWADIgEARQAKgFAJAAQALAAAFAFQAEAEAAAHQAAAHgEAEQgGAHgUAAIgDAAg");
	this.shape_64.setTransform(146.425,373.8267);

	this.shape_65 = new cjs.Shape();
	this.shape_65.graphics.f("#FFFFFF").s().p("AgjAgQAJgOAHgWIgOACIgBgHIAQgBIAFgUIAGACQAEACgEABIgEAOIAIAAQADAAADACQADAEAAAMQAAASgFAFQgCADgEAAQgGAAgGgHIAEgFQAFAFADAAIACgBQADgEAAgPQAAgIgBgCQAAAAgBgBQAAAAAAAAQgBAAAAAAQgBAAgBAAIgIABQgGAWgJAQgAAKgNIAGgEQANANAEARIgHADQgFgTgLgKgAAOgXIAEgDIAMAIIgEAFIgMgKgAAUgeIAEgDQAGADAGAFIgDAEIgNgJg");
	this.shape_65.setTransform(139.475,373.575);

	this.shape_66 = new cjs.Shape();
	this.shape_66.graphics.f("#FFFFFF").s().p("AgHAdQAUgKAAgTIgBghIAGAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIABAfQAAAWgVAMgAgRAJQgCgCAAgPIABgXIAHAAQAAAAABAAQAAABAAAAQAAAAAAAAQgBABAAAAQgCAHAAAOQAAAMABAAIADgBIAHgIIAEAFQgEAGgFADQgDACgDAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_66.setTransform(132.3271,373.975);

	this.shape_67 = new cjs.Shape();
	this.shape_67.graphics.f("#FFFFFF").s().p("AgKAfQgDgCAAgGQAAgEADgCQAEgFAHAAIAJABIAAgSIAFAAQABAAAAABQABAAAAAAQAAAAAAABQgBAAgBAAIAAASIARAGIgEAHIgNgHQgBAIgCACQgEAEgHAAQgHAAgEgEgAgFAUQAAAAgBABQAAAAAAABQAAAAAAABQAAAAAAAAIAAAEQACACAFAAQADAAACgCQAEgDAAgFIgJgBQgEAAgCACgAggASQAKgSAFgNIgNABIgBgGIAQgBIADgPIAGACQABAAAAABQABAAAAAAQAAABgBAAQAAAAgBAAIgCALIAJgDIACAHQgIACgGAAQgEAPgKATgAAJgQIADgGIAUAIIgDAHIgUgJg");
	this.shape_67.setTransform(125.75,373.8);

	this.shape_68 = new cjs.Shape();
	this.shape_68.graphics.f("#FFFFFF").s().p("AgeADQAAgNADgTIAGABQABAAABAAQAAABAAAAQAAAAAAABQgBAAAAABQgEASAAAKIACAbIgHABIgBgcgAAOAZQgOAAgJgKIAEgFQAHAIAMAAIARAAIAAAHgAgHgTQAWgDAMABIAAAHQgNgBgVADg");
	this.shape_68.setTransform(395.425,363.85);

	this.shape_69 = new cjs.Shape();
	this.shape_69.graphics.f("#FFFFFF").s().p("AghAeQAPgKAAgUIAHABQAAABAAAAQAAAAAAAAQAAABAAAAQAAAAgBAAIgBAMQAEAFAIAEIAAgdIgVAAIAAgGIAuAAIAAAGIgUAAIAAALIAWAAIAAAGIgWAAIAAAOIAJABIAVAAIgBAGIgUAAQgRABgLgNQgFAJgIAGgAgfgJIAAgRIAdAAIAAgJIAFAAQABAAABAAQAAABAAAAQAAAAAAABQgBAAAAABIAAAGIAcAAIAAAQIgGAAIAAgKIgzAAIAAALg");
	this.shape_69.setTransform(387.475,363.85);

	this.shape_70 = new cjs.Shape();
	this.shape_70.graphics.f("#FFFFFF").s().p("AAGAYQgLAJgYADIgCgIQAUAAALgIIgOgFIgDADIgFgDIAKgPIgWAAIAAgFIAYAAIAGgNIAFADQABAAAAAAQAAABAAAAQAAAAAAAAQAAAAgBABIgDAIIAkAAIAAAFIgPAAQgCAKgHAIQAKAFAKAHIgFAGQgLgIgIgEgAgLAKIAPAGQAHgIABgIIgRAAIgGAKgAAagKIAAgKIgzAAIAAAKIgGAAIAAgQIAdAAIAAgJIAEAAQABAAAAAAQABABAAAAQAAAAAAAAQgBABAAAAIAAAHIAeAAIAAAQg");
	this.shape_70.setTransform(379.5,363.75);

	this.shape_71 = new cjs.Shape();
	this.shape_71.graphics.f("#FFFFFF").s().p("AgDAgIAAgnQgKANgRAHIgEgIQAYgIAKgVIgfAAIAAgHIBAAAIAAAHIgbAAIgDAGIAAAygAAIgFIAEgGQAMAGALALIgGAGQgKgMgLgFg");
	this.shape_71.setTransform(371.45,364.05);

	this.shape_72 = new cjs.Shape();
	this.shape_72.graphics.f("#FFFFFF").s().p("AgjAgQAJgOAHgWIgOACIgBgHIAQgBIAFgUIAGACQAEACgEABIgEAOIAIAAQADAAADACQADAEAAAMQAAASgFAFQgCADgEAAQgGAAgGgHIAEgFQAFAFADAAIACgBQADgEAAgPQAAgIgBgCQAAgBgBAAQAAAAAAAAQgBAAAAAAQgBAAgBAAIgIABQgGAWgJAQgAAKgNIAGgEQANANAEARIgHADQgFgTgLgKgAAOgXIAEgDIAMAIIgEAFIgMgKgAAUgeIAEgDQAGADAGAFIgDAEIgNgJg");
	this.shape_72.setTransform(363.675,363.525);

	this.shape_73 = new cjs.Shape();
	this.shape_73.graphics.f("#FFFFFF").s().p("AgbAbIgDgIQAogBAOgfIAHAFQgRAhgmACIgCACIgBgCgAgdgVIAGgHQAHAEAKAKIgHAGQgIgIgIgFg");
	this.shape_73.setTransform(356.05,364.0317);

	this.shape_74 = new cjs.Shape();
	this.shape_74.graphics.f("#FFFFFF").s().p("AgTAdQATgIAHgMIgOgJIAEgFIAPAHQAEgIABgIIgWAAQgGALgIAHIgGgDQAQgQAFgSIAGACQABABAAAAQAAAAAAABQAAAAgBAAQAAABgBAAIgCAHIAUAAIADgBIAEAEQAAAAAAABQAAAAAAAAQAAABAAAAQgBAAAAABQgDAMgFAJIAIAFIgFAHIgHgFQgJANgQAJg");
	this.shape_74.setTransform(349.4393,363.8);

	this.shape_75 = new cjs.Shape();
	this.shape_75.graphics.f("#FFFFFF").s().p("AgFAkIAAgqIgcAAIAAgHIAcAAIAAgSIAGAAQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAIAAAQIAdAAIAAAHIgdAAIAAAqgAgiAXQAHgLAGgMIAHADQAAAAAAABQAAAAAAAAQAAABgBAAQAAAAgBAAQgEALgIAKgAAKAEIAGgEQALALAGAKIgHAEQgGgLgKgKgAAMgbIAEgDIAKAJIgEAFIgKgLgAAVgfIAEgEQAFAEAFAGIgEAEIgKgKg");
	this.shape_75.setTransform(342.625,363.6);

	this.shape_76 = new cjs.Shape();
	this.shape_76.graphics.f("#FFFFFF").s().p("AgLAcIAAgGIAQAAIAAgxIAHAAIAAA3g");
	this.shape_76.setTransform(336.6,364.65);

	this.shape_77 = new cjs.Shape();
	this.shape_77.graphics.f("#FFFFFF").s().p("AgKAdQgEgEAAgGQAAgDADgDQADgDAEAAQAFAAADADQAFAFABAJQAFAAAEgEQAEgEAAgGQAAgHgFgEQgEgDgIAAQgKAAgFADQgGAEgIAKIgFgFQAWgWALgPIgUADIgCgIQAPAAALgBIADgBIADADQAEADgFABIgSAVIAKgBQAMAAAFAFQAGAFAAAJQAAAJgFAFQgHAHgMAAQgKAAgFgFgAgHAQQAAABAAAAQgBAAAAABQAAAAAAABQAAAAAAABQAAADACACQADADAEAAIADAAQgBgIgDgDQAAAAAAgBQAAAAgBAAQAAgBgBAAQgBAAAAAAIgEABg");
	this.shape_77.setTransform(331.275,363.825);

	this.shape_78 = new cjs.Shape();
	this.shape_78.graphics.f("#FFFFFF").s().p("AgLAhQgLAAgEgDQgEgFAAgFQAAgHAFgFIANgIQgCgEAAgGIgCgVIAHAAQABABAAAAQABAAAAAAQAAABAAAAQgBABAAAAIAAAPIACAKIAXgHIADAIQgdAEgKALQgDACAAAFQAAACACACQACACAHAAIAdAAIAAAHgAAJgWIADgFIAMAIIgDAFIgMgIgAAQgdIADgDIAMAHIgDAEIgMgIg");
	this.shape_78.setTransform(324.575,363.6);

	this.shape_79 = new cjs.Shape();
	this.shape_79.graphics.f("#FFFFFF").s().p("AgGAeQgGgFABgJIAAgJIgQAAIAAgGIARAAIACgLIgPAAIAAgGIAQAAIACgSIAFABQABAAAAAAQABABAAAAQAAAAAAABQAAAAgBAAIgCAPIAMAAIAAAGIgNAAIgBALIAOAAIAAAGIgPAAIAAAHQgBAHADAEQADADAGAAQAIAAADgDQADgCAAgHQAAgFgCgGIAGgBIACAMQABAJgFAFQgFAFgLAAQgJAAgEgFg");
	this.shape_79.setTransform(317.6,363.725);

	this.shape_80 = new cjs.Shape();
	this.shape_80.graphics.f("#FFFFFF").s().p("AgLAcIAAg3IAXAAIAAAGIgQAAIAAAxg");
	this.shape_80.setTransform(312.575,362.95);

	this.shape_81 = new cjs.Shape();
	this.shape_81.graphics.f("#FFFFFF").s().p("AgeADQAAgNADgTIAGABQABAAABAAQAAABAAAAQAAAAAAABQgBAAAAABQgEASAAAKIACAbIgHABIgBgcgAAOAZQgOAAgJgKIAEgFQAHAIAMAAIARAAIAAAHgAgHgTQAWgDAMABIAAAHQgNgBgVADg");
	this.shape_81.setTransform(306.775,363.85);

	this.shape_82 = new cjs.Shape();
	this.shape_82.graphics.f("#FFFFFF").s().p("AgUAkIAAgaIgJAEQgBAAAAABQAAAAAAAAQAAAAgBAAQAAAAAAAAIgDgHIAOgFIAAgQIgGAAQgCAIgBAEIgGgCQAEgKABgPIAFABQABAAAAAAQABAAAAAAQAAABgBAAQAAAAgBAAIAAAGIAFAAIAAgPIAFAAQABAAAAAAQABAAAAABQAAAAgBAAQAAAAgBABIAAANIAIAAIAAAHIgIAAIAAAOIAHgCIABAFIgIAEIAAAcgAAOAjIgBgGIAFAAQAAAAAAAAQAAAAABAAQAAAAAAgBQAAAAAAAAIAAgSIgXAAIAAgGIAXAAIAAgHIgaAAIAAgGIARAAIAAgJIgNAAIAAgGIANAAIAAgLIAGAAQABAAAAAAQAAAAAAABQAAAAAAAAQAAAAAAABIAAAJIAPAAIAAAGIgPAAIAAAJIATAAIAAAGIgLAAIAAAHIAKAAIAAAGIgKAAIAAAVQAAAEgEAAgAgBARIAEgEQAGAEACAEIgEAFQgEgFgEgEg");
	this.shape_82.setTransform(298.85,363.825);

	this.shape_83 = new cjs.Shape();
	this.shape_83.graphics.f("#FFFFFF").s().p("AgHAIQgDgDAAgFQAAgDADgEQADgDAEAAQAFAAADADQADAEAAADQAAAFgDADQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_83.setTransform(291.425,366.3);

	this.shape_84 = new cjs.Shape();
	this.shape_84.graphics.f("#FFFFFF").s().p("AgOAgQAPgJAAgKQgDACgEAAQgFAAgDgDQgEgEAAgFQAAgEAEgDQAEgEAFAAIAGABIAAgHIghACIgBgGIAigCIAAgPIAGAAQABABAAAAQABAAAAAAQAAABAAAAQgBAAAAABIAAAMIAagCIAAAGIgaACIAAAMIABALQAAAQgRALgAgKgBQgCABAAADQAAABAAABQAAAAABABQAAAAAAABQAAAAABABQABABAEAAQADAAACgCQAAAAAAgBQABAAAAgBQAAAAAAgBQAAgBAAAAQAAgDgBgBQAAgBgBAAQAAAAgBAAQAAgBgBAAQAAAAgBAAQgEAAgCACg");
	this.shape_84.setTransform(285.625,363.825);

	this.shape_85 = new cjs.Shape();
	this.shape_85.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_85.setTransform(278.225,363.775);

	this.shape_86 = new cjs.Shape();
	this.shape_86.graphics.f("#FFFFFF").s().p("AgHAdQAUgKAAgTIgBghIAGAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIABAfQAAAWgVAMgAgRAJQgCgCAAgPIABgXIAHAAQAAAAABAAQAAABAAAAQAAAAAAAAQgBABAAAAQgCAHAAAOQAAAMABAAIADgBIAHgIIAEAFQgEAGgFADQgDACgDAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQgBAAAAgBg");
	this.shape_86.setTransform(271.7271,363.925);

	this.shape_87 = new cjs.Shape();
	this.shape_87.graphics.f("#FFFFFF").s().p("AADAdQANgBAEgFQAEgDAAgGQAAgHgEgEQgDgDgIAAQgFAPgFAHIABAEIgFAEIgCgDQgIAGgFAAQgEAAgDgDQgDgDgBgGQABgLAGgHQAFgDAEgDIABgMIgNABIgBgHIAOAAIABgOIAGAAQABAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIgBALQAOgBALgCIABAHIgbACIAAAKQAFgCAGAAIABgFIAGABQABAAAAAAQABAAAAABQAAAAAAAAQAAABgBAAIgBADQAKAAAGAGQAFAFAAAJQABAJgGAFQgFAGgNACgAgTAHQgGAGAAAJQAAAAAAABQAAABABAAQAAABAAAAQABABAAAAIADABQAFAAAFgGQgDgJgBgJIgFAEgAgIAAQABAIADAHQAEgHACgJQgFAAgFABg");
	this.shape_87.setTransform(265,363.825);

	this.shape_88 = new cjs.Shape();
	this.shape_88.graphics.f("#FFFFFF").s().p("AgjAgQAJgOAHgWIgOACIgBgHIAQgBIAFgUIAGACQAEACgEABIgEAOIAIAAQADAAADACQADAEAAAMQAAASgFAFQgCADgEAAQgGAAgGgHIAEgFQAFAFADAAIACgBQADgEAAgPQAAgIgBgCQAAgBgBAAQAAAAAAAAQgBAAAAAAQgBAAgBAAIgIABQgGAWgJAQgAAKgNIAGgEQANANAEARIgHADQgFgTgLgKgAAOgXIAEgDIAMAIIgEAFIgMgKgAAUgeIAEgDQAGADAGAFIgDAEIgNgJg");
	this.shape_88.setTransform(257.375,363.525);

	this.shape_89 = new cjs.Shape();
	this.shape_89.graphics.f("#FFFFFF").s().p("AgGAgQgKAAgEgDQgEgFAAgFQAAgHAFgFIAMgIQgCgEAAgGIgBgVIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAABgBAAIABAPIACAKIAWgHIADAIQgcAEgKALQgEACAAAFQAAACADACQACACAHAAIAdAAIAAAHg");
	this.shape_89.setTransform(250.225,363.7);

	this.shape_90 = new cjs.Shape();
	this.shape_90.graphics.f("#FFFFFF").s().p("AgHAbQgKAAgEgFQgEgDAAgHIACgIIAHABIgCAHQAAADACADQACABAHABIAhAAIAAAHgAgUgSIAAgHIAoAAIAAAHg");
	this.shape_90.setTransform(243.875,363.9);

	this.shape_91 = new cjs.Shape();
	this.shape_91.graphics.f("#FFFFFF").s().p("AgKAcQAMgCAHgIQAGgGAAgHQAAgFgDgDQgDgDgEAAQgIABgQAFIgDgIIAWgEIAHgBQAHgBAEAFQAFAFAAAIQAAAMgIAJQgIAHgMADgAgOgbIACgIQAQAFANABIgCAIIgdgGg");
	this.shape_91.setTransform(237.725,363.85);

	this.shape_92 = new cjs.Shape();
	this.shape_92.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_92.setTransform(231.375,363.775);

	this.shape_93 = new cjs.Shape();
	this.shape_93.graphics.f("#FFFFFF").s().p("AgUAaQgEgEAAgMIAAgpIAHAAQAAABABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAmQAAAIADADQAEAEAHAAQALAAAMgOIAFAGQgOAOgOAAQgLABgGgGg");
	this.shape_93.setTransform(225.025,363.9);

	this.shape_94 = new cjs.Shape();
	this.shape_94.graphics.f("#FFFFFF").s().p("AgDAVQgHgHAAgKQAAgOALgJIgdAFIgDgHQAfgDAegFIABAHQgKABgHABQgHADgFAGQgFAGgBAJQABAHAEAEQAFAHATAAIgDAIQgTgBgGgIg");
	this.shape_94.setTransform(218.1,364.05);

	this.shape_95 = new cjs.Shape();
	this.shape_95.graphics.f("#FFFFFF").s().p("AgIAOQATAAAGgGQADgEABgFQgBgGgEgEQgCgDgHAAQgGAAgGADIgSAGIgDgGIASgGQAJgDAIAAQAIAAAFAFQAFAGAAAIQAAAIgFAFQgJAIgSABg");
	this.shape_95.setTransform(211.15,364.725);

	this.shape_96 = new cjs.Shape();
	this.shape_96.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_96.setTransform(204.425,363.775);

	this.shape_97 = new cjs.Shape();
	this.shape_97.graphics.f("#FFFFFF").s().p("AgjAgIAAgHIAPAAIAAgoIAHAAQABAAAAAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAmIANAAIAAg4IAHAAQAAAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIAAATIAVAAIAAAHIgVAAIAAAbIAdAAIAAAHg");
	this.shape_97.setTransform(196.875,363.675);

	this.shape_98 = new cjs.Shape();
	this.shape_98.graphics.f("#FFFFFF").s().p("AgKgCIAFgHQAJAGAHAHIgGAGQgGgJgJgDg");
	this.shape_98.setTransform(189.45,366.45);

	this.shape_99 = new cjs.Shape();
	this.shape_99.graphics.f("#FFFFFF").s().p("AgGAgQgKAAgEgDQgEgFAAgFQAAgHAFgFIAMgIQgCgEAAgGIgBgVIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAABgBAAIABAPIACAKIAWgHIADAIQgcAEgKALQgEACAAAFQAAACADACQACACAHAAIAdAAIAAAHg");
	this.shape_99.setTransform(184.625,363.7);

	this.shape_100 = new cjs.Shape();
	this.shape_100.graphics.f("#FFFFFF").s().p("AgKAdQgEgEAAgGQAAgDADgDQADgDAEAAQAFAAADADQAFAFABAJQAFAAAEgEQAEgEAAgGQAAgHgFgEQgEgDgIAAQgKAAgFADQgGAEgIAKIgFgFQAWgWALgPIgUADIgCgIQAPAAALgBIADgBIADADQAEADgFABIgSAVIAKgBQAMAAAFAFQAGAFAAAJQAAAJgFAFQgHAHgMAAQgKAAgFgFgAgHAQQAAABAAAAQgBAAAAABQAAAAAAABQAAAAAAABQAAADACACQADADAEAAIADAAQgBgIgDgDQAAAAAAgBQAAAAgBAAQAAgBgBAAQgBAAAAAAIgEABg");
	this.shape_100.setTransform(177.925,363.825);

	this.shape_101 = new cjs.Shape();
	this.shape_101.graphics.f("#FFFFFF").s().p("AgOAgQAPgJAAgKQgDACgEAAQgFAAgDgDQgEgEAAgFQAAgEAEgDQAEgEAFAAIAGABIAAgHIghACIgBgGIAigCIAAgPIAGAAQABABAAAAQABAAAAAAQAAABAAAAQgBAAAAABIAAAMIAagCIAAAGIgaACIAAAMIABALQAAAQgRALgAgKgBQgCABAAADQAAABAAABQAAAAABABQAAAAAAABQAAAAABABQABABAEAAQADAAACgCQAAAAAAgBQAAAAABgBQAAAAAAgBQAAgBAAAAQAAgDgBgBQAAgBgBAAQAAAAgBAAQAAgBgBAAQgBAAAAAAQgEAAgCACg");
	this.shape_101.setTransform(170.625,363.825);

	this.shape_102 = new cjs.Shape();
	this.shape_102.graphics.f("#FFFFFF").s().p("AAJAkIgCgHIAGAAQAAAAAAAAQABAAAAAAQAAAAAAAAQAAgBAAAAIAAguIgQAAIAAgHIAmAAIAAAHIgQAAIAAAwQAAAFgEABgAgbAkIgBgHIAFAAIABAAIAAgUIgIADQAAABAAAAQAAAAgBABQAAAAAAAAQgBgBAAAAIgCgIIAMgDIAAgPIgLAAIAAgGIALAAIAAgPIAGAAQABAAAAAAQABAAAAAAQAAABAAAAQAAAAgBAAIAAAOIAKAAIAAAGIgKAAIAAAOIAKgDIACAFIgMAEIAAAXQAAAFgFABg");
	this.shape_102.setTransform(162.85,363.8);

	this.shape_103 = new cjs.Shape();
	this.shape_103.graphics.f("#FFFFFF").s().p("AgkAdIAMgHIAAgUIgKAAIAAgFIARAAIAAAYQAHAHAKAAIAkAAIgBAGIgkAAQgMAAgIgIIgKAKgAAGAaIAAgHIgVAAIAAgGIAVAAIAAgEIgHAAIgIAAIAAgaIAPAAIAAgFIgUAAIAAgGIAUAAIAAgHIAGAAQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAIAAAFIAVAAIAAAGIgVAAIAAAFIARAAIAAAaIgRAAIAAAEIAXAAIAAAGIgXAAIAAAHgAAMAEIAMAAIAAgFIgMAAgAgEAEIAKAAIAAgFIgKAAgAAMgGIAMAAIAAgGIgMAAgAgEgGIAKAAIAAgGIgKAAgAgggaIAFgFQAGAEAFAHIgFAFQgFgGgGgFg");
	this.shape_103.setTransform(154.85,363.775);

	this.shape_104 = new cjs.Shape();
	this.shape_104.graphics.f("#FFFFFF").s().p("AgJAdQgDgEAAgEQAAgFACgDQAEgDAHAAIAIABIAAgUIgWABIAAgHIAVgBIgBgQIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAABgBAAIABANIARgBIAAAGIgRABIAAAXQAKADAIAGIgDAHQgHgGgIgDQAAAFgDAEQgEADgHAAQgGAAgEgDgAgFASIgBADQAAAAAAABQAAAAAAABQAAAAABABQAAAAAAAAQACADAEAAQAEAAACgDQACgCAAgFIgIgCQgEAAgCADgAggALQAAgZAEgPIAGABQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBABQgDALAAAZQAAALABAHIgHACQgBgJAAgLg");
	this.shape_104.setTransform(147.075,363.8);

	this.shape_105 = new cjs.Shape();
	this.shape_105.graphics.f("#FFFFFF").s().p("AgbAbIgDgIQAogBAOgfIAHAFQgRAhgmACIgCACIgBgCgAgdgVIAGgHQAHAEAKAKIgGAGQgJgIgIgFg");
	this.shape_105.setTransform(139.4,364.0317);

	this.shape_106 = new cjs.Shape();
	this.shape_106.graphics.f("#FFFFFF").s().p("AgTAdQATgIAHgMIgOgJIAEgFIAPAHQAEgIABgIIgWAAQgGALgIAHIgGgDQAQgQAFgSIAGACQABABAAAAQAAAAAAABQAAAAgBAAQAAABgBAAIgCAHIAUAAIADgBIAEAEQAAAAAAABQAAAAAAAAQAAABAAAAQgBAAAAABQgDAMgFAJIAIAFIgFAHIgHgFQgJANgQAJg");
	this.shape_106.setTransform(132.7893,363.8);

	this.shape_107 = new cjs.Shape();
	this.shape_107.graphics.f("#FFFFFF").s().p("AgFAkIAAgqIgcAAIAAgHIAcAAIAAgSIAGAAQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAIAAAQIAdAAIAAAHIgdAAIAAAqgAgiAXQAHgLAGgMIAHADQAAAAAAABQAAAAAAAAQAAABgBAAQAAAAgBAAQgEALgIAKgAAKAEIAGgEQALALAGAKIgHAEQgGgLgKgKgAAMgbIAEgDIAKAJIgEAFIgKgLgAAVgfIAEgEQAFAEAFAGIgEAEIgKgKg");
	this.shape_107.setTransform(125.975,363.6);

	this.shape_108 = new cjs.Shape();
	this.shape_108.graphics.f("#FFFFFF").s().p("AgHAIQgDgDAAgFQAAgDADgEQADgDAEAAQAFAAADADQADAEAAADQAAAFgDADQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_108.setTransform(367.025,356.25);

	this.shape_109 = new cjs.Shape();
	this.shape_109.graphics.f("#FFFFFF").s().p("AAAAWIgCgNQgBgEgDAAQgIAAgFAJQgEAGgDAJIgIgEQANgUASgkIAGAEQABAAAAABQAAAAAAAAQAAABgBAAQAAAAgBAAIgPAaQAFgBAEAAQAEAAABABQACACABAGIACAMQABAEAEAAQAEAAADgCQAGgGADgRIAIADQgFARgFAGQgGAGgJAAQgJAAgBgKg");
	this.shape_109.setTransform(361.3,353.675);

	this.shape_110 = new cjs.Shape();
	this.shape_110.graphics.f("#FFFFFF").s().p("AgGAfQgLAAgBgNIAAgVIgPABIgBgHIAQgBIAAgQIAGAAQABABAAAAQABAAAAABQAAAAgBAAQAAABAAAAIAAANIAWgBIAAgSIAGAAQABAAAAAAQABAAAAAAQAAABgBAAQAAABgBAAIAAAQIASgBIAAAGIgSAAIAAALQAAAJgIAAIgJAAIgBgHIAJAAQABAAAAAAQABAAAAgBQABAAAAgBQAAgBAAAAIAAgKIgWACIAAAWQAAAFAFABIAfAAIgCAHg");
	this.shape_110.setTransform(353.4,353.85);

	this.shape_111 = new cjs.Shape();
	this.shape_111.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_111.setTransform(345.825,353.725);

	this.shape_112 = new cjs.Shape();
	this.shape_112.graphics.f("#FFFFFF").s().p("AgDAiQgNAAgFgFQgDgDAAgGQAAgFADgDQAFgGAQAAIALABIgIgIQgNABgSAAIgBgFQAQAAANgCIgCgIIgYABIgBgGIAXAAIgCgNIAGAAQABAAAAAAQAAAAAAABQAAAAAAAAQAAABgBAAIACAKIAQgEIACAHIgRADIAEAHQAKgBAKgDIADAHIgTADQAEAFAIAGIgFAFQgMgCgGAAQgMAAgEADQgCADAAACQAAADACACQADADALAAIASAAIgBAGg");
	this.shape_112.setTransform(338.925,353.675);

	this.shape_113 = new cjs.Shape();
	this.shape_113.graphics.f("#FFFFFF").s().p("AgBAdIAFgEIgiAHQAAAAAAAAQAAABgBAAQAAAAAAAAQAAAAgBAAIgCgIIATgBIAAgHIgPAAIAAgEIAPAAIAAgFIgIAAIgHAAIAAgVIAPAAIAAgFIgTAAIAAgEIATAAIAAgFIgQABIgBgFQAQAAAQgEIACAGQABAAAAABQAAAAAAAAQgBAAAAAAQAAAAgBAAIgLABIAAAFIAQAAIAAAEIgQAAIAAAFIANAAIAAAVIgNAAIAAAFIAOAAIAAAEIgOAAIAAAGIAOgDIAAAFQAKgJAAgQIAAgLIgHAAIAAgHIAHAAIAAgQIAGAAQABABAAAAQAAAAAAAAQAAAAAAABQAAAAgBABIAAANIAPAAIgBApQgBALgHAAIgJAAIgBgGIAHAAQAEAAABgGIABghIgJAAIAAANQAAAVgTAMgAgKAFIAJAAIAAgGIgJAAgAgYAFIAJAAIAAgGIgJAAgAgKgEIAJAAIAAgGIgJAAgAgYgEIAJAAIAAgGIgJAAg");
	this.shape_113.setTransform(331.5,353.85);

	this.shape_114 = new cjs.Shape();
	this.shape_114.graphics.f("#FFFFFF").s().p("AgJAcQgDgCAAgGQAAgEACgCQAEgEAHAAIAIABIAAgUIgWABIAAgHIAVgBIgBgQIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAAAgBABIABANIARgBIAAAHIgRAAIAAAXQAKADAIAHIgDAFQgHgEgIgFQAAAHgDACQgEAFgHAAQgGAAgEgFgAgFASIgBACQAAABAAABQAAAAAAABQAAAAABABQAAAAAAABQACACAEgBQAEABACgCQACgDAAgFIgIgBQgEAAgCACgAggAKQAAgYAEgPIAGABQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAQgDALAAAZQAAANABAGIgHACQgBgJAAgMg");
	this.shape_114.setTransform(323.775,353.75);

	this.shape_115 = new cjs.Shape();
	this.shape_115.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgLQAAgNALgIIgeAEIgCgHQAfgCAegFIABAGQgLAAgGADQgHACgGAGQgFAGAAAIQAAAIAFAFQAFAGASAAIgCAHQgTgBgGgHgAAMgFIADgDIAMAHIgEADIgLgHgAASgNIADgDIAMAIIgDADIgMgIg");
	this.shape_115.setTransform(316.075,354);

	this.shape_116 = new cjs.Shape();
	this.shape_116.graphics.f("#FFFFFF").s().p("AgbAbIgDgIQAogBAOgfIAGAFQgQAhgmACIgCACIgBgCgAgdgVIAGgHQAGAEALAKIgHAGQgIgIgIgFg");
	this.shape_116.setTransform(308.9,353.9817);

	this.shape_117 = new cjs.Shape();
	this.shape_117.graphics.f("#FFFFFF").s().p("AASAWIAAgDIgqAAIAAgHIAqAAIAAgbIgqAAIAAgGIAxAAIAAArg");
	this.shape_117.setTransform(302.05,354.175);

	this.shape_118 = new cjs.Shape();
	this.shape_118.graphics.f("#FFFFFF").s().p("AgRAYQARgJAJgMQAHgIACgXIAIABQABAAAAAAQABABAAAAQAAAAgBABQAAAAgBABQgCAUgKAMQgHALgTAKgAgbgZIAHgDQAFAGAGAMIgHAEQgGgMgFgHg");
	this.shape_118.setTransform(295.8192,354.2);

	this.shape_119 = new cjs.Shape();
	this.shape_119.graphics.f("#FFFFFF").s().p("AgjAaQAOgQAEgUIAIADQABABAAAAQAAAAAAABQAAAAAAABQgBAAgBAAQgFATgNAQgAAHgJIAHgFQAPATAHAWIgJACQgHgYgNgOgAAUgPQgCgCgBgEQABgEACgCQADgDADAAQAEAAADADQACACAAAEQAAAEgCACQgDADgEAAQgDAAgDgDgAAWgZQAAAAgBABQAAAAAAAAQAAABAAABQgBAAAAABQAAAAABABQAAABAAAAQAAABAAAAQABAAAAABQAAAAABAAQABABAAAAQABAAAAAAQABAAAAAAQABAAABAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQAAAAABgBQAAAAAAgBQAAgBAAAAQAAgBAAAAQAAgBAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQgBAAAAAAQgBgBAAAAQgBAAgBAAQAAAAgBAAQAAAAgBABQAAAAgBAAQgBAAAAABg");
	this.shape_119.setTransform(288.6,353.275);

	this.shape_120 = new cjs.Shape();
	this.shape_120.graphics.f("#FFFFFF").s().p("AgdATQgCgEAAgRIABgaIAHACQABAAAAABQABAAAAAAQAAABgBAAQAAABgBAAIgBAVQAAAMABAFQACAGADgBQADAAADgEIAEgIIAFAFIgFALQgFAEgEAAQgIAAgEgJgAAJgTIAGgEQAOAPADATIgJADQgDgVgLgMg");
	this.shape_120.setTransform(280.9,353.85);

	this.shape_121 = new cjs.Shape();
	this.shape_121.graphics.f("#FFFFFF").s().p("AgKAgQgDgEAAgFQAAgDADgEQAEgDAHAAIAJAAIAAgSIAFAAQABAAAAABQABAAAAAAQAAAAAAABQgBAAAAAAIAAASIAQAHIgEAGIgMgGQgCAGgDAEQgDADgHAAQgIAAgDgDgAgFAUQAAAAgBABQAAAAAAABQAAAAAAABQgBAAAAAAIABAEQACACAFAAQADAAADgCQADgDAAgFIgJgBQgEAAgCACgAggARQAKgRAFgMIgNAAIgBgGIAPgBIAEgPIAGACQABAAAAABQABAAAAAAQAAABgBAAQAAAAgBAAIgCAKIAJgCIACAHQgIACgFAAQgGAPgJATgAAJgPIACgHIAVAIIgDAHIgUgIg");
	this.shape_121.setTransform(273.45,353.7);

	this.shape_122 = new cjs.Shape();
	this.shape_122.graphics.f("#FFFFFF").s().p("AgdATQgCgEAAgRIABgaIAHACQABAAAAABQABAAAAAAQAAABgBAAQAAABgBAAIgBAVQAAAMABAFQACAGADgBQADAAADgEIAEgIIAFAFIgFALQgFAEgEAAQgIAAgEgJgAAJgTIAGgEQAOAPADATIgJADQgDgVgLgMg");
	this.shape_122.setTransform(266.15,353.85);

	this.shape_123 = new cjs.Shape();
	this.shape_123.graphics.f("#FFFFFF").s().p("AgDAVQgHgHAAgLQAAgNAKgIIgcAEIgDgHQAfgCAegFIABAGQgKAAgGADQgHACgHAGQgEAGgBAIQABAIADAFQAGAGATAAIgDAHQgSgBgHgHg");
	this.shape_123.setTransform(258.7,354);

	this.shape_124 = new cjs.Shape();
	this.shape_124.graphics.f("#FFFFFF").s().p("AgIAOQATAAAGgGQADgEABgFQgBgGgEgEQgCgDgGAAQgGAAgHADIgSAGIgDgGIASgGQAIgDAJAAQAHAAAFAFQAGAGAAAIQAAAIgFAFQgJAIgSABg");
	this.shape_124.setTransform(251.75,354.675);

	this.shape_125 = new cjs.Shape();
	this.shape_125.graphics.f("#FFFFFF").s().p("AgjAgQAJgOAHgWIgOACIgBgHIAQgBIAFgUIAGACQAEACgEABIgEAOIAIAAQADAAADACQADAEAAAMQAAASgFAFQgCADgEAAQgGAAgGgHIAEgFQAFAFADAAIACgBQADgEAAgPQAAgIgBgCQAAAAgBgBQAAAAAAAAQgBAAAAAAQgBAAgBAAIgIABQgGAWgJAQgAAKgNIAGgEQANANAEARIgHADQgFgTgLgKgAAOgXIAEgDIAMAIIgEAFIgMgKgAAUgeIAEgDQAGADAGAFIgDAEIgNgJg");
	this.shape_125.setTransform(244.825,353.475);

	this.shape_126 = new cjs.Shape();
	this.shape_126.graphics.f("#FFFFFF").s().p("AgKAgQgDgEAAgFQAAgDADgEQAEgDAHAAIAIAAIAAgSIAGAAQABAAAAABQABAAAAAAQAAAAAAABQgBAAgBAAIAAASIARAHIgEAGIgNgGQgBAGgCAEQgEADgHAAQgIAAgDgDgAgFAUQAAAAgBABQAAAAAAABQAAAAAAABQAAAAAAAAIABAEQACACADAAQAFAAABgCQADgDAAgFIgIgBQgEAAgCACgAgfARQAJgRAEgMIgMAAIgBgGIAQgBIAEgPIAFACQABAAAAABQAAAAAAAAQAAABAAAAQAAAAgBAAIgDAKIAKgCIACAHQgIACgGAAQgEAPgLATgAAJgPIADgHIAVAIIgDAHIgVgIg");
	this.shape_126.setTransform(237.05,353.7);

	this.shape_127 = new cjs.Shape();
	this.shape_127.graphics.f("#FFFFFF").s().p("AgKARQAXAAAIgHQAEgFAAgGQAAgHgFgGQgEgDgJAAQgHAAgLADIgRAIIgDgJIARgEQAOgFAIAAQANABAFAFQAHAGgBAKQAAAKgFAFQgLALgXABg");
	this.shape_127.setTransform(229.5,354);

	this.shape_128 = new cjs.Shape();
	this.shape_128.graphics.f("#FFFFFF").s().p("AgeADQAAgNADgUIAGACQABAAABAAQAAABAAAAQAAAAAAABQgBAAAAABQgEASAAAKIACAbIgHABIgBgcgAAOAZQgOAAgJgKIAEgFQAHAIAMAAIARAAIAAAHgAgHgTQAWgCAMAAIAAAHQgNgBgVACg");
	this.shape_128.setTransform(222.175,353.8);

	this.shape_129 = new cjs.Shape();
	this.shape_129.graphics.f("#FFFFFF").s().p("AgSAfIAAg9IAHAAQAAAAABAAQAAAAAAAAQAAABAAAAQAAABgBAAIAAAUQAOAEAQAHIgDAHQgQgJgLgBIAAAfg");
	this.shape_129.setTransform(215.95,353.825);

	this.shape_130 = new cjs.Shape();
	this.shape_130.graphics.f("#FFFFFF").s().p("AgOATQAOgFAIgIQAJgIABgVIAHADQAAAAABAAQAAABAAAAQAAAAAAABQgBAAAAAAQgDATgJAKQgJAJgNAFgAgZgRIAGgDQAFAGADAJIgGADIgIgPgAgJgVIAGgDQAEAGAEAIIgGADQgEgIgEgGg");
	this.shape_130.setTransform(210.0875,354.725);

	this.shape_131 = new cjs.Shape();
	this.shape_131.graphics.f("#FFFFFF").s().p("AgEAiIAAgcQgKAHgNAFIgFgFQAZgKAQgQIgiACIgBgHIAWgBIAAgOIAFAAQABAAAAABQABAAAAAAQAAAAAAABQAAAAgBABIAAALIANgBIACAAIAEAEQAAABAAAAQAAABAAAAQAAAAgBABQAAAAgBAAIgRAOIAAAhgAAJAFIAEgFQAMAFAIAHIgFAGQgLgJgIgEg");
	this.shape_131.setTransform(203.425,353.725);

	this.shape_132 = new cjs.Shape();
	this.shape_132.graphics.f("#FFFFFF").s().p("AgiADIAAgFIBFAAIAAAFg");
	this.shape_132.setTransform(195.875,353.75);

	this.shape_133 = new cjs.Shape();
	this.shape_133.graphics.f("#FFFFFF").s().p("AgTAdQATgHAHgNIgOgJIAEgFIAPAHQAEgJABgHIgWAAQgGALgIAIIgGgFQAQgPAFgTIAGAEQABAAAAAAQAAAAAAABQAAAAgBAAQAAABgBAAIgCAHIAUAAIADgBIAEAEQAAAAAAABQAAAAAAAAQAAABAAAAQgBAAAAAAQgDANgFAJIAIAFIgFAHIgHgFQgJANgQAJg");
	this.shape_133.setTransform(188.8393,353.75);

	this.shape_134 = new cjs.Shape();
	this.shape_134.graphics.f("#FFFFFF").s().p("AgbAbIgCgIQAngBAOgfIAHAFQgRAhgmACIgCACIgBgCgAgcgVIAFgHQAHAEAJAKIgFAGQgJgIgHgFg");
	this.shape_134.setTransform(182.4,353.9817);

	this.shape_135 = new cjs.Shape();
	this.shape_135.graphics.f("#FFFFFF").s().p("AADAhIAAgkQgKAIgPAHIgFgHQAggMARgZIAGAFQACACgFABQgGAIgJAIIAAApg");
	this.shape_135.setTransform(175.6417,353.8);

	this.shape_136 = new cjs.Shape();
	this.shape_136.graphics.f("#FFFFFF").s().p("AgJAcQgDgCAAgGQAAgEACgCQAEgEAHAAIAIABIAAgUIgWABIAAgHIAVgBIgBgQIAGAAQABABABAAQAAAAAAAAQAAABAAAAQAAAAgBABIABANIARgBIAAAHIgRAAIAAAXQAKADAIAHIgDAFQgHgEgIgFQAAAHgDACQgEAFgHAAQgGAAgEgFgAgFASIgBACQAAABAAABQAAAAAAABQAAAAABABQAAAAAAABQACACAEgBQAEABACgCQACgDAAgFIgIgBQgEAAgCACgAggAKQAAgYAEgPIAGABQABAAAAABQABAAAAAAQAAAAgBABQAAAAgBAAQgDALAAAZQAAANABAGIgHACQgBgJAAgMg");
	this.shape_136.setTransform(168.575,353.75);

	this.shape_137 = new cjs.Shape();
	this.shape_137.graphics.f("#FFFFFF").s().p("AgSAXQARgFAIgIQAMgKADgbIAIACQAAAAABAAQAAABAAAAQAAAAAAABQgBAAAAABQgFAYgKAMQgKAKgRAGgAgegVIAHgDIAJASIgHADIgJgSgAgLgZIAIgEQADAHAFAKIgHADQgEgKgFgGg");
	this.shape_137.setTransform(160.9,354.075);

	this.shape_138 = new cjs.Shape();
	this.shape_138.graphics.f("#FFFFFF").s().p("AgbAbIgDgIQAogBAOgfIAHAFQgRAhgmACIgCACIgBgCgAgdgVIAGgHQAHAEAKAKIgHAGQgIgIgIgFg");
	this.shape_138.setTransform(154,353.9817);

	this.shape_139 = new cjs.Shape();
	this.shape_139.graphics.f("#FFFFFF").s().p("AgNAaQANgKAAgQIAAgEIgfAAIAAgHIA/AAIAAAHIgaAAIAAAEQAAASgNANgAgUgYIAAgGIApAAIAAAGg");
	this.shape_139.setTransform(146.875,354.075);

	this.shape_140 = new cjs.Shape();
	this.shape_140.graphics.f("#FFFFFF").s().p("AgbAbIgCgIQAngBAOgfIAGAFQgQAhgmACIgCACIgBgCgAgcgVIAFgHQAGAEAKAKIgFAGQgJgIgHgFg");
	this.shape_140.setTransform(140,353.9817);

	this.shape_141 = new cjs.Shape();
	this.shape_141.graphics.f("#FFFFFF").s().p("AASAWIAAgDIgrAAIAAgHIArAAIAAgbIgrAAIAAgGIAzAAIAAArg");
	this.shape_141.setTransform(133.15,354.175);

	this.shape_142 = new cjs.Shape();
	this.shape_142.graphics.f("#FFFFFF").s().p("AgCAkIAAgRIgNAAIAAgHIANAAIAAgSQgJATgVAMIgDgHQAVgLAJgVIgbAAIAAgHIAeAAIAAgNIAEAAQABAAAAAAQABAAAAAAQAAABAAAAQgBAAAAABIAAALIAeAAIAAAHIgcAAQAKARAVANIgDAHQgUgLgKgSIAAASIANAAIAAAHIgNAAIAAARg");
	this.shape_142.setTransform(126.15,353.8);

	this.shape_143 = new cjs.Shape();
	this.shape_143.graphics.f("#FFFFFF").s().p("AgHAIQgDgEAAgEQAAgEADgDQADgDAEAAQAFAAADADQADADAAAEQAAAEgDAEQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_143.setTransform(407.975,346.2);

	this.shape_144 = new cjs.Shape();
	this.shape_144.graphics.f("#FFFFFF").s().p("AgOAgQAPgJAAgKQgDACgEAAQgFAAgDgDQgEgEAAgFQAAgEAEgDQAEgEAFAAIAGABIAAgHIghACIgBgGIAigCIAAgPIAGAAQABAAAAABQABAAAAAAQAAABAAAAQgBAAAAABIAAAMIAagCIAAAGIgaACIAAAMIABALQAAAQgRALgAgKgBQgCABAAADQAAABAAABQAAAAABABQAAAAAAABQAAAAABABQABABAEAAQADAAACgCQAAAAAAgBQABAAAAgBQAAAAAAgBQAAgBAAAAQAAgDgBgBQAAgBgBAAQAAAAgBAAQAAgBgBAAQAAAAgBAAQgEAAgCACg");
	this.shape_144.setTransform(402.175,343.725);

	this.shape_145 = new cjs.Shape();
	this.shape_145.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_145.setTransform(394.775,343.675);

	this.shape_146 = new cjs.Shape();
	this.shape_146.graphics.f("#FFFFFF").s().p("AgUAbQgEgEAAgLIAAgpIAHAAQABAAAAAAQAAABAAAAQAAAAAAABQAAAAgBAAIAAAnQAAAIADACQAEAEAHAAQALAAAMgOIAFAGQgOAPgOAAQgLAAgGgGgAgDgVIADgEIALAIIgDAEIgLgIgAACgcIADgEIAMAIIgDAEIgMgIg");
	this.shape_146.setTransform(388.425,343.675);

	this.shape_147 = new cjs.Shape();
	this.shape_147.graphics.f("#FFFFFF").s().p("AgHAjIAAgHIAEAAIABgBIAAgLIgeAAIAAgGIBBAAIAAAGIgcAAIAAANQAAAGgFAAgAggAdQAKgFAGgGIAFAEQAAABAAAAQAAAAAAABQAAAAAAAAQgBAAAAAAQgHAGgJAFgAAMAXIAFgFQAGAFALAEIgEAGQgJgDgJgHgAgWAGIAAgGIAuAAIAAAGgAgCgIQAJgFAGgIIgLAAIAAgFIALAAIAAgIIAFAAQAAAAABAAQAAAAAAAAQAAAAAAABQAAAAgBAAIAAAHIAOAAIAAAFIgOAAQAIAIAJADIgCAGQgIgDgHgHIAAALIgFAAIAAgKQgFAGgIAFgAgigIQALgFAFgIIgNAAIAAgFIANAAIAAgIIAFAAQABAAAAABQABAAAAAAQAAAAgBABQAAAAAAAAIAAAGIAKAAIAAAFIgKAAIAAACIAKAGIgCAGIgIgGIAAAKIgGAAIAAgKQgEAGgJAFg");
	this.shape_147.setTransform(381.075,343.675);

	this.shape_148 = new cjs.Shape();
	this.shape_148.graphics.f("#FFFFFF").s().p("AgDAjQgKAAgEgDQgEgEAAgFQAAgEAFgFQAGgFALgFQAAgEgBgBQgBgBgEAAQgGAAgNAKIgFgFQAOgIAGgLIgSACIgBgHIAVgBIAEgNIAFACQABAAAAABQABAAAAAAQAAABgBAAQAAAAgBABIgCAIIAVgCIABAGIgYACQgDAGgDAEIAHgCQADAAADADQACACAAAEIAVgGIACAGQgMACgKAEIAAAOIgHAAIAAgMQgIAFgDADQgDAEAAACQAAABAAAAQAAABAAAAQABABAAAAQAAABABAAQACADAGAAIAZAAIAAAFg");
	this.shape_148.setTransform(373.625,343.7);

	this.shape_149 = new cjs.Shape();
	this.shape_149.graphics.f("#FFFFFF").s().p("AgUAkIgDgHIAKgBIAAgGQgIAEgMADIgCgGQAUgEAIgHIgaAAIAAgFIAhAAIAAgFIgEAAIgBgEIADAAQAAAAAAAAQAAAAABAAQAAAAAAAAQAAgBAAAAIAAgFIgIAAIAAALIgGAAIAAgLIgIAAIAAALIgEAAIAAgOIAMAAIAAgEIgSAAIAAgEIASAAIAAgFIgIAAIgEAEIgFgEQAHgEAEgGIAEACQAAAAABABQAAAAAAAAQAAAAgBAAQAAABAAAAIgDACIAFAAIAAgHIAGAAQAAAAAAAAQABAAAAAAQAAAAgBAAQAAABAAAAIAAAGIAMAAIAAAEIgMAAIAAAFIARAAIAAAEIgRAAIAAAEIAMAAIAAAKQAAABAAAAQAAAAAAAAQgBABAAAAQAAAAgBAAIADAAQABAAAAAAQAAABAAAAQAAAAAAAAQAAABgBAAIAAAEIAeAAIAAAFIgcAAQADAFADADIAJgIIAGAFQAAAAgBABQAAAAAAAAQAAAAgBAAQAAAAAAAAIgIAFQAFAEAOADIgCAGQgZgFgJgTIgIAHIAAAIIAQgCIAAAFIgbAFIgBABIAAAAgAATADIAAgFIADAAQAAAAABAAQAAAAAAAAQAAAAAAgBQABAAAAAAIAAggIAFAAQABAAAAAAQABAAAAAAQAAABgBAAQAAAAgBABIAAAhQAAADgDAAgAAKgDIAAgcIAHAAQAAAAAAAAQABAAAAAAQAAAAgBABQAAAAAAABIAAAag");
	this.shape_149.setTransform(366.25,343.7917);

	this.shape_150 = new cjs.Shape();
	this.shape_150.graphics.f("#FFFFFF").s().p("AgLAeQAPgDAGgEQgDgCgCgEQgFAEgGAEIgDgGQAMgGAEgIIgHAAIAAgUIgGAHIgEgGQAJgHADgOIAGABQABABAAAAQAAAAAAAAQAAABAAAAQgBAAAAAAIgCAFIAeAAIAAAFIghAAIgCAFIAdAAIAAAWIgQAAIgDAEIANAAIACgBIAEADQAAABAAAAQAAAAAAAAQAAABAAAAQgBAAAAAAQgDAFgGAFQADACAOADIgCAHQgMgDgIgEQgKAGgNACgAAPAUIAGgHIgMAAIAGAHgAAEAAIAVAAIAAgEIgVAAgAAEgIIAVAAIAAgFIgVAAgAgYAkIAAggIgIAIIgEgEQAOgMAFgLIgPAAIAAgGIAIAAIAAgOIAGAAQAAAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAMIAEAAIABgCIAGADQAAAAAAAAQAAABAAAAQAAAAAAAAQgBABAAAAIgKAQIAAAFIAHgJIAFAFQAAAAAAAAQAAAAAAAAQAAAAAAAAQgBAAAAABIgGAFIAIAFIgEAGQgEgEgFgDIAAAbg");
	this.shape_150.setTransform(358.125,343.75);

	this.shape_151 = new cjs.Shape();
	this.shape_151.graphics.f("#FFFFFF").s().p("AgNAIQgEgEAAgDQAAgDADgDQATgTAGgKIAGAFQADADgFAAQgFAGgTATIgBABQAAAAAAABQAAAAAAABQABAAAAAAQAAABAAAAQARAOAKAMIgFAGQgLgNgPgOg");
	this.shape_151.setTransform(351.95,343.65);

	this.shape_152 = new cjs.Shape();
	this.shape_152.graphics.f("#FFFFFF").s().p("AgKAfQgDgCAAgGQAAgEADgCQAEgFAHAAIAIABIAAgSIAGAAQABAAAAABQABAAAAAAQAAAAAAABQgBAAgBAAIAAASIARAGIgEAHIgNgHQgBAIgCACQgEAEgHAAQgIAAgDgEgAgFAUQAAAAgBABQAAAAAAABQAAAAAAABQAAAAAAAAIABAEQACACADAAQAFAAABgCQADgDAAgFIgIgBQgEAAgCACgAgfASQAJgRAEgOIgMABIgBgGIAQgBIADgPIAGACQABAAAAABQAAAAAAAAQAAABAAAAQAAAAgBAAIgDALIAKgDIACAHQgIACgGAAQgEAPgLATgAAJgPIADgHIAUAIIgCAHIgVgIg");
	this.shape_152.setTransform(345.95,343.65);

	this.shape_153 = new cjs.Shape();
	this.shape_153.graphics.f("#FFFFFF").s().p("AAIAgIgBgHIAJAAQAAAAABAAQAAAAAAAAQAAgBAAAAQAAAAAAAAIAAgxIgyAAIAAgGIBDAAIAAAGIgJAAIAAAzQAAAGgGAAgAgYATIAAggIAfAAIAAAdIgHAAIAAgDIgRAAIAAAGgAgRAHIARAAIAAgPIgRAAg");
	this.shape_153.setTransform(338.325,343.95);

	this.shape_154 = new cjs.Shape();
	this.shape_154.graphics.f("#FFFFFF").s().p("AAMAjIAAgdIgQAAIAAgGIAQAAIAAgQIgGAAQgCAIgGAHIgFgFQAJgLACgRIAHABQAAABAAAAQAAAAAAAAQAAABAAAAQgBAAAAAAIgCAJIAXAAIAAAGIgMAAIAAAQIARAAIAAAGIgRAAIAAAdgAggAjIAAgZIAYAAIAAAYIgGAAIAAgBIgMAAIAAACgAgaAcIAMAAIAAgNIgMAAgAgfAFIAAgFIAVAAIAAAFgAgfgFIAAgGIAVAAIAAAGgAgigQIAAgGIAdAAIAAAGgAgfgbIAAgGIAVAAIAAAGg");
	this.shape_154.setTransform(330.4,343.75);

	this.shape_155 = new cjs.Shape();
	this.shape_155.graphics.f("#FFFFFF").s().p("AACAXQALgDAHgHQAFgFAAgIQAAgKgGgGQgHgHgNAAIAEADQAEACgEACQgDAegIAHQgEAFgEAAQgGAAgCgDQgIgIAAgLQAAgMAKgKQAKgLAPAAQAOAAAHAIQAJAJAAALQAAAMgIAJQgGAFgKAFgAgQgOQgJAIABALQgBAHAFAEIADACIAEgDQAHgGADgfQgHACgGAGg");
	this.shape_155.setTransform(322.3,343.9);

	this.shape_156 = new cjs.Shape();
	this.shape_156.graphics.f("#FFFFFF").s().p("AAAAAQgFAWgYALIgEgHQAdgMAAgeIAAgQIAGAAQABAAAAAAQABABAAAAQAAAAAAABQgBAAAAABIAAAMQACAdAdANIgDAIQgWgKgJgXg");
	this.shape_156.setTransform(314.375,343.75);

	this.shape_157 = new cjs.Shape();
	this.shape_157.graphics.f("#FFFFFF").s().p("AgcAjIgGgFQAFgIAHgPIAGADIgKAXIgBACIgBAAgAAZAbIgmAEQAAABAAAAQAAABAAAAQAAAAgBAAQAAAAAAgBIgCgIIAJAAQAGgLADgLIgRAAIAAgFIAUAAIAAgNIgOAAIAAgGIAOAAIAAgMIAHAAQABAAAAAAQABAAAAABQAAAAgBAAQAAABgBAAIAAAKIARAAIAAAGIgRAAIAAANIAXAAIAAAFIgYAAIgLAVIAVgCIgHgJIAFgEQALAMAGAKIgHAFIgEgIgAghgIIAEgFQAIAFAEAEIgFAFIgLgJgAgegYIAFgFIALAIIgFAGIgLgJg");
	this.shape_157.setTransform(306.3,343.7643);

	this.shape_158 = new cjs.Shape();
	this.shape_158.graphics.f("#FFFFFF").s().p("AgPAVQgIgIABgNQgBgMAIgIQAHgGAIAAQAJAAAHAGQAHAIABAMQgBANgHAIQgHAGgJAAQgIAAgHgGgAgKgQQgFAGAAAKQAAALAFAGQAFAEAFAAQAGAAAFgEQAFgGAAgLQAAgKgFgGQgFgEgGAAQgFAAgFAEg");
	this.shape_158.setTransform(299.5,343.825);

	this.shape_159 = new cjs.Shape();
	this.shape_159.graphics.f("#FFFFFF").s().p("AgTAbIAAg1IAYAAQAHAAAEAFQAEAEAAAIQAAAIgEADQgEAEgHAAIgRAAIAAAVgAgMAAIAPAAQAFAAACgCQADgCAAgFQAAgFgDgDQgCgDgFAAIgPAAg");
	this.shape_159.setTransform(294.275,343.825);

	this.shape_160 = new cjs.Shape();
	this.shape_160.graphics.f("#FFFFFF").s().p("AANAbIgYgpIAAApIgIAAIAAg1IAIAAIAYAqIAAgqIAHAAIAAA1g");
	this.shape_160.setTransform(289.15,343.825);

	this.shape_161 = new cjs.Shape();
	this.shape_161.graphics.f("#FFFFFF").s().p("AAXAiIAAgEIg0AAIAAgGIA0AAIAAgLIgvAAIAAgFIAvAAIAAgJIg0AAIAAgHIAaAAIAAgZIAGAAQABABAAAAQABAAAAAAQAAABAAAAQgBABAAAAIAAAWIAaAAIAAAqgAAMgNQAEgIADgJIAHAEQABAAAAAAQAAAAAAABQAAAAAAAAQgBAAgBAAQgCAHgGAJgAgZgYIAFgEQAFAEAFAJIgHAEQgEgIgEgFg");
	this.shape_161.setTransform(282.6,343.75);

	this.shape_162 = new cjs.Shape();
	this.shape_162.graphics.f("#FFFFFF").s().p("AgHAIQgDgEAAgEQAAgEADgDQADgDAEAAQAFAAADADQADADAAAEQAAAEgDAEQgDADgFAAQgEAAgDgDgAgEgEQgCACAAACQAAADACACQACACACAAQADAAACgCQACgCAAgDQAAgCgCgCQgCgCgDAAQgCAAgCACg");
	this.shape_162.setTransform(275.175,346.2);

	this.shape_163 = new cjs.Shape();
	this.shape_163.graphics.f("#FFFFFF").s().p("AAAAWIgCgNQAAgEgEAAQgIAAgGAJQgDAGgEAJIgGgEQAMgUASgkIAGAEQAAAAABABQAAAAAAAAQAAABgBAAQAAAAgBAAIgPAaQAGgBAEAAQADAAACABQACACABAGIABAMQABAEAEAAQAEAAADgCQAGgGADgRIAHADQgDARgHAGQgFAGgIAAQgKAAgBgKg");
	this.shape_163.setTransform(269.45,343.625);

	this.shape_164 = new cjs.Shape();
	this.shape_164.graphics.f("#FFFFFF").s().p("AgFAfQgMgBAAgLIAAgWIgQABIgBgHIARgBIAAgPIAFAAQABAAAAAAQABAAAAABQAAAAgBAAQAAABgBAAIAAANIAXgCIAAgSIAGAAQABABAAAAQABAAAAAAQAAABgBAAQAAABAAAAIAAAPIAQgBIABAHIgRABIAAAKQAAAIgJAAIgKAAIgBgGIAKAAQABAAAAAAQABAAAAgBQABAAAAgBQAAgBAAAAIAAgJIgXABIAAAWQAAAFAHAAIAdAAIgBAIg");
	this.shape_164.setTransform(261.55,343.8);

	this.shape_165 = new cjs.Shape();
	this.shape_165.graphics.f("#FFFFFF").s().p("AgVAeQgDgDAAgFQAAgEAEgDQAEgEAIAAIAIAAIAAgKIgYABIAAgFIAYgBIAAgLIgeABIAAgGIAegBIAAgMIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAJIAagBIAAAHIgaABIAAALIAUgBIAAAGIgUAAIAAALQANADAMAGIgDAHQgMgHgKgDQAAAIgEAFQgDADgIAAQgHAAgEgEgAgQATQgBAAAAABQAAAAAAABQgBAAAAABQAAABAAAAIACADQACADAFAAQAEAAACgDQADgDAAgGIgHgBQgHAAgCADg");
	this.shape_165.setTransform(253.975,343.675);

	this.shape_166 = new cjs.Shape();
	this.shape_166.graphics.f("#FFFFFF").s().p("AgHAdQAUgKAAgTIgBghIAGAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIABAfQAAAWgVAMgAgRAJQgCgCAAgPIABgXIAHAAQAAAAABAAQAAAAAAABQAAAAAAAAQgBABAAAAQgCAHAAAOQAAAMABAAIADgBIAHgIIAEAFQgEAGgFADQgDACgDAAQgBAAAAAAQgBAAAAAAQgBAAAAgBQgBAAAAgBg");
	this.shape_166.setTransform(247.4771,343.825);

	this.shape_167 = new cjs.Shape();
	this.shape_167.graphics.f("#FFFFFF").s().p("AAEAdQAMgBAFgFQADgDAAgGQAAgHgDgEQgFgDgHAAQgFAPgFAHIABAEIgFAEIgBgDQgJAGgGAAQgDAAgEgDQgDgDAAgGQAAgLAIgHQAEgDAFgDIAAgMIgNABIgBgHIAPAAIAAgOIAHAAQAAAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIgBALQAOgBAKgCIACAHIgaACIgBAKQAEgCAIAAIAAgFIAGABQABAAAAAAQABAAAAABQAAAAAAAAQgBABAAAAIAAADQAJAAAFAGQAHAFgBAJQAAAJgFAFQgGAGgNACgAgTAHQgGAGAAAJQAAAAAAABQAAABAAAAQABABAAAAQAAABABAAIACABQAFAAAGgGQgDgJAAgJIgGAEgAgHAAQAAAIADAHQAEgHACgJQgEAAgFABg");
	this.shape_167.setTransform(240.75,343.725);

	this.shape_168 = new cjs.Shape();
	this.shape_168.graphics.f("#FFFFFF").s().p("AgJAdQgDgEAAgEQAAgFACgCQAEgEAHAAIAIABIAAgVIgWACIAAgGIAVgCIgBgPIAGAAQABAAABAAQAAAAAAAAQAAABAAAAQAAABgBAAIABANIARgBIAAAGIgRABIAAAXQAKADAIAHIgDAGQgHgGgIgDQAAAFgDAEQgEADgHAAQgGAAgEgDgAgFARIgBAEQAAAAAAABQAAAAAAABQAAAAABABQAAAAAAAAQACACAEAAQAEAAACgCQACgCAAgFIgIgCQgEAAgCACgAggALQAAgYAEgQIAGABQABAAAAABQABAAAAAAQAAAAgBABQAAAAgBAAQgDAMAAAZQAAALABAIIgHABQgBgJAAgLg");
	this.shape_168.setTransform(233.175,343.7);

	this.shape_169 = new cjs.Shape();
	this.shape_169.graphics.f("#FFFFFF").s().p("AgEAVQgHgHAAgKQAAgOALgIIgeAEIgCgHQAfgDAegEIABAHQgLAAgGACQgHACgGAGQgFAGAAAJQAAAHAFAFQAFAGASABIgCAGQgTAAgGgIgAAMgFIADgEIAMAIIgEADIgLgHgAASgMIADgEIAMAHIgDAFIgMgIg");
	this.shape_169.setTransform(225.475,343.95);

	this.shape_170 = new cjs.Shape();
	this.shape_170.graphics.f("#FFFFFF").s().p("AgiAEIAAgGIBFAAIAAAGg");
	this.shape_170.setTransform(217.925,343.7);

	this.shape_171 = new cjs.Shape();
	this.shape_171.graphics.f("#FFFFFF").s().p("AgIAbQAUgJAAgTIAAgfIAHAAQAAAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIAAAdQAAAWgVALgAgTAGIAAgjIAHAAQAAAAABABQAAAAAAAAQAAAAAAABQAAAAgBABIAAAgg");
	this.shape_171.setTransform(211.0318,343.975);

	this.shape_172 = new cjs.Shape();
	this.shape_172.graphics.f("#FFFFFF").s().p("AgVAVQAmgJACgfIguAAIAAgHIAvAAIAEgBIAEADQgCApgpALg");
	this.shape_172.setTransform(204.825,343.975);

	this.shape_173 = new cjs.Shape();
	this.shape_173.graphics.f("#FFFFFF").s().p("AgBAkIAAgcQgDADgFAEIgEgFQAMgIAEgLIgKAAIAAgGIAMAAIABgGIgFAAIgFAFIgEgEQAIgGACgIIAGACQAAAAAAABQAAAAAAAAQAAAAAAAAQgBABAAAAIgCADIAaAAIAAAGIgTAAIgCAGIAaAAIAAAGIgbAAIgEAIIAIAAIADgIIAFACQABAAAAAAQAAABAAAAQAAAAgBAAQAAAAAAAAIgCAFIAOAAIAAAEIgPAAIAAAFIANAAIAAAFIgNAAIAAAFIANAAIAAAFIgNAAIAAAGIASAAIAAAFIghAAIAAACgAADAdIAKAAIAAgGIgKAAgAADASIAKAAIAAgFIgKAAgAADAIIAKAAIAAgFIgKAAgAgXAkIAAghQgCAIgHAIIgDgGQAKgNACgNIgKAAIAAgFIAKAAIAAgRIAGAAQABAAAAABQAAAAAAAAQAAAAAAABQAAAAgBAAIAAAPIAIAAIAAAFIgIAAIAAAGIAJAHIgDAGIgGgGIAAAkg");
	this.shape_173.setTransform(197.575,343.675);

	this.shape_174 = new cjs.Shape();
	this.shape_174.graphics.f("#FFFFFF").s().p("AAGAjIAAgyIgDAAQgEAKgFAFIgHgDQANgNADgSIAGACQAAAAABAAQAAAAAAABQAAAAgBAAQAAAAAAAAIgEAKIAeAAIAAAGIgWAAIAAALIATAAIAAAFIgTAAIAAALIAUAAIAAAGIgUAAIAAARgAgVAjIAAgoQgDAFgFAFIgFgFQAOgPAEgTIAHADQAAAAABAAQAAAAAAABQAAAAAAAAQgBAAAAAAIgGAQIABAAQABABAAAAQAAAAAAAAQAAABgBAAQAAAAAAAAIAAAvg");
	this.shape_174.setTransform(189.55,343.725);

	this.shape_175 = new cjs.Shape();
	this.shape_175.graphics.f("#FFFFFF").s().p("AgQAkIAAgWIgQAGIgCgGQATgFAOgIIgfAAIAAgFIAdAAIAAgFIgTAAIAAgGIATAAIAAgFIAEAAQAAAAABAAQAAAAAAAAQAAABAAAAQAAAAAAABIAAADIAOAAIAAAEIAIgHIAEADQABABAAAAQAAAAAAAAQAAABAAAAQgBAAgBAAIgLAJIATAAIAAAFIgbAAIgJAGIAaAAIAAAcIgGAAIAAgCIgcAAIAAADgAgJAcIAcAAIAAgGIgcAAgAgJARIAcAAIAAgFIgcAAgAACgEIAFAAIAHgFIgMAAgAgOgTIAAgFIgSAAIAAgFIASAAIAAgGIAFAAQABAAAAAAQAAAAABABQAAAAgBAAQAAAAAAABIAAAEIAQAAIAAgGIAFAAQABAAAAAAQABAAAAABQAAAAgBAAQAAAAAAABIAAAEIAUAAIAAAFIgUAAIAAAFIgGAAIAAgFIgQAAIAAAFg");
	this.shape_175.setTransform(181.625,343.725);

	this.shape_176 = new cjs.Shape();
	this.shape_176.graphics.f("#FFFFFF").s().p("AgJgDIAEgGQAJAGAGAGIgFAHQgHgIgHgFg");
	this.shape_176.setTransform(174.2,346.35);

	this.shape_177 = new cjs.Shape();
	this.shape_177.graphics.f("#FFFFFF").s().p("AgJAdQgDgEAAgEQAAgFACgCQAEgEAHAAIAIABIAAgVIgWACIAAgGIAVgCIgBgPIAGAAQABAAABAAQAAAAAAAAQAAABAAAAQAAABgBAAIABANIARgBIAAAGIgRABIAAAXQAKADAIAHIgDAGQgHgGgIgDQAAAFgDAEQgEADgHAAQgGAAgEgDgAgFARIgBAEQAAAAAAABQAAAAAAABQAAAAABABQAAAAAAAAQACACAEAAQAEAAACgCQACgCAAgFIgIgCQgEAAgCACgAggALQAAgYAEgQIAGABQABAAAAABQABAAAAAAQAAAAgBABQAAAAgBAAQgDAMAAAZQAAALABAIIgHABQgBgJAAgLg");
	this.shape_177.setTransform(168.575,343.7);

	this.shape_178 = new cjs.Shape();
	this.shape_178.graphics.f("#FFFFFF").s().p("AgSAXQARgFAIgIQAMgKADgbIAIACQAAAAABAAQAAABAAAAQAAAAAAABQgBAAAAABQgFAYgKAMQgKAKgRAGgAgegVIAHgDIAJASIgHADIgJgSgAgLgZIAIgEQADAHAFAKIgHADQgEgKgFgGg");
	this.shape_178.setTransform(160.9,344.025);

	this.shape_179 = new cjs.Shape();
	this.shape_179.graphics.f("#FFFFFF").s().p("AgbAbIgDgIQAogBAOgfIAHAFQgRAhgmACIgCACIgBgCgAgdgVIAGgHQAHAEAKAKIgHAGQgIgIgIgFg");
	this.shape_179.setTransform(154,343.9317);

	this.shape_180 = new cjs.Shape();
	this.shape_180.graphics.f("#FFFFFF").s().p("AgNAaQANgKAAgQIAAgEIgfAAIAAgHIA/AAIAAAHIgaAAIAAAEQAAASgNANgAgUgYIAAgGIApAAIAAAGg");
	this.shape_180.setTransform(146.875,344.025);

	this.shape_181 = new cjs.Shape();
	this.shape_181.graphics.f("#FFFFFF").s().p("AgbAbIgCgIQAngBAOgfIAGAFQgQAhgmACIgCACIgBgCgAgcgVIAFgHQAGAEAKAKIgFAGQgJgIgHgFg");
	this.shape_181.setTransform(140,343.9317);

	this.shape_182 = new cjs.Shape();
	this.shape_182.graphics.f("#FFFFFF").s().p("AASAWIAAgDIgrAAIAAgHIArAAIAAgbIgrAAIAAgGIAzAAIAAArg");
	this.shape_182.setTransform(133.15,344.125);

	this.shape_183 = new cjs.Shape();
	this.shape_183.graphics.f("#FFFFFF").s().p("AgCAkIAAgRIgNAAIAAgHIANAAIAAgSQgJATgVAMIgDgHQAVgLAJgWIgbAAIAAgFIAeAAIAAgPIAEAAQABABAAAAQABAAAAAAQAAAAAAABQgBAAAAAAIAAANIAeAAIAAAFIgcAAQAKATAVAMIgDAHQgUgMgKgRIAAASIANAAIAAAHIgNAAIAAARg");
	this.shape_183.setTransform(126.15,343.75);

	this.shape_184 = new cjs.Shape();
	this.shape_184.graphics.f("#FF0000").s().p("AgKAjQgFAAAAgGIAAgMIAGAAQAAAAABAAQAAABAAAAQAAAAAAAAQgBABAAAAIAAAHQAAABAAABQAAAAAAAAQABABAAAAQABAAAAAAIATAAQABAAAAAAQAAAAAAAAQABgBAAAAQAAAAAAgBIAAgEIAGABIAAAFQAAAGgGAAgAgiAeQAEgFADgIIAHAEQAAAAAAABQAAAAAAAAQAAAAAAAAQgBABAAAAQgDAFgEAGgAAUAUIAGgEQAGAGAEAGIgGAFQgEgHgGgGgAgEATIAFgDIAGAHIgGADQgBgDgEgEgAgXAPIAAgXIAtAAIAAAXgAgRAKIAiAAIAAgEIgiAAgAgRABIAiAAIAAgDIgiAAgAgjgLIAAgGIAVAAIgDgHIgKAAIAAgEIAYAAIAAgGIAFAAQABAAAAAAQABAAAAAAQAAABgBAAQAAAAAAAAIAAAFIAZAAIAAAEIgLAAIgEAHIAXAAIAAAGgAgIgRIAPAAIADgHIgUAAg");
	this.shape_184.setTransform(134.075,333.6);

	this.shape_185 = new cjs.Shape();
	this.shape_185.graphics.f("#FF0000").s().p("AgdAiIgGgEQAIgLAFgLIAGAEIgMAVIAAACIgBgBgAgQAhIAAgGIAXAAIAAgSIgQAAIAAgGIAQAAIAAgPIgVAAIAAgGIAZAAIgMgKIADgGIAOAKIgEAGIAWAAIAAAGIgVAAIAAAPIAQAAIAAAGIgQAAIAAASIAXAAIAAAGgAgggHIADgFIAMAIIgDAFIgMgIgAgegZIAEgFQAGAEAFAFIgEAGIgLgKg");
	this.shape_185.setTransform(126.175,333.575);

	this.shape_186 = new cjs.Shape();
	this.shape_186.graphics.f("#FFFF00").s().p("AgeBJIAAgPIAsAAIAAiCIARAAIAACRg");
	this.shape_186.setTransform(324.325,24.875);

	this.shape_187 = new cjs.Shape();
	this.shape_187.graphics.f("#FFFF00").s().p("AAQBcIAAiFIgIAAQgMAcgPANIgPgKQAhgjAHguIARAFQAFACgGACQgBAIgHARIBOAAIAAAQIg7AAIAAAeIA0AAIAAAPIg0AAIAAAbIA3AAIAAAPIg3AAIAAAugAg4BcIAAhpQgKANgMANIgNgNQAkgpALgxIATAGQAEADgFABQgGATgLAWIAGACQADADgGABIAAB9g");
	this.shape_187.setTransform(308.85,22.675);

	this.shape_188 = new cjs.Shape();
	this.shape_188.graphics.f("#FFFF00").s().p("AhYBFIAAgSIBPAAIAAhlIhBAAIAAgSICUAAIAAASIhBAAIAABlIBQAAIAAASg");
	this.shape_188.setTransform(288.025,22.875);

	this.shape_189 = new cjs.Shape();
	this.shape_189.graphics.f("#FFFF00").s().p("AgbBNQgLgLAAgPQAAgKAHgHQAJgIAKAAQAOAAAKAKQALALAEAZQAOgCAJgJQAJgKAAgQQAAgSgKgLQgLgKgXAAQgaAAgPAKQgOAKgWAZIgOgMQA7g6AegnIg1AFIgGgTQAoAAAegEIAIgDIAJAJQAJAIgOADIgwA3QAQgEAMAAQAfAAAPAOQAPAOAAAXQAAAYgNANQgUAUgfAAQgbAAgNgNgAgTArQgEAEAAAFQAAAHAGAHQAJAIAMAAIAHAAQgCgVgIgIQgFgFgFAAQgHAAgDADg");
	this.shape_189.setTransform(268.275,22.675);

	this.shape_190 = new cjs.Shape();
	this.shape_190.graphics.f("#FFFF00").s().p("AhbBKQA9gOAAgxIAAgNIg8AAIAAgPIBPAAIAAhLIARAAQAJACgIAEIAABFIBRAAIAAAPIg7AAIAABBQAAAGAFAAIAdAAQAHAAAAgFIADgWIATAFIgEAWQgCAQgOAAIgtAAQgOAAgBgOIAAhJIgaAAIAAATQAAA5hGATgAAZgkQAOgTAIgZIATALQADADgGABQgIAUgNARgAhHhAIASgLQAMAOAJAWIgSAKQgKgUgLgPg");
	this.shape_190.setTransform(248.95,22.825);

	this.shape_191 = new cjs.Shape();
	this.shape_191.graphics.f("#FFFF00").s().p("AgjAVQgNgLAAgIQAAgIAJgIQA1gyAPgaIAPAMQAHAIgLgCQgNATgzAxQgDADAAACQAAAFADACQAtAkAcAgIgPAPQgdgigogkg");
	this.shape_191.setTransform(232.325,22.5);

	this.shape_192 = new cjs.Shape();
	this.shape_192.graphics.f("#FFFF00").s().p("Ag1BFQgLgLAAgfIAAhsIARAAQAIACgGAEIAABmQAAAVAHAHQAJAKASgBQAfABAhglIAMAQQgjAmgoAAQgdABgOgOg");
	this.shape_192.setTransform(218.675,22.9);

	this.shape_193 = new cjs.Shape();
	this.shape_193.graphics.f("#FFFF00").s().p("AhXBOQA5gGAQgdIhHAAIAAgQIBLAAIACgQIhSAAIAAgPIBTAAIAAgPIg9AAIAAgQIA9AAIAAgPIhJAAIAAgPIAvAAQgDgGgIgMIAQgIQAJALAGAPIAZAAIAPgdIARAGQACADgFABIgMATIA0AAIAAAPIhJAAIAAAPIA8AAIAAAQIg8AAIAAAPIBTAAIAAAPIhTAAIgCAQIBPAAIAAAQIhFAAQAaAYAxAJIgGASQgygIgiglQgRAlhAAJg");
	this.shape_193.setTransform(199.55,22.525);

	this.shape_194 = new cjs.Shape();
	this.shape_194.graphics.f("#FFFF00").s().p("AgeBKIAAiSIA9AAIAAAPIgtAAIAACDg");
	this.shape_194.setTransform(184.175,20.45);

	this.shape_195 = new cjs.Shape();
	this.shape_195.graphics.f("#FFFFFF").s().p("AACAlIAAg4IgNAAIAAgFIAFAAQAFAAADgEQAEgEAAgEIAGAAIAABJg");
	this.shape_195.setTransform(360.55,313.575);

	this.shape_196 = new cjs.Shape();
	this.shape_196.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_196.setTransform(357.15,316.85);

	this.shape_197 = new cjs.Shape();
	this.shape_197.graphics.f("#FFFFFF").s().p("AgPAfQgGgFAAgJIAAgDIAKAAIAAADQAAAFAEAEQADAEAEAAQAEgBAEgDQADgEABgHQgBgGgDgDQgDgEgEABIgDAAIAAgHIACAAQAEAAADgDQAEgEAAgHQAAgFgEgEQgDgCgEAAQgDAAgDADQgEADAAAJIgJAAQAAgKAGgHQAGgGAHAAQAJAAAGAGQAFAFAAAIQAAAKgEAEQgDADgDAAQAEABADADQAFAEAAAJQAAAJgGAGQgGAGgKABQgJgBgGgGg");
	this.shape_197.setTransform(353.25,313.65);

	this.shape_198 = new cjs.Shape();
	this.shape_198.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_198.setTransform(349.4,316.85);

	this.shape_199 = new cjs.Shape();
	this.shape_199.graphics.f("#FFFFFF").s().p("AgPAZIAAgwIAIAAIAAANIAGgGQAFgIAMAAIAAAKIgFAAQgHAAgEAGQgFAEgCAEIAAAZg");
	this.shape_199.setTransform(346.65,314.85);

	this.shape_200 = new cjs.Shape();
	this.shape_200.graphics.f("#FFFFFF").s().p("AgPASQgGgGAAgMQgBgLAIgHQAGgGAIAAQAKAAAGAGQAGAHAAALIgiAAQAAAJAEAFQAFADAEAAQAHAAACgCQADgDAAgEIAKAAQgCAHgEAFQgGAFgKAAQgJAAgHgHgAgIgNQgCADgBAFIAXAAQAAgFgEgDQgDgDgFgBQgEAAgEAEg");
	this.shape_200.setTransform(341.7,314.9);

	this.shape_201 = new cjs.Shape();
	this.shape_201.graphics.f("#FFFFFF").s().p("AgDAlIgdhJIAKAAIAWA6IAXg6IAKAAIgdBJg");
	this.shape_201.setTransform(335.475,313.65);

	this.shape_202 = new cjs.Shape();
	this.shape_202.graphics.f("#FFFFFF").s().p("AACAlIAAg4IgNAAIAAgFIAFAAQAFAAADgEQAEgEAAgEIAGAAIAABJg");
	this.shape_202.setTransform(306.9,313.575);

	this.shape_203 = new cjs.Shape();
	this.shape_203.graphics.f("#FFFFFF").s().p("AgVAlIAAgHQABgFAHgHIAQgSQAIgIAAgJQAAgFgEgEQgDgCgEAAQgCAAgCACQgGAFAAALIgJAAQAAgNAHgIQAFgFAHAAQAKAAAFAFQAGAGAAAIQAAAKgHAHIgMAPIgGAHIgGAHIAgAAIAAAIg");
	this.shape_203.setTransform(301.85,313.6);

	this.shape_204 = new cjs.Shape();
	this.shape_204.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_204.setTransform(298,316.85);

	this.shape_205 = new cjs.Shape();
	this.shape_205.graphics.f("#FFFFFF").s().p("AgVAlIAAgHQABgFAHgHIAQgSQAIgIgBgJQAAgFgDgEQgDgCgEAAQgCAAgCACQgGAFAAALIgJAAQAAgNAHgIQAFgFAHAAQAJAAAGAFQAGAGAAAIQAAAKgHAHIgNAPIgFAHIgGAHIAgAAIAAAIg");
	this.shape_205.setTransform(294.1,313.6);

	this.shape_206 = new cjs.Shape();
	this.shape_206.graphics.f("#FFFFFF").s().p("AgOAfQgJgIABgTIAAgHQgBgTAJgJQAGgFAIAAQAJAAAGAFQAJAJAAATIAAAHQAAATgJAIQgGAHgJgBQgIABgGgHgAgHgZQgFAGAAAPIAAAJQAAAPAFAGQAEAEADgBQAFABADgEQAFgFABgQIAAgJQgBgPgFgGQgDgEgFABQgDgBgEAEg");
	this.shape_206.setTransform(288.6,313.6);

	this.shape_207 = new cjs.Shape();
	this.shape_207.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_207.setTransform(284.75,316.85);

	this.shape_208 = new cjs.Shape();
	this.shape_208.graphics.f("#FFFFFF").s().p("AABAlIAAg4IgLAAIAAgFIADAAQAHAAACgEQAEgEAAgEIAFAAIAABJg");
	this.shape_208.setTransform(280.4,313.575);

	this.shape_209 = new cjs.Shape();
	this.shape_209.graphics.f("#FFFFFF").s().p("AgVAlIAAgHQABgFAGgHIARgSQAHgIAAgJQAAgFgDgEQgDgCgEAAQgCAAgDACQgEAFAAALIgKAAQAAgNAGgIQAHgFAGAAQAKAAAFAFQAGAGgBAIQAAAKgGAHIgNAPIgFAHIgFAHIAfAAIAAAIg");
	this.shape_209.setTransform(275.35,313.6);

	this.shape_210 = new cjs.Shape();
	this.shape_210.graphics.f("#FFFFFF").s().p("AgOAfQgJgIAAgTIAAgHQAAgTAJgJQAGgFAIAAQAJAAAGAFQAJAJgBATIAAAHQABATgJAIQgGAHgJgBQgIABgGgHgAgGgZQgGAGgBAPIAAAJQABAPAGAGQADAEADgBQAEABAEgEQAFgFAAgQIAAgJQAAgPgFgGQgEgEgEABQgEgBgCAEg");
	this.shape_210.setTransform(269.85,313.6);

	this.shape_211 = new cjs.Shape();
	this.shape_211.graphics.f("#FFFFFF").s().p("AgVAlIAAgHQABgFAGgHIARgSQAHgIABgJQgBgFgDgEQgCgCgEAAQgDAAgDACQgEAFAAALIgKAAQAAgNAGgIQAHgFAGAAQAJAAAGAFQAFAGAAAIQAAAKgGAHIgMAPIgGAHIgFAHIAfAAIAAAIg");
	this.shape_211.setTransform(264.35,313.6);

	this.shape_212 = new cjs.Shape();
	this.shape_212.graphics.f("#FFFFFF").s().p("AgMAqQAhgDATgWIAGAGQABABAAAAQAAABAAAAQAAAAgBAAQgBAAgBAAQgWAWgfACgAglAxIAAg0IgIAJIgFgGQAQgSADgeIAKADQAAAAAAAAQAAABAAAAQAAAAAAABQgBAAgBAAQgCAKgEANIABAAQAAABAAAAQABAAgBABQAAAAAAAAQAAABgBAAIAABCgAgHAcQAVgFAOgOIAHAGQABACgDAAQgOAMgXAHgAgXAhIAAhBIAIAAQABAAAAAAQABABAAAAQAAAAAAABQgBAAgBAAIAAALQAPgOAFgQIAHAEQABAAAAAAQAAABAAAAQAAAAgBAAQAAAAgBABIgDAIIAkAAIAAAIIgJAAQgGAKgHAGQAKAGATAEIgDAHQgVgEgKgIQgKAIgQAFIgFgHQARgFAHgGQgHgHgDgGQgDAFgGAGIgGgFIAAAzgAAQgPQAGgFAEgHIgUAAQACAGAIAGgAgKAOQAQgFAMgJIAGAFQAAABAAAAQAAABAAAAQAAAAgBAAQAAAAgBAAQgOALgQADg");
	this.shape_212.setTransform(256.1,313.4);

	this.shape_213 = new cjs.Shape();
	this.shape_213.graphics.f("#FFFFFF").s().p("AgPAoQAWgIAHgKQgHgMgEgPQgCAFgGAJIgFgIQANgQACghIAJABQABABAAAAQAAAAAAABQAAAAgBAAQAAABgBAAIgDARIAlAAIAAAIIgJAAQgBAWgLATQAKAKAMAFIgEAJQgNgGgLgLQgJALgVAJgAAUAOQAIgMACgVIgVAAQABATAKAOgAgkAkQgIAAAAgJIAAgmIAcAAIAAgTIgfAAIAAgIIAoAAIAAAjIgcAAIAAAcQAAABAAAAQAAABAAAAQAAAAABABQAAAAAAAAIARAAQAEAAAAgGIACgIIAKACIgDALQgCAJgJAAg");
	this.shape_213.setTransform(245.175,313.575);

	this.shape_214 = new cjs.Shape();
	this.shape_214.graphics.f("#FFFFFF").s().p("AgKApQARgJAAgXIAAgxIAJADIAXgIIAGAJQABAAAAABQAAAAgBAAQAAAAgBAAQAAAAgBAAIgbAEIAAATIAiAAIAAAIIgOAAIAAA1IgIAAIAAg1IgMAAIAAAPQAAAagVAMgAgbAxIAAgaQgGAMgJAGIgGgHQAMgJAIgNIgSAAIAAgIIATAAIAAgJIgVAAIAAgIIAdAAIAGgPIgSAAIAEAMIgIACIgFgLIAJgDIgOAAIAAgIIASAAIAAgNIAIAAQABABABAAQAAAAAAAAQAAABAAAAQAAAAgBABIAAAKIASAAIAAAIIgEAAIgGAPIAMAAIAAAIIgUAAIAAAJIASAAIAAAIIgSAAIAAAEQAGACALAHIgGAJQgFgHgGgDIAAAZg");
	this.shape_214.setTransform(234.15,313.5);

	this.shape_215 = new cjs.Shape();
	this.shape_215.graphics.f("#FFFFFF").s().p("AgDAoQAKgEAJgGQgIgJgEgLIgGAAIAAgIIAkAAIABgCIAHAGQAAAAAAAAQAAABAAAAQAAAAgBAAQAAABgBAAQgFAMgHAJQAGAFAQAEIgDAJQgMgCgNgKQgLAKgKADgAAWAYQAEgEAFgKIgTAAQAFALAFADgAgNAwIAAgLIgeAFQAAAAgBABQAAAAAAAAQgBABAAgBQAAAAAAAAIgDgKIAMgBIAAgkIgNAAIAAgHIBhAAIAAAHIg1AAIAAA0gAgcAgIAPgBIAAgIIgPAAgAgcAQIAPAAIAAgHIgPAAgAgcACIAPAAIAAgGIgPAAgAghgQIAAgfIBBAAIAAAfgAgYgXIAvAAIAAgFIgvAAgAgYgjIAvAAIAAgFIgvAAg");
	this.shape_215.setTransform(223.125,313.625);

	this.shape_216 = new cjs.Shape();
	this.shape_216.graphics.f("#FFFFFF").s().p("AgPAgQgHgGAAgJQABgIAFgFQAEgEADAAIAAgBIgFgDQgFgFAAgHQAAgKAGgFQAFgGAIAAQAJAAAFAGQAGAFAAAKQAAAIgFAEIgFADIAAABQAEAAADAEQAFAFABAIQAAAJgHAGQgFAGgLAAQgKAAgFgGgAgIAGQgDADgBAHQAAAGAFAEQADAEAEAAQAFAAADgEQAFgEAAgGQAAgHgFgDQgDgDgFAAQgEAAgEADgAgGgaQgEAEAAAGQAAAGAEAEQADACADAAQAFAAACgCQAEgDAAgHQAAgGgEgEQgDgDgEAAQgDAAgDADg");
	this.shape_216.setTransform(200.25,313.65);

	this.shape_217 = new cjs.Shape();
	this.shape_217.graphics.f("#FFFFFF").s().p("AACAlIAAg4IgNAAIAAgFIAFAAQAGAAACgEQAEgEAAgEIAGAAIAABJg");
	this.shape_217.setTransform(194.3,313.575);

	this.shape_218 = new cjs.Shape();
	this.shape_218.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_218.setTransform(190.9,316.85);

	this.shape_219 = new cjs.Shape();
	this.shape_219.graphics.f("#FFFFFF").s().p("AgOAhQgFgGgBgJIAKAAQAAAGADAEQADACADAAQADAAADgEQAGgHABgSIgFAFQgEAFgGAAQgGAAgEgFQgIgGABgMQgBgMAJgIQAEgFAIAAQAHAAAGAGQAIAJABAWQAAAWgKAJQgGAGgHABQgJAAgEgFgAgGgbQgEAFAAAKQAAAKADACQAEADACAAQAEAAADgDQAFgDgBgIQABgKgFgFQgDgDgDAAQgEAAgCACg");
	this.shape_219.setTransform(187,313.65);

	this.shape_220 = new cjs.Shape();
	this.shape_220.graphics.f("#FFFFFF").s().p("AgEAFIAAgIIAJAAIAAAIg");
	this.shape_220.setTransform(183.15,316.85);

	this.shape_221 = new cjs.Shape();
	this.shape_221.graphics.f("#FFFFFF").s().p("AgOAgQgFgGgCgLIAKAAQABAIADAEQADACADAAQAFAAADgDQAFgFgBgLQAAgKgDgDQgDgDgEAAQgDAAgFAEIgDADIgIAAIAAgCIACghIAAgCIAkAAIAAAIIgcAAIAAABIgBAQIgBADQAGgFAFAAQAKAAAFAFQAGAGAAALQAAAPgIAHQgGAGgIAAQgJAAgFgFg");
	this.shape_221.setTransform(179.25,313.675);

	this.shape_222 = new cjs.Shape();
	this.shape_222.graphics.f("#FFFFFF").s().p("AABAlIAAg4IgLAAIAAgFIADAAQAHAAACgEQAEgEAAgEIAFAAIAABJg");
	this.shape_222.setTransform(173.3,313.575);

	this.shape_223 = new cjs.Shape();
	this.shape_223.graphics.f("#FFFFFF").s().p("AgOAfQgJgIAAgTIAAgHQAAgTAJgJQAGgFAIAAQAJAAAGAFQAJAJAAATIAAAHQAAATgJAIQgGAHgJgBQgIABgGgHgAgHgZQgFAGgBAPIAAAJQABAPAFAGQAEAEADgBQAFABADgEQAFgFAAgQIAAgJQAAgPgFgGQgDgEgFABQgEgBgDAEg");
	this.shape_223.setTransform(168.25,313.6);

	this.shape_224 = new cjs.Shape();
	this.shape_224.graphics.f("#FFFFFF").s().p("AgVAlIAAgHQABgFAGgHIARgSQAHgIABgJQgBgFgDgEQgDgCgDAAQgDAAgDACQgEAFAAALIgKAAQAAgNAGgIQAHgFAGAAQAKAAAFAFQAFAGAAAIQAAAKgGAHIgNAPIgFAHIgFAHIAfAAIAAAIg");
	this.shape_224.setTransform(162.75,313.6);

	this.shape_225 = new cjs.Shape();
	this.shape_225.graphics.f("#FFFFFF").s().p("AAJAwIAAhFIgFAAQgGAOgHAHIgJgFQASgSADgYIAJACQAAABABAAQAAAAAAAAQAAABAAAAQgBAAAAAAIgFAOIApAAIAAAIIgfAAIAAAQIAbAAIAAAHIgbAAIAAAOIAdAAIAAAIIgdAAIAAAYgAgdAwIAAg3QgFAHgGAHIgHgHQATgVAGgZIAJADQABAAAAAAQAAABAAAAQAAAAAAAAQgBABAAAAQgDAKgGALIADABQAAABAAAAQAAAAAAAAQAAABgBAAQAAAAgBAAIAABBg");
	this.shape_225.setTransform(147.075,313.475);

	this.shape_226 = new cjs.Shape();
	this.shape_226.graphics.f("#FFFFFF").s().p("AgcAxIgEgJIAOgCIAAgIQgLAFgQAFIgDgIQAagGANgKIgkAAIAAgHIAtAAIAAgGIgGAAIgBgGIADAAQABAAAAAAQAAAAABAAQAAAAAAgBQAAAAAAgBIAAgGIgLAAIAAAPIgIAAIAAgPIgKAAIAAAPIgIAAIAAgUIASAAIAAgFIgZAAIAAgFIAZAAIAAgIIgLAAIgGAGIgFgFQAHgGAGgIIAGADQABAAAAABQAAAAAAAAQAAABgBAAQAAAAgBAAIgDADIAHAAIAAgKIAHAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAIIARAAIAAAFIgRAAIAAAIIAYAAIAAAFIgYAAIAAAFIARAAIAAAPQAAABAAAAQAAAAAAABQgBAAAAAAQgBABgBAAIAEAAQABAAABAAQAAAAAAABQAAAAAAAAQAAABgBAAIAAAFIApAAIAAAHIgnAAQAEAHAFAEIAMgKIAHAGQAAABAAAAQAAABAAAAQgBAAAAAAQAAAAgBAAIgLAGQAHAGASADIgCAJQghgHgNgaQgFAGgGAEIAAALIAWgDIAAAGIglAIIgBACIgBgBgAAbAEIgBgHIAEAAQABAAAAAAQAAAAABgBQAAAAAAAAQAAAAAAgBIAAgsIAIAAQABAAABABQAAAAAAAAQAAABAAAAQAAAAgBABIAAAtQAAAFgGAAgAAOgFIAAgnIAIAAQABAAABABQAAAAAAAAQAAABAAAAQAAAAgBABIAAAkg");
	this.shape_226.setTransform(136.2,313.565);

	this.shape_227 = new cjs.Shape();
	this.shape_227.graphics.f("#FFFFFF").s().p("Ag0A9IgJgKQAOgQAMgWIAKAHQgLAVgNARQAAABAAABQAAABAAAAQAAABAAAAQgBAAAAAAIgCgBgAgPA+IAAg5IBAAAIAAA3IgLAAIAAgFIgqAAIAAAHgAgEAtIAqAAIAAgdIgqAAgAAtgKIhAAGQAAABgBAAQgBABAAAAQgBABAAgBQAAAAAAAAIgFgOIARgBQALgXAHgVIALAEQAEACgFABQgHASgLATIAlgCQgGgJgHgHIAIgHQARAQANAUIgLAGIgGgKgAg6gOIAHgKQALAFAJAIIgIALQgIgIgLgGgAgzgsIAHgKQAJADAMAKIgHALQgKgKgLgEg");
	this.shape_227.setTransform(434.475,298.9141);

	this.shape_228 = new cjs.Shape();
	this.shape_228.graphics.f("#FFFFFF").s().p("AgDA/IAAhBIA1AAIAAA4QABAIgHAAIgKAAIgCgJIAHAAQABAAAAAAQAAAAABAAQAAgBAAAAQAAAAAAgBIAAgMIgkAAIAAAYgAAFAfIAkAAIAAgJIgkAAgAAFAOIAkAAIAAgJIgkAAgAg7AyIgDgNIAZgGQAGgfACgVIALACQAAAAABABQAAAAAAAAQAAABgBABQAAAAgBABQAAANgIAfIAPgFIABAJIgtAQQAAABAAAAQAAAAAAABQgBAAAAAAQAAAAAAAAIgCgBgAg5gQIAKgCQAHAVgBATIgKAEQAAgWgGgUgAgNgIIAAgJIAfAAIAAgIIgYAAIAAgJIAYAAIAAgIIgcAAIAAgJIAcAAIAAgLIAKAAQAFAAgEADIAAAIIAeAAIAAAJIgeAAIAAAIIAbAAIAAAJIgbAAIAAAIIAiAAIAAAJgAg8gaIAAgLIASAAIAAgXIAKAAQAEAAgDADIAAAUIASAAIAAALg");
	this.shape_228.setTransform(420.5,299);

	this.shape_229 = new cjs.Shape();
	this.shape_229.graphics.f("#FFFFFF").s().p("AgKA7IAAg2IBAAAIAAA0IgLAAIAAgEIgrAAIAAAGgAAAAsIArAAIAAgfIgrAAgAgwA3IgJgHQAJgMALgdIAKAHQgGAUgMATQABABAAABQAAAAAAABQAAAAgBABQAAAAAAAAIgDgCgAgYgHQAggLgBgdIgXAAIAAgKIBLAAIgEAoQgBANgLAAIgSAAIAAgLIAPAAQADAAAAgFIADgbIgbAAQAAAkgmAPgAg5gNIAEgLQALADAMAIIgHALQgKgHgKgEgAg0gvIAGgLQAKAEAKAIIgFALQgLgJgKgDg");
	this.shape_229.setTransform(397.05,299.275);

	this.shape_230 = new cjs.Shape();
	this.shape_230.graphics.f("#FFFFFF").s().p("Ag9AwQAygSADgxIgxAAIAAgMIAyAAIAAgdIALAAQAGABgFAEIAAAYIA0AAIAAAMIgzAAQALAtAtATIgIANQgmgSgQgoQgIAsgwARg");
	this.shape_230.setTransform(383.225,299.025);

	this.shape_231 = new cjs.Shape();
	this.shape_231.graphics.f("#FFFFFF").s().p("Ag+AsQAbgaAAgmIAAgZIAMAAQAFACgEADIAAAUQAAAtgdAagAgCAoIABgDIAAhXIAKAAQAGABgFADIAABMQAYgJAVgcIAHAKQgUAcggANIgEACg");
	this.shape_231.setTransform(350.7,299.5);

	this.shape_232 = new cjs.Shape();
	this.shape_232.graphics.f("#FFFFFF").s().p("AgfAxQA0gVALg1IgqAAQgNAVgOAMIgLgHQAdgaAIgiIAMAFQAAAAABAAQAAABAAAAQAAABgBAAQgBABAAAAQgCAHgEAHIAnAAIAFgDIAKAKQADAEgFABQgKA7g5Aag");
	this.shape_232.setTransform(337.8931,299.1);

	this.shape_233 = new cjs.Shape();
	this.shape_233.graphics.f("#FFFFFF").s().p("Ag8AGIAAgLIB5AAIAAALg");
	this.shape_233.setTransform(325.6,298.95);

	this.shape_234 = new cjs.Shape();
	this.shape_234.graphics.f("#FFFFFF").s().p("AgVAwQAmgOAAgiIAAgLIgjAAIABAbIgMAAIgBgbIgfAAIAAgLIAfAAIAAgdIALAAQAFAAgEAFIAAAYIAjAAIAAgiIAMAAQAFAAgFAGIAAAcIAhAAIAAALIggAAIAAAKQAAAogqASg");
	this.shape_234.setTransform(311.825,299.15);

	this.shape_235 = new cjs.Shape();
	this.shape_235.graphics.f("#FFFFFF").s().p("AgzAiQgEgJAAgdQAAgXACgWIAMADQAGACgGADQgCAVAAAQQAAAWADAIQADAKAFAAQAGAAAFgJIAFgNIALAIQgFAMgFAHQgJAJgHAAQgNAAgHgQgAAOgjIAMgGQAZAZAFAkIgPAEQgGgmgVgVg");
	this.shape_235.setTransform(298.35,299.15);

	this.shape_236 = new cjs.Shape();
	this.shape_236.graphics.f("#FFFFFF").s().p("AgQA6IgEgMIANAAQAaAAAIgHQAFgGAAgHQABgHgGgFQgFgFgLAAQgXAAgUAXIgLgBIAGg5IAMACQAFACgFACIgEAjQATgQAXAAQAQAAAIAIQAHAHAAAMQAAAMgJAJQgLALgeAAgAgggvIAGgKQAPAEAZAJIgFALQgTgIgWgGg");
	this.shape_236.setTransform(286.05,298.925);

	this.shape_237 = new cjs.Shape();
	this.shape_237.graphics.f("#FFFFFF").s().p("AAEAxQARgQAGgYQgUgHgSgCQgPAfgFAFQgHAHgIAAQgHAAgEgFQgFgEAAgKQAAgMALgLQAMgLAUAAIAMgfIgfAHIgEgLQASgCAQgEIAHgDIAIAHQAFADgGACQgGANgIAUQARACATAHQABgOAAgTIAKACQAGACgFADIgBAcIAYALIgFALIgVgLQgGAZgPARgAgrAHQgJAJAAAIQAAADACACQACACADAAQAFAAAEgGIANgZQgMAAgIAHg");
	this.shape_237.setTransform(273.375,299.275);

	this.shape_238 = new cjs.Shape();
	this.shape_238.graphics.f("#FFFFFF").s().p("AgNA0QgIgIABgQIABgRIgcAAIAAgKIAdAAIADgUIgaAAIAAgKIAbAAIADggIALACQAGACgFADIgDAZIAUAAIAAAKIgWAAIgCAUIAZAAIAAAKIgbAAIgBAOQgBAMAGAHQAFAFALABQAOgBAFgFQAFgFAAgLQAAgIgDgMIALgBQAEAPAAAFQAAARgIAJQgJAJgTAAQgPAAgKgKg");
	this.shape_238.setTransform(260.725,298.85);

	this.shape_239 = new cjs.Shape();
	this.shape_239.graphics.f("#FFFFFF").s().p("AgUA7QgTAAgHgHQgHgIAAgJQAAgMAJgJQAHgGAPgIQgDgIgBgKIgCgkIALAAQAGABgFADIACAbQAAALADAHQAPgGAZgIIAGAPQgzAIgSARQgGAGAAAHQAAAFAEAEQAEAEAMAAIA0AAIAAAMgAAPgoIAGgHIAVAOIgGAHIgVgOgAAbgzIAGgHIAVAOIgFAHIgWgOg");
	this.shape_239.setTransform(249.275,298.625);

	this.shape_240 = new cjs.Shape();
	this.shape_240.graphics.f("#FFFFFF").s().p("AgRA5IgCgMIAMAAQABAAAAAAQABgBAAAAQAAAAAAAAQAAgBAAAAIAAglIg4AAIAAgLIA4AAIAAgZIAKACQAMgIAIgIIhHAAIAAgLIBPAAIACgBIALAKIgEACQgTARgQAJIAAANIA3AAIAAALIg3AAIAAAqQAAAJgHAAg");
	this.shape_240.setTransform(235.75,299.225);

	this.shape_241 = new cjs.Shape();
	this.shape_241.graphics.f("#FFFFFF").s().p("Ag5AyQAcgOAAggIgcAAIAAgKIAcAAIAAgXIgHAAQgFAKgJAIIgIgIQARgOAGgaIALACQAEACgFACIgHAOIAiAAIAAAKIgUAAIAAAXIAbAAIAAAKIgbAAIgBAOQAMAIAOARIgHALIgWgbQgFATgXAOgAANA5IAAhjIAtAAIAABhIgKAAIAAgJIgYAAIAAALgAAYAkIAYAAIAAhEIgYAAg");
	this.shape_241.setTransform(221.5,298.9);

	this.shape_242 = new cjs.Shape();
	this.shape_242.graphics.f("#FFFFFF").s().p("Ag8A9IAAgNIA3AAIAAgXIgpAAIAAgMIBcAAIAAAMIgpAAIAAAXIA4AAIAAANgAgzgBQAegJAAgSIAAgHIgYAAIAAATIgNAAIAAgdIA0AAIAAgPIALAAQAFABgEACIAAAMIA0AAIAAAaIgMAAIAAgQIgcAAIAAAYQAAADAFAAIAMAAQAGAAABgIIALAFQgFANgKgBIgUAAQgLABAAgKIAAgbIgQAAIAAAHQgBAYgjAMg");
	this.shape_242.setTransform(207.75,298.85);

	this.shape_243 = new cjs.Shape();
	this.shape_243.graphics.f("#FFFFFF").s().p("AAAgBQgLAogoATIgIgNQA0gTAAg2IAAgcIALAAQAFAAgFADIAAAXQAEAzA0AXIgHAOQglgRgQgqg");
	this.shape_243.setTransform(184.5,299.05);

	this.shape_244 = new cjs.Shape();
	this.shape_244.graphics.f("#FFFFFF").s().p("AgyA9IgLgJQAKgNANgbIAKAFIgTAqQAAAAAAABQAAAAAAABQgBAAAAAAQAAAAAAAAIgCAAgAArAwIhCAHQAAAEgDgCIgEgPIARAAQAKgSAHgUIgeAAIAAgKIAjAAIAAgWIgaAAIAAgKIAaAAIAAgWIAMAAQAFABgEADIAAASIAdAAIAAAKIgdAAIAAAWIAnAAIAAAKIgqAAQgJATgKASIAlgDIgNgQIAKgHQASAUAKATIgLAHIgIgNgAg7gOIAIgKQANAJAGAIIgIAJQgIgIgLgIgAg1grIAIgJQALAHAIAIIgIAKIgTgQg");
	this.shape_244.setTransform(170.375,299.0833);

	this.shape_245 = new cjs.Shape();
	this.shape_245.graphics.f("#FFFFFF").s().p("AghAiQgOgOAAgUQAAgTAOgOQANgNAUAAQAVAAAOANQAOAOAAATQAAAUgOAOQgOAOgVgBQgUABgNgOgAgXgZQgJAJAAAQQAAAQAJAKQAJAJAOABQAOgBAKgJQAKgKgBgQQABgQgKgJQgKgKgOAAQgOAAgJAKg");
	this.shape_245.setTransform(157.85,299.2);

	this.shape_246 = new cjs.Shape();
	this.shape_246.graphics.f("#FFFFFF").s().p("AgnAvIAAhdIAtAAQAQAAAJAJQAJAIAAANQAAAMgJAHQgIAJgRAAIgfAAIAAAjgAgZAAIAdAAQAMAAAFgEQAFgFgBgHQABgIgFgEQgFgGgMAAIgdAAg");
	this.shape_246.setTransform(147.6,299.225);

	this.shape_247 = new cjs.Shape();
	this.shape_247.graphics.f("#FFFFFF").s().p("AAbAvIg1hKIgBAAIAABKIgNAAIAAhdIAOAAIA1BJIABAAIAAhJIANAAIAABdg");
	this.shape_247.setTransform(136.85,299.225);

	this.shape_248 = new cjs.Shape();
	this.shape_248.graphics.f("#FFFFFF").s().p("AALA+IAAhZIgFAAQgIATgKAIIgKgGQAVgYAFgeIALACQAEACgEACQgBAFgFALIA0AAIAAALIgnAAIAAAUIAiAAIAAAKIgiAAIAAARIAlAAIAAALIglAAIAAAfgAglA+IAAhGQgGAIgIAJIgJgJQAYgbAIghIAMAEQABABAAAAQAAABAAAAQAAAAAAABQgBAAgBAAQgEANgHAPIADABQABAAAAAAQAAABAAAAQAAAAgBABQAAAAgBAAIAABUg");
	this.shape_248.setTransform(115.025,299);

	this.shape_249 = new cjs.Shape();
	this.shape_249.graphics.f("#FFFFFF").s().p("AgkA/IgFgMIARgCIAAgLQgNAHgVAGIgDgKQAhgIAPgNIgtAAIAAgIIA6AAIAAgIIgHAAIgCgIIAEAAQABAAAAAAQAAAAABAAQAAgBAAAAQAAgBAAAAIAAgIIgOAAIAAAUIgJAAIAAgUIgOAAIAAASIgKAAIAAgZIAYAAIAAgGIghAAIAAgHIAhAAIAAgJIgPAAIgIAHIgHgGQALgIAHgLIAIAFQAAAAABABQAAAAgBAAQAAABAAAAQgBAAgBAAIgDAEIAJAAIAAgNIAJAAQAEABgEACIAAAKIAXAAIAAAHIgXAAIAAAJIAeAAIAAAHIgeAAIAAAGIAXAAIAAATQAAAEgEAAIAFAAQAFABgEADIAAAGIA0AAIAAAIIgyAAQAFAJAHAFIAPgNIAJAJQAAAAAAABQAAAAAAAAQgBABgBAAQAAAAgBgBIgOAJQAKAHAXAEIgEALQgpgIgRgiQgGAHgJAGIAAAPIAcgFIABAIIgwAKQAAABAAAAQAAABAAAAQgBAAAAABQAAAAAAAAIgBgBgAAiAFIgBgJIAGAAQABAAAAAAQAAgBABAAQAAAAAAgBQAAAAAAgBIAAg3IALAAQAEAAgEADIAAA5QAAAHgHAAgAASgGIAAgyIAKAAQAFABgEACIAAAvg");
	this.shape_249.setTransform(101.2,299.1231);

	this.shape_250 = new cjs.Shape();
	this.shape_250.graphics.f("#00FFFF").s().p("AhXCEIAAjyIAYAAQAPACgLAIIAABNQA7ARA8AcIgPAbQg/gggpgLIAAB+gAAChhIAPgNQAVAQAVAaIgQAMQgVgagUgPgAAgh3IAQgMQAUAOAUAaIgQAMQgQgUgYgUg");
	this.shape_250.setTransform(362.275,85.5);

	this.shape_251 = new cjs.Shape();
	this.shape_251.graphics.f("#00FFFF").s().p("AiGANIAAgZIENAAIAAAZg");
	this.shape_251.setTransform(335,86.325);

	this.shape_252 = new cjs.Shape();
	this.shape_252.graphics.f("#00FFFF").s().p("AhiBHIAAgXIBVAAIAAhfIhEAAIAAgXICfAAIAAAXIhEAAIAABfIBZAAIAAAXg");
	this.shape_252.setTransform(308.375,89.3);

	this.shape_253 = new cjs.Shape();
	this.shape_253.graphics.f("#00FFFF").s().p("AhPB3IgRgbQCDgdBDhqIAWAVQg+BjiBApQgCAIgDAAQgDAAgEgHgAh7gcIASgZQAfAQAfAXIgTAYQgkgagZgMgAhWhjIAQgaQAgATAeAUIgRAaQghgXgcgQg");
	this.shape_253.setTransform(283,86.4073);

	this.shape_254 = new cjs.Shape();
	this.shape_254.graphics.f("#00FFFF").s().p("AhlBtQCWgjAIh9Ii2AAIAAgbICzAAIAgAXQgHCSifAtgABEhNQgLgJABgPQgBgOALgKQAJgKAPAAQAOAAAJAKQAKAKAAAOQAAAPgKAJQgJAKgOAAQgPAAgJgKgABMh1QgGAGgBAKQABAKAGAGQAGAGAKAAQAJAAAGgGQAGgGAAgKQAAgKgGgGQgGgGgJAAQgKAAgGAGg");
	this.shape_254.setTransform(255.95,84.775);

	this.shape_255 = new cjs.Shape();
	this.shape_255.graphics.f("#00FFFF").s().p("AhsBqIgKgfQCdgEA2h9IAaASQhBCEiWAIQgDAIgDAAQgDAAgDgGgAhxhVIAVgaQAZAQAnAkIgXAXQghgegdgTg");
	this.shape_255.setTransform(228.425,87.2465);

	this.shape_256 = new cjs.Shape();
	this.shape_256.graphics.f("#00FFFF").s().p("Ag6BjQB1geAOhgIi3AAIAAgbIC5AAIAKgDIAWANQAIAGgKAFQgUB4h5AlgAhYhgIAAgbICmAAIAAAbg");
	this.shape_256.setTransform(202.5607,87.8);

	this.shape_257 = new cjs.Shape();
	this.shape_257.graphics.f("#FFFFFF").s().p("AAQBcIAAiFIgIAAQgMAcgOANIgQgKQAhgjAHguIARAFQAFACgGACQgBAIgHARIBOAAIAAAQIg7AAIAAAeIA0AAIAAAPIg0AAIAAAbIA3AAIAAAPIg3AAIAAAugAg4BcIAAhpQgKANgMANIgNgNQAkgpALgxIATAGQAEADgFABQgGATgLAWIAGACQADADgGABIAAB9g");
	this.shape_257.setTransform(156.75,22.675);

	this.shape_258 = new cjs.Shape();
	this.shape_258.graphics.f("#FFFFFF").s().p("AhYBFIAAgSIBPAAIAAhlIhBAAIAAgSICUAAIAAASIhBAAIAABlIBQAAIAAASg");
	this.shape_258.setTransform(135.925,22.875);

	this.shape_259 = new cjs.Shape();
	this.shape_259.graphics.f("#FFFFFF").s().p("AAeA4QgRgggBg5IhkAAIAAgSIBkAAIAAgmIASAAQAHACgHAEIAAAgIA5AAIAAASIg5AAQADA4AOAYQAKAUAJAAQACAAABgFIACgOIASAIIgDAUQgCAOgNAAQgZAAgQgigAhTBSIgEgVQAVgCATgDIAAguIghAAIAAgPIBQAAIAAAPIgeAAIAAArQASgCAYgEIACAPQgsAKgvAIQAAABAAABQgBABAAAAQAAABgBAAQAAAAgBAAQAAAAAAAAQgBAAAAAAQgBgBAAAAQAAgBgBAAgAAnhJIANgMQAMAGALAKIgQAMQgIgIgMgIg");
	this.shape_259.setTransform(115.1,22.5);

	this.shape_260 = new cjs.Shape();
	this.shape_260.graphics.f("#FFFFFF").s().p("AARBeIgEgNIAHAAQABAAABgBQABAAAAAAQABgBAAAAQAAgBAAgBIAAgMIghATQgBAGgEgDIgFgPQAJgDAigRIAAgfIANAAQAHABgHAFIAAAVIAIACIALgTIAMAKIgMAPQAWALAHAGIgGAOQgKgJgggRIAAAVQAAAMgJAAgAg3BeIgDgNIAKAAQABAAAAgBQABAAAAAAQABgBAAAAQAAgBAAgBIAAglIgUAAQgDAkgRARIgKgLQAPgVAAgbIAAhKIAxAAIAABPQARgJANgQIgYAAIAAgNIAdAAIAGgNIgcAAIAAgNIANAAIgLgQIAMgGQAIAIAEAIIgIAGIAOAAIAFgWIARABQADAEgGABIgFAQIANAAIAPgXIAPAEQADAEgGAAIgMAPIAXAAIAAANIgeAAIAHANIAhAAIAAANIgYAAQAJALAWAOIgJANQgXgNgQgZIghAAQgOAagaAPIgGgJIAAAkQAAALgKABgAhBAcIAUAAIAAgVIgUAAgAATABIAVAAIgGgNIgIAAgAhBgFIAUAAIAAgVIgUAAgAgBAnIAKgIQAGAGADALIgMAHQgBgGgGgKgAgkguIAAgOIg0AAIAAgQIA0AAIAAgRIAQAAQAGABgFAFIAAALIAoAAIAAgRIAQAAQAHABgHAFIAAALIA1AAIAAAQIg1AAIAAAIIgQAAIAAgIIgoAAIAAAOg");
	this.shape_260.setTransform(94,22.6);

	this.shape_261 = new cjs.Shape();
	this.shape_261.graphics.f("#FFFFFF").s().p("AhBBdIAAhkQgKAOgGAFIgMgMQAegcALhAIAVAHQAEADgIABQgFAXgHATIACACQACACgFACIAAB+gAgYBVIAAgSIA1AAIAAgzIgbAAQgUAggPAMIgLgOQAngmAHgqIgiAAIAAgSIAmAAQACgRACgXIAUAEQAEADgGABIgFAgIBCAAIAAASIhFAAQgDAQgHARIBKAAIAAARIgkAAIAAAzIAuAAIAAASg");
	this.shape_261.setTransform(72.675,22.625);

	this.shape_262 = new cjs.Shape();
	this.shape_262.graphics.f("#FFFFFF").s().p("AhXCEIAAjyIAYAAQAPACgLAIIAABNQA7AQA8AdIgPAbQg/gggpgLIAAB+gAAChhIAPgNQAVARAVAZIgQAMQgVgagUgPgAAgh3IAQgMQAUAPAUAZIgQAMQgQgUgYgUg");
	this.shape_262.setTransform(363.275,86.5);

	this.shape_263 = new cjs.Shape();
	this.shape_263.graphics.f("#FFFFFF").s().p("AiGANIAAgZIENAAIAAAZg");
	this.shape_263.setTransform(336,87.325);

	this.shape_264 = new cjs.Shape();
	this.shape_264.graphics.f("#FFFFFF").s().p("AhiBHIAAgXIBVAAIAAhfIhEAAIAAgXICfAAIAAAXIhEAAIAABfIBZAAIAAAXg");
	this.shape_264.setTransform(309.375,90.3);

	this.shape_265 = new cjs.Shape();
	this.shape_265.graphics.f("#FFFFFF").s().p("AhPB3IgRgbQCDgdBDhqIAWAVQg+BjiBApQgCAIgDAAQgDAAgEgHgAh7gcIASgZQAfAQAfAXIgTAYQgkgagZgMgAhWhjIAPgaQAiATAcAUIgRAaQgggXgcgQg");
	this.shape_265.setTransform(284,87.4073);

	this.shape_266 = new cjs.Shape();
	this.shape_266.graphics.f("#FFFFFF").s().p("AhlBtQCWgjAIh9Ii1AAIAAgbICyAAIAgAXQgHCSieAtgABDhNQgKgJABgPQgBgOAKgKQAKgKAPAAQAOAAAJAKQAKAKAAAOQAAAPgKAJQgJAKgOAAQgPAAgKgKgABMh1QgGAGgBAKQABAKAGAGQAGAGAKAAQAJAAAGgGQAGgGAAgKQAAgKgGgGQgGgGgJAAQgKAAgGAGg");
	this.shape_266.setTransform(256.95,85.775);

	this.shape_267 = new cjs.Shape();
	this.shape_267.graphics.f("#FFFFFF").s().p("AhsBqIgKgfQCdgEA2h9IAaASQhBCEiWAIQgDAIgDAAQgDAAgDgGgAhxhVIAVgaQAZAQAnAkIgXAXQghgegdgTg");
	this.shape_267.setTransform(229.425,88.2465);

	this.shape_268 = new cjs.Shape();
	this.shape_268.graphics.f("#FFFFFF").s().p("Ag6BjQB1geAOhgIi3AAIAAgbIC5AAIAKgDIAWANQAIAGgKAFQgUB4h5AlgAhYhgIAAgbICmAAIAAAbg");
	this.shape_268.setTransform(203.5607,88.8);

	this.instance = new lib.はさみ();
	this.instance.setTransform(214.75,361.35,0.2464,0.287,0.3138,0,0,390.1,-595.5);

	this.instance_1 = new lib.テープカッター();
	this.instance_1.setTransform(336.95,361.7,0.4313,0.4313,0,0,0,62.6,62);

	this.instance_2 = new lib.テープカッター();
	this.instance_2.setTransform(883.95,182.35,1,1,0,0,0,62.6,62.1);

	this.instance_3 = new lib.テープカッター();
	this.instance_3.setTransform(883.95,182.35,1,1,0,0,0,62.6,62.1);

	this.text = new cjs.Text("いろがようし", "19px 'MS PGothic'", "#FF3366");
	this.text.lineHeight = 21;
	this.text.lineWidth = 102;
	this.text.parent = this;
	this.text.setTransform(155.05,24.6);

	this.instance_4 = new lib.色画用紙全部();
	this.instance_4.setTransform(88.85,86.8,0.3195,0.1543,0,0,0,227.1,266.9);

	this.instance_5 = new lib.白画用紙ひだり();
	this.instance_5.setTransform(88.1,182.4,0.5593,0.2354,0,-32.3137,-9.7252,42.2,121.6);

	this.instance_6 = new lib.ライト１();
	this.instance_6.setTransform(93,275.15,1,1,0,0,0,33.8,17.4);

	this.shape_269 = new cjs.Shape();
	this.shape_269.graphics.f("#FF3366").s().p("Ag9BDQBbgWAEhMIhuAAIAAgQIBtAAIATAOQgEBZhhAbgAApguQgGgGAAgJQAAgJAGgGQAGgGAJAAQAJAAAGAGQAGAGAAAJQAAAJgGAGQgGAGgJAAQgJAAgGgGgAAvhHQgFAEAAAGQAAAGAFADQADAEAGAAQAGAAAEgEQADgDAAgGQAAgGgDgEQgEgEgGAAQgGAAgDAEg");
	this.shape_269.setTransform(383.5,318.225);

	this.shape_270 = new cjs.Shape();
	this.shape_270.graphics.f("#FF3366").s().p("AhSAIIAAgPIClAAIAAAPg");
	this.shape_270.setTransform(365.775,319.2);

	this.shape_271 = new cjs.Shape();
	this.shape_271.graphics.f("#FF3366").s().p("AggA/QAfgYAAgpIAAgJIhKAAIAAgRICXAAIAAARIg9AAIAAAJQAAAuggAegAgwg5IAAgQIBhAAIAAAQg");
	this.shape_271.setTransform(347.875,319.925);

	this.shape_272 = new cjs.Shape();
	this.shape_272.graphics.f("#FF3366").s().p("AhCBBIgGgUQBggCAhhMIAQALQgoBRhbAEQgCAGgCAAQgBAAAAgBQgBAAAAAAQgBgBAAAAQAAgBgBgBgAhFg0IANgQQAPAKAYAWIgOAOQgUgSgSgMg");
	this.shape_272.setTransform(331.525,319.7579);

	this.shape_273 = new cjs.Shape();
	this.shape_273.graphics.f("#FF3366").s().p("AhVArQAignAKgxIASAJQAGADgHADQgOAugeAngAARgqIAPgMQAmAvAPAzIgUAHQgSg6gegjg");
	this.shape_273.setTransform(313.85,319.975);

	this.shape_274 = new cjs.Shape();
	this.shape_274.graphics.f("#FF3366").s().p("Ag5A6IAAhzIBzAAIAABvIgRAAIAAgIIhRAAIAAAMgAgoAeIBRAAIAAhHIhRAAg");
	this.shape_274.setTransform(296.075,319.425);

	this.shape_275 = new cjs.Shape();
	this.shape_275.graphics.f("#FF3366").s().p("AgDBIQgXAAAAgXIAAg2IgsAIIgGgQIAygJIAAgxIAQAAQAGABgFAFIAAAoIBCgLIAGgDIANANQADAEgGAAQgWAggQAVIgOgKQARgUAOgUIg9ALIAAA2QAAAKAKAAIBEAAIgCAQg");
	this.shape_275.setTransform(279.225,319.225);

	this.shape_276 = new cjs.Shape();
	this.shape_276.graphics.f("#FF3366").s().p("AAGBCQAXgWAHgfQgagKgagDQgUAqgGAHQgJAJgMAAQgJAAgGgGQgHgHAAgNQAAgQAPgPQARgPAbAAIAQgrIgpAKIgHgPQAZgDAWgGIAJgDIALAKQAIAEgIADQgJAQgLAcQAXADAaAJQACgSgBgaIAOADQAIABgGAFQAAAYgCAPQAOAFATAJIgIAQIgcgQQgHAigWAYgAg7AJQgLAMAAALQAAAFACADQADACAEAAQAHgBAFgHIASgiQgRAAgLAJg");
	this.shape_276.setTransform(198.125,319.65);

	this.shape_277 = new cjs.Shape();
	this.shape_277.graphics.f("#FF3366").s().p("AAJBSQgmAAgQgQQgLgLABgOQgBgOAJgIQANgOAcAAQAbAAAFAEQgSgWgHgPQgdACgdAAIgFgPQAkAAAXgBQgIgVgDgSIAPAAQAHABgFAFQADAOAGARQAagCASgEIAEAQIgqAEQAOAcAfAVIgLAMQgcgMgZAAQgYAAgKAKQgFAEAAAIQAAAIAHAHQAKAKAmAAIAaAAIgEAQg");
	this.shape_277.setTransform(181.4,319.15);

	this.shape_278 = new cjs.Shape();
	this.shape_278.graphics.f("#FF3366").s().p("AgXBFQgIgIAAgMQABgLAFgFQAJgKARABQAKgBAJADQACgZgCgaIg2AFIAAgQIA1gDQAAgVgDgQIAPAAQAJABgHAEIACAfIAngCIAAAPIgmACQACAbgCAdQAXAHAUAPIgJAPQgPgMgTgKQAAAOgIAJQgJAIgRAAQgQAAgJgIgAgNAqQgEAEAAADQAAAGADADQAGAFAJAAQAKAAAFgFQAFgGgBgLQgMgEgHAAQgJAAgFAFgAhOAZQAAg7AJglIARAEQAEACgFADQgJAaAAA9QABAdADARIgRACQgDgUAAgcg");
	this.shape_278.setTransform(165.1,319.2);

	this.shape_279 = new cjs.Shape();
	this.shape_279.graphics.f("#FFFF00").s().p("AgNAuQALgMAEgLQAFgLAAgMQAAgOgFgLQgEgKgLgLIAFgFQALAMAFALQAGAMAAAQQAAAOgGANQgFALgLAOg");
	this.shape_279.setTransform(362.825,299.325);

	this.shape_280 = new cjs.Shape();
	this.shape_280.graphics.f("#FFFF00").s().p("AgGAoIAAgNIANAAIAAANgAgEALIgDgyIAPAAIgDAyg");
	this.shape_280.setTransform(354.45,299.35);

	this.shape_281 = new cjs.Shape();
	this.shape_281.graphics.f("#FFFF00").s().p("AgWAvQAXgOAAgPQgEAEgHAAQgIAAgEgFQgFgFgBgHQABgHAFgFQAGgGAJAAIAJABIAAgKIgzADIgBgJIA0gDIAAgWIAJAAQAEABgDADIAAASIAngDIAAAKIgnACIAAARQABAIAAAKQAAAYgaARgAgPgCQgDACAAAFQAAAEADACQACADAFAAQAFAAADgEQACgCAAgFQAAgDgCgDQgCgCgEAAQgGAAgDADg");
	this.shape_281.setTransform(342.55,299.225);

	this.shape_282 = new cjs.Shape();
	this.shape_282.graphics.f("#FFFF00").s().p("AggAtQgEgEAAgIQAAgGAEgFQAHgGAMAAIAMABIAAgPIgjABIAAgIIAjgBIAAgRIgsACIAAgKIAsgBIAAgSIAIAAQAEABgDACIAAAOIAmgBIAAAJIgmABIAAARIAegBIAAAJIgeABIAAAQQASAFATAJIgFAKQgSgLgOgEQgBANgGAGQgEAFgNAAQgJAAgHgGgAgZAcQgCADAAADQAAADACADQAEADAGAAQAGAAAEgEQAEgEAAgKIgLAAQgJAAgEADg");
	this.shape_282.setTransform(331.5,299.125);

	this.shape_283 = new cjs.Shape();
	this.shape_283.graphics.f("#FFFF00").s().p("AgKArQAegPAAgdQAAgggCgRIAJAAQAGAAgFADQACAPAAAfQAAAjggARgAgaAOQgEgEAAgYQAAgSACgQIALAAQABABAAAAQABABAAAAQAAABgBAAQAAAAgBABQgDALAAATQAAAUACAAIAEgCIALgLIAGAGQgHAJgHAFQgEADgFAAQgEAAgCgCg");
	this.shape_283.setTransform(321.7013,299.35);

	this.shape_284 = new cjs.Shape();
	this.shape_284.graphics.f("#FFFF00").s().p("AgPAvQgFgEAAgIQAAgGAFgEQAGgHALAAQAIAAAEABIAAgbIAJAAQAFABgEADIAAAaQALAEANAGIgGAJQgKgGgIgDQgCAKgEAFQgGAGgKAAQgMgBgFgFgAgIAdQgCADAAADQAAADACACQADADAGAAQAGAAADgDQAEgEAAgIQgFgBgHAAQgHAAgDACgAgwAaQAPgZAHgUIgTABIgCgKIAYgBIAFgWIAJACQAFACgFACIgEAPIAPgEIACAKQgMADgIABQgIAXgOAcgAAOgYIAEgKIAfAMIgEAKQgUgJgLgDg");
	this.shape_284.setTransform(311.775,299.1);

	this.shape_285 = new cjs.Shape();
	this.shape_285.graphics.f("#FFFF00").s().p("AguAEQAAgUAFgdIAKADQAFAAgFADQgFAbAAAQQAAASACAXIgLABIgBgqgAAVAlQgVAAgOgOIAGgIQAMAMARgBIAaAAIAAALgAgKgeQAggDATABIAAAKQgUgBgfADg");
	this.shape_285.setTransform(300.975,299.25);

	this.shape_286 = new cjs.Shape();
	this.shape_286.graphics.f("#FFFF00").s().p("AgeApQgGgGAAgRIAAg+IAKAAQABAAAAABQABAAAAAAQAAABAAAAQAAABgBAAIAAA7QAAALAEAFQAFAFAKAAQASAAASgVIAHAJQgUAWgWAAQgRAAgIgIgAgGggIAFgFIARALIgEAHIgSgNgAADgqIAEgGIATAMIgFAGIgSgMg");
	this.shape_286.setTransform(290.875,299.1);

	this.shape_287 = new cjs.Shape();
	this.shape_287.graphics.f("#FFFF00").s().p("AgzAtQANgVALghIgVACIAAgKIAXgBQAEgPADgPIAKADQAFADgGACIgFAVIALgBQAGAAADADQAGAGAAASQAAAbgIAIQgEAFgGAAQgJAAgJgKIAGgJQAIAIAEAAQAAAAABAAQAAgBABAAQABAAAAAAQAAgBABAAQAEgFAAgYQAAgMgCgDIgFgBIgMABQgKAigNAZgAASgXIAIgGQATATAHAbIgKAEQgIgdgQgPg");
	this.shape_287.setTransform(279.925,299.025);

	this.shape_288 = new cjs.Shape();
	this.shape_288.graphics.f("#FFFF00").s().p("AgGAoIAAgNIANAAIAAANgAgEALIgDgyIAPAAIgDAyg");
	this.shape_288.setTransform(259.95,299.35);

	this.shape_289 = new cjs.Shape();
	this.shape_289.graphics.f("#FFFF00").s().p("AAKApQAQgGAHgGQAGgHAAgMQAAgMgGgHQgKgJgOgBQgEATgKAUIAIALIgGAFIgHgHIgIAKQgGAGgGAAQgHAAgGgFQgFgGAAgMQgBgRATgRIgFgbIAJAAQABAAABAAQAAABAAAAQAAABAAAAQAAABgBABIACARQANgHALgCIAFgVIAJACQAEACgEACIgEAPQASABAKAKQALAKAAARQAAAPgKAKQgJAIgOAFgAgnAXQAAAHADAEQADACADAAQACAAADgDIAIgMQgGgKgEgNQgMANAAAMgAgUgJQAFAPAEAGQAIgOADgQQgLACgJAHg");
	this.shape_289.setTransform(248,299.025);

	this.shape_290 = new cjs.Shape();
	this.shape_290.graphics.f("#FFFF00").s().p("AgtAwQAMgeAFgfIgUABIgCgKIAYgBIADgZIAJACQAGABgFADIgDASQAKgBAIgCIACAJIgWAEQgHApgKAYgAAZAyQgSAAgOgIIAEgJQALAHARAAIAVAAIAAAKgAgBAAQATgIAYAAIACAJQgcABgPAGgAATgiIAEgGIASAMIgEAGIgSgMgAAcgrIAEgHIATAMIgFAHIgSgMg");
	this.shape_290.setTransform(236.825,298.925);

	this.shape_291 = new cjs.Shape();
	this.shape_291.graphics.f("#FFFF00").s().p("AgOArQgFgEAAgIQAAgGAEgEQAFgGAKAAQAHAAAGACQABgQgBgQIgiADIAAgKIAhgCIgCgYIAKAAQAFABgEADIABATIAZgBIAAAKIgYABIAAAiQAOAGANAJIgGAJQgKgIgLgFQAAAIgFAFQgGAGgLAAQgKAAgFgGgAgIAaQgCADAAACQAAAEACACQADADAFAAQAHAAADgDQADgEAAgHIgNgCQgFAAgDACgAgxAQQAAglAFgXIALACQABAAAAABQABAAAAAAQAAABgBAAQAAABgCAAQgEARAAAmQAAASACALIgLACQgCgOAAgRg");
	this.shape_291.setTransform(225.5,299.125);

	this.shape_292 = new cjs.Shape();
	this.shape_292.graphics.f("#FFFF00").s().p("AgUAMQgHgGAAgFQAAgEAFgFQAegcAIgPIAJAHQAEAEgHgBQgGALgeAcIgBACQAAABAAABQAAAAAAABQAAAAABABQAAAAAAAAQAaAVAQASIgIAJQgRgTgXgVg");
	this.shape_292.setTransform(215.65,299.075);

	this.shape_293 = new cjs.Shape();
	this.shape_293.graphics.f("#FFFF00").s().p("AgHAoQgHgHAAgKQAAgLAHgHQADgEAFgDQgYACgVAEIgDgJIAUgDQAMgJAWgVIggAEIgCgKQAfgBAJgEIAEgCIAJAJQADADgFABIglAdQAcgEAhgCIAAAJIgSACQgSABgLAKQgFAGAAAIQAAAHAEAEQAHAHAWAAIgEANQgYgCgIgKg");
	this.shape_293.setTransform(206.475,299.425);

	this.shape_294 = new cjs.Shape();
	this.shape_294.graphics.f("#FFFF00").s().p("AgOAqQARgEALgKQAKgKgBgMQABgHgGgEQgEgFgGAAQgMACgZAIIgFgNQASgCAPgFIAMgBQAKAAAGAHQAIAHAAANQAAASgMANQgMALgSAFgAgVgpIACgLQAaAFASACIgCAMQgSgCgagGg");
	this.shape_294.setTransform(196.55,299.25);

	this.shape_295 = new cjs.Shape();
	this.shape_295.graphics.f("#FFFF00").s().p("AgPAnQAiABAJgKQAFgFAAgIQAAgIgFgGQgFgDgMAAQgcAAgRAYIgIgIQAfgeAMgWIgeAEIgDgLQARAAAXgDIADgBIAGAFQAEAEgGABIgXAgQAMgEAJAAQAPAAAIAIQAHAGAAAMQAAAMgIAIQgLALgjAAg");
	this.shape_295.setTransform(187.325,299.2);

	this.shape_296 = new cjs.Shape();
	this.shape_296.graphics.f("#FFFF00").s().p("AgHAbQgGgNAAgOQAAgQAGgMQAFgLALgMIAFAFQgLALgEAKQgFALAAAOQAAAMAFALQAEALALAMIgFAGQgKgOgGgLg");
	this.shape_296.setTransform(179.925,299.325);

	this.shape_297 = new cjs.Shape();
	this.shape_297.graphics.f("#FFFFFF").s().p("AgXAOQgJgHABgGQAAgFAFgGQAjggALgRIAJAHQAFAFgIgBQgIANgiAgIgCADQAAADACACQAeAYASAVIgJAKQgUgWgagYg");
	this.shape_297.setTransform(436.4,280.35);

	this.shape_298 = new cjs.Shape();
	this.shape_298.graphics.f("#FFFFFF").s().p("AgyA2QgFgFAAgJQAAgPAKgKQAHgHAMgGIAAgXIgZACIgCgMQALABAQgCIAAgbIALAAQAEABgEADIAAAVQAMgCAJgEIACAMQgJADgOACIAAAWQAOgEAIAAQAXAAAMAKQAJAKAAANQAAANgHAHQgIAIgMAAQgMAAgGgGQgFgGgDgGIAJgGQACAFAFAEQAEAEAGAAQAHAAAFgFQADgEAAgIQAAgJgHgIQgHgHgQAAQgLAAgNAFIAAAdQAAAKgGAGQgGAGgKAAQgHAAgGgGgAgmAWQgHAHAAAKQAAAGACACQADADAEAAQAKAAAAgQIAAgVIgMAJgAAUgkIAJgKQASAMAJALIgIAJQgNgNgPgJg");
	this.shape_298.setTransform(425.725,280.475);

	this.shape_299 = new cjs.Shape();
	this.shape_299.graphics.f("#FFFFFF").s().p("AgGAlQgMgMAAgSQAAgZATgPIg0AIIgDgNQA2gDA1gKIACANQgTAAgLAEQgMAEgLAKQgJALAAAPQAAANAHAJQALALAgABIgFAMQgggCgMgNg");
	this.shape_299.setTransform(412.6,280.825);

	this.shape_300 = new cjs.Shape();
	this.shape_300.graphics.f("#FFFFFF").s().p("AgOAYQAhAAALgLQAGgGAAgKQAAgJgIgJQgEgDgLAAQgKAAgNADIgfAMIgFgMIAggJQAPgFAOAAQAOAAAJAIQAJAKAAAOQAAAPgIAJQgPAOgiABg");
	this.shape_300.setTransform(400.45,282.05);

	this.shape_301 = new cjs.Shape();
	this.shape_301.graphics.f("#FFFFFF").s().p("Ag8A0QAQgYALgnIgXADIgBgMIAbgBQAGgRACgSIAMAEQAGACgHADIgGAZIANgBQAIgBADAEQAGAHAAAWQABAggKAJQgEAFgHAAQgKAAgLgMIAHgKQAJAJAFAAQAAAAABAAQAAAAABgBQAAAAABAAQABgBAAAAQAFgGAAgcQAAgNgCgEQgCgCgEABIgPAAQgLAogQAdgAAUgbIAKgHQAWAXAJAfIgNAFQgJgjgTgRg");
	this.shape_301.setTransform(388.1,280.25);

	this.shape_302 = new cjs.Shape();
	this.shape_302.graphics.f("#FFFFFF").s().p("AgNA0QgIgIABgQIABgRIgcAAIAAgKIAdAAIADgUIgaAAIAAgKIAbAAIADggIALACQAGACgFADIgDAZIAUAAIAAAKIgWAAIgCAUIAZAAIAAAKIgbAAIgBAOQgBAMAGAHQAFAFALAAQAOAAAFgEQAFgGAAgLQAAgIgDgLIALgCQAEAPAAAFQAAARgIAJQgJAIgTABQgPAAgKgKg");
	this.shape_302.setTransform(366.125,280.3);

	this.shape_303 = new cjs.Shape();
	this.shape_303.graphics.f("#FFFFFF").s().p("AgIA7IgEgMQAlABAJgJQAFgFAAgIQAAgGgFgGQgFgFgLAAQgOAAgKAGQgHADgPANIgKgIIAGgHQAGgSAEgUQgPACgMAAIgBgLIAegBQADgMABgOIAKADQAGABgFADIgDARQAVgCAMgCIACALIgmAEIgHAgQASgJAQAAQATAAAJAIQAHAHAAANQAAAMgHAHQgLAMgjAAIgGAAg");
	this.shape_303.setTransform(353.875,280.4037);

	this.shape_304 = new cjs.Shape();
	this.shape_304.graphics.f("#FFFFFF").s().p("AAAAmIgEgXQAAgGgIAAQgNgBgKARQgGAJgGAQIgMgGQAWgkAfg/IALAGQAEAEgFABQgLAQgQAdQAJgDAIABQAGgBADADQAEAEABAMIADAUQABAHAIABQAHAAAFgGQAKgKAHgdIALAEQgGAggLAKQgKALgOgBQgRABgCgTg");
	this.shape_304.setTransform(341.65,280.3);

	this.shape_305 = new cjs.Shape();
	this.shape_305.graphics.f("#FFFFFF").s().p("AgIAlQgMgMAAgSQAAgZAUgPIg1AIIgDgNQA2gDA1gKIACANQgTAAgLAEQgMAEgLAKQgJALAAAPQAAANAIAJQAKALAfABIgEAMQgggCgMgNgAAUgJIAGgHIAUAOIgFAGIgVgNgAAfgWIAFgHIAVAOIgFAGIgVgNg");
	this.shape_305.setTransform(328.825,280.825);

	this.shape_306 = new cjs.Shape();
	this.shape_306.graphics.f("#FFFFFF").s().p("AADApQAUgGALgLQAKgLAAgNQAAgSgMgLQgLgMgYABIAJAFQAHADgHADQgIA2gNANQgHAHgIAAQgJAAgFgFQgNgNAAgUQAAgXARgRQATgSAaAAQAYAAANANQAQAQAAAUQAAAWgPAOQgJAJgTAJgAgegaQgOAPAAATQAAANAIAIQABABAAAAQABAAAAAAQABABAAAAQABAAABAAQADAAAEgEQANgNAGg1QgPADgKAKg");
	this.shape_306.setTransform(296.625,280.775);

	this.shape_307 = new cjs.Shape();
	this.shape_307.graphics.f("#FFFFFF").s().p("AgNA0QgIgIABgQIABgRIgcAAIAAgKIAdAAIADgUIgaAAIAAgKIAbAAIADggIALACQAGACgFADIgDAZIAUAAIAAAKIgWAAIgCAUIAZAAIAAAKIgbAAIgBAOQgBAMAGAHQAFAFALAAQAOAAAFgEQAFgGAAgLQAAgIgDgLIALgCQAEAPAAAFQAAARgIAJQgJAIgTABQgPAAgKgKg");
	this.shape_307.setTransform(284.075,280.3);

	this.shape_308 = new cjs.Shape();
	this.shape_308.graphics.f("#FFFFFF").s().p("AADApQAUgGALgLQAKgLAAgNQAAgSgMgLQgLgMgYABIAJAFQAHADgHADQgIA2gNANQgHAHgIAAQgJAAgFgFQgNgNAAgUQAAgXARgRQATgSAaAAQAYAAANANQAQAQAAAUQAAAWgPAOQgJAJgTAJgAgegaQgOAPAAATQAAANAIAIQABABAAAAQABAAAAAAQABABAAAAQABAAABAAQADAAAEgEQANgNAGg1QgPADgKAKg");
	this.shape_308.setTransform(271.375,280.775);

	this.shape_309 = new cjs.Shape();
	this.shape_309.graphics.f("#FFFFFF").s().p("AgtAxQBDgQADg4IhRAAIAAgMIBQAAIAPALQgDBBhHAUgAAegiQgEgFAAgGQAAgHAEgEQAFgEAGAAQAHAAAEAEQAFAEAAAHQAAAGgFAFQgEAEgHAAQgGAAgFgEgAAig0QgDACAAAFQAAAEADADQADADAEAAQAFAAACgDQADgDAAgEQAAgFgDgCQgCgDgFAAQgEAAgDADg");
	this.shape_309.setTransform(258.475,279.725);

	this.shape_310 = new cjs.Shape();
	this.shape_310.graphics.f("#FFFFFF").s().p("AgZAhQAZgIAOgOQAPgPACgkIAMADQAFACgFADQgEAjgQAPQgQAQgYAJgAgsgeIALgGQAHALAGAOIgLAHQgGgQgHgKgAgQglIALgFQAHAKAGAOIgLAFQgGgPgHgJg");
	this.shape_310.setTransform(246.975,282.15);

	this.shape_311 = new cjs.Shape();
	this.shape_311.graphics.f("#FFFFFF").s().p("AAXApIAAgGIg3AAIAAgKIA3AAIAAgYIg0AAIAAgIIA0AAIAAgXIg3AAIAAgKIBBAAIAABRg");
	this.shape_311.setTransform(237.05,282);

	this.shape_312 = new cjs.Shape();
	this.shape_312.graphics.f("#FFFFFF").s().p("AgjA2IgIgMQA7gOAegvIAKAKQgcArg6ATQAAABAAABQAAAAgBABQAAAAAAAAQgBABAAAAQAAAAgBgBQAAAAAAAAQgBAAAAgBQAAAAgBgBgAg3gMIAJgMQANAHAOALIgIAKQgRgLgLgFgAgmgsIAHgMQAPAIANAKIgIALQgPgKgMgHg");
	this.shape_312.setTransform(226.675,280.4635);

	this.shape_313 = new cjs.Shape();
	this.shape_313.graphics.f("#FFFFFF").s().p("AAAAmIgEgXQgBgGgGAAQgOgBgKARQgGAJgGAQIgNgGQAXgkAfg/IALAGQAEAEgGABQgKAQgQAdQAJgDAHABQAHgBADADQAEAEABAMIADAUQABAHAIABQAHAAAFgGQALgKAFgdIANAEQgHAggKAKQgLALgOgBQgRABgCgTg");
	this.shape_313.setTransform(213.7,280.3);

	this.shape_314 = new cjs.Shape();
	this.shape_314.graphics.f("#FFFFFF").s().p("AAZA5QgUgBAAgRIAAgNQAAgGgHAAQgHAAgIAGQgOANgNAQIgJgHQAagfAjgfIgxAHIgDgNQAvgDAOgCIAEgCIAJAJQgUAPgOAOQALgBACABQAHACAAAHIAAATQAAAGAGAAIAgAAIgCAMgAgdgrIABgNQAVAFAdAAIgCALQgYgBgZgCg");
	this.shape_314.setTransform(200.65,280.45);

	this.shape_315 = new cjs.Shape();
	this.shape_315.graphics.f("#FFFFFF").s().p("AgZAmQgOgNAAgYQAAgZAOgNQAKgKAPAAQAQAAALAKQANANgBAZQABAYgNANQgLAKgQAAQgPAAgKgKgAgPgfQgKAKABAWQgBAWAKAJQAFAGAKAAQALAAAFgGQAKgJAAgXQAAgVgKgKQgFgGgLAAQgKAAgFAGg");
	this.shape_315.setTransform(189.55,280.625);

	this.shape_316 = new cjs.Shape();
	this.shape_316.graphics.f("#FFFFFF").s().p("AgZAmQgOgNAAgYQAAgZAOgNQAKgKAPAAQARAAAJAKQANANABAZQgBAYgNANQgJAKgRAAQgPAAgKgKgAgPgfQgJAKAAAWQAAAWAJAJQAFAGAKAAQALAAAFgGQAKgJAAgXQAAgVgKgKQgFgGgLAAQgKAAgFAGg");
	this.shape_316.setTransform(180,280.625);

	this.shape_317 = new cjs.Shape();
	this.shape_317.graphics.f("#FFFFFF").s().p("AAHAvIAAhIIgaAAIAAgIQAXAAAIgNIAIAAIAABdg");
	this.shape_317.setTransform(169.65,280.625);

	this.shape_318 = new cjs.Shape();
	this.shape_318.graphics.f("#FF0066").s().p("AgsBKIAAiTIAOAAQAJABgGAFIAAAvQAjAKAlARIgJARQgmgUgZgGIAABMg");
	this.shape_318.setTransform(226.275,260.325);

	this.shape_319 = new cjs.Shape();
	this.shape_319.graphics.f("#FF0066").s().p("AAGBOIAAhVQgZATgiAQIgNgOQBNghAog6IAOALQAGAFgLACQgOASgXAUIAABjg");
	this.shape_319.setTransform(211.5059,260.35);

	this.shape_320 = new cjs.Shape();
	this.shape_320.graphics.f("#FF0066").s().p("AgjA9QBHgTAJg6IhwAAIAAgQIBxAAIAGgCIAOAIQAEADgGADQgMBKhKAWgAg1g6IAAgRIBlAAIAAARg");
	this.shape_320.setTransform(196.0214,261.075);

	this.shape_321 = new cjs.Shape();
	this.shape_321.graphics.f("#FF0066").s().p("AgwBAIAAh/IAsAAQAWABAPAPQARARgBAfQAAAfgRARQgOAOgWABgAgfAxIAbAAQANAAAIgIQAOgPAAgZQAAgagNgNQgKgKgMAAIgbAAg");
	this.shape_321.setTransform(182.25,260.55);

	this.shape_322 = new cjs.Shape();
	this.shape_322.graphics.f("#FF0066").s().p("AgqBAIAAh/IBRAAIAAAPIhAAAIAAAnIA8AAIAAANIg8AAIAAAtIBEAAIAAAPg");
	this.shape_322.setTransform(170.825,260.55);

	this.shape_323 = new cjs.Shape();
	this.shape_323.graphics.f("#FF0066").s().p("AgqBAIAAh/IARAAIAABwIBEAAIAAAPg");
	this.shape_323.setTransform(160.8,260.55);

	this.shape_324 = new cjs.Shape();
	this.shape_324.graphics.f("#FFFF00").s().p("AgNAuQALgMAEgLQAFgLAAgMQAAgOgFgLQgEgKgLgLIAFgFQALAMAFALQAGAMAAAQQAAAOgGANQgFALgLAOg");
	this.shape_324.setTransform(424.025,225.575);

	this.shape_325 = new cjs.Shape();
	this.shape_325.graphics.f("#FFFF00").s().p("AgWAvQAXgOAAgPQgFAEgFAAQgIAAgFgFQgFgFAAgHQAAgHAFgFQAGgGAIAAIAKABIAAgKIgzADIgCgJIA1gDIAAgWIAIAAQAFABgEADIAAASIApgDIAAAKIgpACIAAARQACAIAAAKQAAAYgaARgAgPgCQgDACAAAFQAAAEACACQACADAGAAQAFAAADgEQACgCAAgFQAAgDgCgDQgCgCgFAAQgFAAgDADg");
	this.shape_325.setTransform(415.75,225.475);

	this.shape_326 = new cjs.Shape();
	this.shape_326.graphics.f("#FFFF00").s().p("AggAtQgEgEAAgIQAAgGAFgFQAGgGANAAIALABIAAgPIgkABIAAgIIAkgBIAAgRIgsACIAAgKIAsgBIAAgSIAIAAQAEABgEACIAAAOIAngBIAAAJIgnABIAAARIAfgBIAAAJIgfABIAAAQQATAFATAJIgFAKQgRgLgQgEQABANgHAGQgEAFgNAAQgKAAgGgGgAgZAcQgCADAAADQAAADACADQAEADAGAAQAGAAAEgEQAEgEAAgKIgKAAQgKAAgEADg");
	this.shape_326.setTransform(404.7,225.375);

	this.shape_327 = new cjs.Shape();
	this.shape_327.graphics.f("#FFFF00").s().p("AgKArQAegOAAgeQAAgggCgSIAJAAQAGABgFAEQACAPAAAeQAAAjggASgAgaAOQgEgEAAgXQAAgTACgPIALAAQABAAAAAAQABABAAAAQAAABgBAAQAAABgBAAQgDALAAAUQAAATACAAIAEgCIALgMIAGAHQgHAJgHAGQgEADgFAAQgEgBgCgCg");
	this.shape_327.setTransform(394.9013,225.6);

	this.shape_328 = new cjs.Shape();
	this.shape_328.graphics.f("#FFFF00").s().p("AAFArQATgCAHgGQAFgFAAgJQAAgLgFgFQgGgFgLgBQgHAYgJAJIACAHIgIAGIgCgFQgMAKgJAAQgGAAgEgEQgFgGAAgJQAAgPAKgMQAHgFAHgDIABgSIgUAAIgCgKIAWAAIACgVIAJAAQAEABgDADIgCAQQAWgCAQgCIACAKQgUADgUABIgBAOQAGgCALgBIACgHIAIABQAFACgEADIAAACQAOACAIAIQAJAIAAAOQAAANgIAIQgIAIgUAEgAgdALQgIAIAAANQAAAEACAEIAEAAQAHAAAJgJQgFgOgBgNIgIAHgAgLAAQAAALAEAMQAHgKADgPQgHAAgHACg");
	this.shape_328.setTransform(384.825,225.45);

	this.shape_329 = new cjs.Shape();
	this.shape_329.graphics.f("#FFFF00").s().p("AgLAtQgHgIABgNIABgOIgYAAIAAgJIAZAAIACgRIgWAAIAAgJIAXAAIADgbIAJACQAFABgEACIgDAWIASAAIAAAJIgTAAIgCARIAVAAIAAAJIgWAAIgBAMQgBAKAFAFQAEAFAJAAQANAAAEgEQAEgEAAgKQAAgHgDgKIAKgBQADANAAAFQAAAOgHAHQgHAIgRAAQgNAAgIgIg");
	this.shape_329.setTransform(374.325,225.275);

	this.shape_330 = new cjs.Shape();
	this.shape_330.graphics.f("#FFFF00").s().p("AgOArQARgFALgLQAKgJgBgLQAAgIgEgFQgFgEgGABQgNABgYAIIgFgMIAhgHIAMgCQAKAAAHAGQAHAIAAANQAAASgNANQgLALgSAFgAgVgpIACgMQAaAHASABIgCALQgSgBgagGg");
	this.shape_330.setTransform(365.05,225.5);

	this.shape_331 = new cjs.Shape();
	this.shape_331.graphics.f("#FFFF00").s().p("AgOArQgGgFAAgHQABgHAFgFQAFgFAJAAQAIAAAFACQAAgLAAgKIghACIAAgJIAggCIgCgSIgdACIAAgKIA9gDIAAAKIgVABIABARIAYgBIAAAKIgXABQAAALAAAMQAOAGANAJIgGAJIgVgOQgBAJgEAFQgGAFgLAAQgLAAgEgEgAgIAZQgCADgBADQAAADACACQADADAGAAQAHAAACgDQAEgEAAgHQgGgCgHAAQgGAAgCACgAgwANQAAgeAEgdIAKACQAGACgFABQgFAVAAAgQAAASACAOIgLABQgBgNAAgTg");
	this.shape_331.setTransform(355.3,225.5);

	this.shape_332 = new cjs.Shape();
	this.shape_332.graphics.f("#FFFF00").s().p("AgPArQATgFAKgLQAJgJAAgLQAAgIgEgFQgEgEgHABQgNABgXAIIgGgMIAigHIALgCQAKAAAHAGQAHAIAAANQAAASgNANQgLALgSAFgAgVgpIADgMQAZAHATABIgDALQgSgBgagGg");
	this.shape_332.setTransform(344.55,225.5);

	this.shape_333 = new cjs.Shape();
	this.shape_333.graphics.f("#FFFF00").s().p("AgOArQgGgFAAgHQABgHAFgFQAFgFAKAAQAHAAAFACQAAgLAAgKIgiACIAAgJIAhgCIgBgSIgeACIAAgKIA8gDIAAAKIgUABIABARIAZgBIAAAKIgZABQACALgBAMQAPAGALAJIgFAJIgWgOQAAAJgEAFQgGAFgLAAQgLAAgEgEgAgHAZQgEADAAADQAAADACACQAEADAFAAQAGAAAEgDQADgEAAgHQgFgCgHAAQgHAAgBACgAgwANQgBgeAGgdIAKACQAFACgFABQgFAVgBAgQAAASADAOIgLABQgCgNABgTg");
	this.shape_333.setTransform(334.8,225.5);

	this.shape_334 = new cjs.Shape();
	this.shape_334.graphics.f("#FFFF00").s().p("AgPArQATgFALgLQAIgJABgLQgBgIgFgFQgDgEgHABQgMABgYAIIgGgMIAigHIAKgCQALAAAGAGQAIAIAAANQAAASgMANQgMALgSAFgAgVgpIADgMQAZAHATABIgCALQgUgBgZgGg");
	this.shape_334.setTransform(324.05,225.5);

	this.shape_335 = new cjs.Shape();
	this.shape_335.graphics.f("#FFFF00").s().p("AgzAtQANgVALghIgVACIAAgKIAXgBQAEgPADgPIAKADQAFADgGACIgFAVIALgBQAGAAADADQAGAGAAASQAAAbgIAIQgEAFgGAAQgJAAgJgKIAGgJQAIAIAEAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBABAAQAEgFAAgYQAAgMgCgDIgFgBIgMABQgKAigNAZgAASgXIAIgGQATATAHAbIgKAEQgIgdgQgPg");
	this.shape_335.setTransform(314.025,225.275);

	this.shape_336 = new cjs.Shape();
	this.shape_336.graphics.f("#FFFF00").s().p("AgOAaQAiAAALgMQAHgHAAgJQAAgLgHgHQgGgGgOAAQgLAAgQAGIgbALIgFgNIAbgHQAWgHALAAQATAAAJAJQAJAJAAAPQAAAPgJAJQgQAQgkAAg");
	this.shape_336.setTransform(302.075,225.725);

	this.shape_337 = new cjs.Shape();
	this.shape_337.graphics.f("#FFFF00").s().p("AgsAeQgDgJAAgZIACgmIAKACQAFACgFADQgCARAAAOQAAATADAIQACAIAFAAQAEAAAFgIIAEgLIAJAHQgDAKgGAGQgGAIgGAAQgMAAgGgNgAAMgeIAKgFQAVAWAFAeIgMAEQgHgggRgTg");
	this.shape_337.setTransform(291,225.55);

	this.shape_338 = new cjs.Shape();
	this.shape_338.graphics.f("#FFFF00").s().p("AggAtQgEgEAAgIQAAgGAFgFQAFgGAOAAIALABIAAgPIgkABIAAgIIAkgBIAAgRIgsACIAAgKIAsgBIAAgSIAHAAQAGABgFACIAAAOIAngBIAAAJIgnABIAAARIAfgBIAAAJIgfABIAAAQQAUAFASAJIgFAKQgSgLgPgEQAAANgFAGQgFAFgNAAQgJAAgHgGgAgZAcQgCADAAADQAAADACADQADADAIAAQAFAAAEgEQAEgEgBgKIgKAAQgJAAgEADg");
	this.shape_338.setTransform(279.8,225.375);

	this.shape_339 = new cjs.Shape();
	this.shape_339.graphics.f("#FFFF00").s().p("AAHAoIAAg9IgXAAIAAgHQATAAAGgMIAIAAIAABQg");
	this.shape_339.setTransform(269.7,225.55);

	this.shape_340 = new cjs.Shape();
	this.shape_340.graphics.f("#FFFF00").s().p("AgFA1QgQAAgGgGQgEgFAAgHQAAgHAGgGQAKgKAQgHQAAgFgBgCQgBgCgHAAQgJAAgUAQIgIgIQAXgMAIgRIgaACIgDgJIAhgCQACgFADgNIAIACQAEACgEACIgEAMQAQgBAQgDIACAKIgkADQgFAJgEAGIAKgCQAFAAAEAEQADADAAAGIAggKIADALQgRACgQAGIAAAVIgKAAIAAgRQgNAHgFAEQgEAFAAAFQAAADACADQADADAKAAIAnAAIAAAJg");
	this.shape_340.setTransform(253.15,225.425);

	this.shape_341 = new cjs.Shape();
	this.shape_341.graphics.f("#FFFF00").s().p("AgeAnQgGgGAAgRIAAg+IAKAAQABAAAAABQABAAAAAAQAAABAAAAQAAABgBABIAAA6QAAAMAEADQAFAGAKAAQASAAASgVIAHAJQgUAWgWAAQgRAAgIgIg");
	this.shape_341.setTransform(243.875,225.55);

	this.shape_342 = new cjs.Shape();
	this.shape_342.graphics.f("#FFFF00").s().p("AgOArQARgFALgLQAKgJgBgLQAAgIgEgFQgFgEgGABQgMABgZAIIgFgMIAhgHIAMgCQAKAAAHAGQAHAIAAANQAAASgNANQgLALgSAFgAgVgpIACgMQAaAHASABIgCALQgSgBgagGg");
	this.shape_342.setTransform(234.45,225.5);

	this.shape_343 = new cjs.Shape();
	this.shape_343.graphics.f("#FFFF00").s().p("AgmArQgEgFAAgHQAAgHAFgGQAGgGANAAIAOABIgEg9IAIAAQAFABgDADIABAXQAMABAXgEIAAAKQgRACgRABIAAAaQASAEAVALIgEAKQgVgMgOgEQAAANgFAFQgGAHgOAAQgLAAgGgGgAgeAYQgDAEAAADQAAADACADQADADAIAAQAHAAADgDQAGgFAAgKIgOgBQgIAAgEADg");
	this.shape_343.setTransform(225.35,225.475);

	this.shape_344 = new cjs.Shape();
	this.shape_344.graphics.f("#FFFF00").s().p("Ag1AwQANgVAKghIgUACIAAgKIAWgBQAFgPADgPIAJADQAGADgGACIgFAVIALgBQAGAAADADQAGAGAAASQgBAbgHAIQgEAFgGAAQgJAAgJgKIAGgJQAHAIAFAAQAAAAABAAQAAAAABgBQAAAAABAAQAAgBAAAAQAFgFAAgYQAAgMgCgDIgFgBIgNABQgJAigNAZgAAPgUIAJgGQATATAHAbIgLAEQgHgdgRgPgAAVgiIAGgGQAIAFALAIIgHAGQgKgJgIgEgAAegtIAGgGQAJAFAKAJIgGAFQgKgIgJgFg");
	this.shape_344.setTransform(214.3,224.975);

	this.shape_345 = new cjs.Shape();
	this.shape_345.graphics.f("#FFFF00").s().p("AgsAeQgDgJAAgZIABgmIAKACQAGACgFADQgCARAAAOQAAATADAIQACAIAEAAQAGAAADgIIAFgLIAKAHQgEAKgFAGQgHAIgHAAQgLAAgGgNgAANgeIAJgFQAWAWAEAeIgNAEQgGgggQgTg");
	this.shape_345.setTransform(202.5,225.55);

	this.shape_346 = new cjs.Shape();
	this.shape_346.graphics.f("#FFFF00").s().p("AgVAvQAWgOAAgPQgEAEgHAAQgHAAgEgFQgGgFgBgHQABgHAGgFQAFgGAJAAIAJABIAAgKIgzADIgBgJIA0gDIAAgWIAJAAQAEABgDADIAAASIAngDIAAAKIgnACIAAARQACAIgBAKQAAAYgaARgAgPgCQgDACAAAFQAAAEADACQACADAFAAQAFAAADgEQACgCAAgFQAAgDgCgDQgCgCgEAAQgGAAgDADg");
	this.shape_346.setTransform(190.8,225.475);

	this.shape_347 = new cjs.Shape();
	this.shape_347.graphics.f("#FFFF00").s().p("AgOArQARgFAMgLQAJgJAAgLQAAgIgGgFQgEgEgGABQgMABgYAIIgGgMIAhgHIALgCQALAAAGAGQAIAIAAANQAAASgMANQgMALgSAFgAgVgpIACgMQAaAHASABIgBALQgUgBgZgGg");
	this.shape_347.setTransform(180.7,225.5);

	this.shape_348 = new cjs.Shape();
	this.shape_348.graphics.f("#FFFF00").s().p("AguAEQAAgUAFgdIAKACQAFABgFAEQgFAbAAAPQAAASACAXIgLABIgBgqgAAVAlQgVAAgOgOIAGgIQAMAMARgBIAaAAIAAALgAgKgdQAggEATAAIAAAKQgUAAgfADg");
	this.shape_348.setTransform(390.775,207.5);

	this.shape_349 = new cjs.Shape();
	this.shape_349.graphics.f("#FFFF00").s().p("AAAAhIgDgVQgBgFgFAAQgMAAgJAOQgFAIgFAOIgLgGQAUgeAag3IAKAGQADADgFABQgJAPgNAYQAIgCAGAAQAFAAADACQADADABAKIADASQABAGAGAAQAGAAAFgEQAJgJAFgZIAKADQgGAbgJAJQgJAJgMAAQgOAAgCgPg");
	this.shape_349.setTransform(379.075,207.3);

	this.shape_350 = new cjs.Shape();
	this.shape_350.graphics.f("#FFFF00").s().p("AgQAvQgFgEAAgHQAAgHAEgEQAFgFALgBQAGABAGABQABgQgBgPIgiACIAAgKIAhgCIgCgXIAKAAQAFAAgEADIABAUIAZgCIAAAKIgYABIAAAjQAOAFANAJIgGAJQgKgHgLgGQAAAJgGAEQgFAGgKAAQgLAAgFgGgAgKAeQgCADAAADQAAADACACQADADAGABQAGgBADgDQADgEAAgHIgMgCQgGAAgDACgAgzAUQAAglAFgXIALADQABAAAAAAQABAAAAABQAAAAgBABQAAAAgCAAQgEARAAAmQAAASACALIgLACQgCgOAAgRgAAYglIAEgGIARAMIgEAGQgKgIgHgEgAAfguIAEgGIARALIgEAGQgKgHgHgEg");
	this.shape_350.setTransform(367.9,206.95);

	this.shape_351 = new cjs.Shape();
	this.shape_351.graphics.f("#FFFF00").s().p("AAAAhIgDgVQgBgFgFAAQgMAAgJAOQgFAIgFAOIgLgGQAUgeAag3IAKAGQADADgFABQgJAPgNAYQAIgCAGAAQAFAAADACQADADABAKIADASQABAGAGAAQAGAAAFgEQAJgJAFgZIAKADQgGAbgJAJQgJAJgMAAQgOAAgCgPg");
	this.shape_351.setTransform(355.525,207.3);

	this.shape_352 = new cjs.Shape();
	this.shape_352.graphics.f("#FFFF00").s().p("AgPArQgEgFAAgHQgBgHAGgFQAFgFAKAAQAHAAAFACQAAgLgBgKIghACIAAgJIAhgCIgCgSIgcACIAAgKIA7gDIAAAKIgVABIACARIAYgBIAAAKIgYABQABALAAAMQAOAGAMAJIgFAJIgWgOQABAJgFAFQgGAFgLAAQgKAAgGgEgAgHAZQgDADAAADQAAADACACQACADAGAAQAGAAAEgDQADgEgBgHQgFgCgGAAQgHAAgBACgAgxANQABgeAFgdIAJACQAGACgFABQgGAVAAAgQABASADAOIgLABQgDgNAAgTg");
	this.shape_352.setTransform(344.1,207.5);

	this.shape_353 = new cjs.Shape();
	this.shape_353.graphics.f("#FFFF00").s().p("AgFAgQgLgKAAgQQAAgVARgNIgsAHIgDgLQAugDAtgIIACALQgQAAgKADQgKAEgJAJQgIAJAAANQAAALAGAHQAKAJAaABIgEAKQgbgBgKgLg");
	this.shape_353.setTransform(324.425,207.725);

	this.shape_354 = new cjs.Shape();
	this.shape_354.graphics.f("#FFFF00").s().p("AgeAnQgGgGAAgRIAAg+IAKAAQABAAAAABQABAAAAAAQAAABAAAAQgBABAAABIAAA6QAAAMAEADQAFAGAKAAQASAAASgVIAHAJQgUAWgWAAQgRAAgIgIg");
	this.shape_354.setTransform(314.775,207.55);

	this.shape_355 = new cjs.Shape();
	this.shape_355.graphics.f("#FFFF00").s().p("AgOArQARgFAMgLQAJgJAAgLQAAgIgGgFQgEgEgGABQgMABgZAIIgFgMIAhgHIALgCQALAAAGAGQAIAIAAANQAAASgMANQgMALgSAFgAgVgpIACgMQAaAHASABIgBALQgUgBgZgGg");
	this.shape_355.setTransform(305.35,207.5);

	this.shape_356 = new cjs.Shape();
	this.shape_356.graphics.f("#FFFF00").s().p("AgIAoQAGgIACgJQgJgEgGgMIAHgGQAFALAFADIACgMIAAgKIgBgNQgIADgIAIQgPAOAAARIABAIIgIACQgIgfAIggIAKABQAEACgFABQgEARAAAKQAGgKAGgGQAJgJALgDIgBgPIAIAAQAFABgEADIABAKQAOgBAIAIQAHAHAAAOQAAAMgHAHQgHAHgRAAQgEAMgFAHgAAMgVIABANIAAAMIgCANQALAAAEgEQAFgFAAgJQAAgKgFgFQgFgFgHAAIgCAAg");
	this.shape_356.setTransform(295.9435,208.475);

	this.shape_357 = new cjs.Shape();
	this.shape_357.graphics.f("#FFFF00").s().p("AgeAnQgGgGAAgRIAAg+IAKAAQABAAAAABQABAAAAAAQAAABAAAAQAAABgBABIAAA6QAAAMAEADQAFAGAKAAQASAAASgVIAHAJQgUAWgWAAQgRAAgIgIg");
	this.shape_357.setTransform(286.925,207.55);

	this.shape_358 = new cjs.Shape();
	this.shape_358.graphics.f("#FFFF00").s().p("AAAAhIgDgVQgBgFgFAAQgMAAgJAOQgFAIgFAOIgLgGQAUgeAag3IAKAGQADADgFABQgJAPgNAYQAIgCAGAAQAFAAADACQADADABAKIADASQABAGAGAAQAGAAAFgEQAJgJAFgZIAKADQgGAbgJAJQgJAJgMAAQgOAAgCgPg");
	this.shape_358.setTransform(276.125,207.3);

	this.shape_359 = new cjs.Shape();
	this.shape_359.graphics.f("#FFFF00").s().p("AgaA0IAAgnIgVAaIgIgHIATgWIAKgNIAAgLIgVAHIgCgKIAXgGIAAgcIAIAAQAEABgDADIAAAVIAGADQADACgEACIgFAJIAAADQAVgUALAAQAOAAgBASIgCAjQgBAIAHAAQAGAAADgDQADgFAEgIIAHAHIgJANQgGAGgHAAQgSAAABgSIACgiQABgJgGAAQgIAAgWAWIAAAvg");
	this.shape_359.setTransform(264.4,207.325);

	this.shape_360 = new cjs.Shape();
	this.shape_360.graphics.f("#FFFF00").s().p("AgHAgQgLgKABgQQAAgVARgNIgtAHIgDgLQAugDAugIIACALQgRAAgKADQgKAEgIAJQgJAJAAANQAAALAIAHQAIAJAbABIgFAKQgbgBgKgLgAARgHIAFgGIARAMIgEAEIgSgKgAAbgTIAEgFQAHADALAIIgEAGIgSgMg");
	this.shape_360.setTransform(245.2,207.725);

	this.shape_361 = new cjs.Shape();
	this.shape_361.graphics.f("#FFFF00").s().p("AgeAnQgGgGAAgRIAAg+IAKAAQABAAAAABQABAAAAAAQAAABAAAAQgBABAAABIAAA6QAAAMAEADQAFAGAKAAQASAAASgVIAHAJQgUAWgWAAQgRAAgIgIg");
	this.shape_361.setTransform(235.375,207.55);

	this.shape_362 = new cjs.Shape();
	this.shape_362.graphics.f("#FFFF00").s().p("AgPArQATgFALgLQAIgJABgLQgBgIgFgFQgDgEgHABQgMABgYAIIgGgMIAigHIAKgCQALAAAGAGQAIAIAAANQAAASgMANQgMALgSAFgAgVgpIADgMQAZAHATABIgCALQgUgBgZgGg");
	this.shape_362.setTransform(225.95,207.5);

	this.shape_363 = new cjs.Shape();
	this.shape_363.graphics.f("#FFFF00").s().p("AglArQgGgFAAgHQAAgHAHgGQAFgGANAAIAOABIgEg9IAIAAQABAAABABQABAAAAABQAAAAAAABQgBABgBAAIABAXQANABAXgEIAAAKQgRACgSABIABAaQASAEAWALIgFAKQgWgMgNgEQgBANgDAFQgIAHgMAAQgMAAgFgGgAgfAYQgDAEAAADQAAADACADQAEADAIAAQAIAAADgDQAEgFAAgKIgMgBQgJAAgFADg");
	this.shape_363.setTransform(216.85,207.475);

	this.shape_364 = new cjs.Shape();
	this.shape_364.graphics.f("#FFFF00").s().p("AgzAFIAAgJIBnAAIAAAJg");
	this.shape_364.setTransform(205.775,207.4);

	this.shape_365 = new cjs.Shape();
	this.shape_365.graphics.f("#FFFF00").s().p("AgaAzQgPgBAAgLIAAhKIAJAAQAGACgEADIAAAXQAfgDAYgJIADALQADAFgHgDQgZAGgdAEIAAAeQAAAGAGAAIA1AAIgBALgAATgbQgDgEAAgFQAAgGADgEQAEgDAGAAQAFAAAEADQAEAEAAAGQAAAFgEAEQgEAEgFAAQgGAAgEgEgAAXgrQgDADAAAEQAAADADADQACACAEAAQAEAAACgCQACgDAAgDQAAgEgCgDQgCgCgEAAQgEAAgCACg");
	this.shape_365.setTransform(194.925,206.8);

	this.shape_366 = new cjs.Shape();
	this.shape_366.graphics.f("#FFFF00").s().p("AAbAiIAAgGIhAAAIAAgKIBAAAIAAgoIhAAAIAAgLIBLAAIAABDg");
	this.shape_366.setTransform(184.6,208.025);

	this.shape_367 = new cjs.Shape();
	this.shape_367.graphics.f("#FFFF00").s().p("AgHAbQgGgNAAgOQAAgQAGgMQAFgLALgMIAFAFQgLALgEAKQgFALAAAOQAAAMAFALQAEALALAMIgFAGQgKgOgGgLg");
	this.shape_367.setTransform(177.675,207.575);

	this.shape_368 = new cjs.Shape();
	this.shape_368.graphics.f("#FFFFFF").s().p("AgRAyQAVgFANgNQAKgKAAgOQAAgJgFgGQgFgFgIABQgOACgdAJIgGgOIAngJIANgCQAMAAAIAIQAJAJAAAPQAAAVgPAPQgNANgWAGgAgZgwIADgNQAeAHAWACIgDANQgWgCgegHg");
	this.shape_368.setTransform(416.225,189.075);

	this.shape_369 = new cjs.Shape();
	this.shape_369.graphics.f("#FFFFFF").s().p("Ag8A0QAPgYANgnIgYADIgBgMIAbgBQAFgRADgSIAMAEQAGACgHADIgGAZIAOgBQAHAAADADQAGAHAAAWQABAggJAJQgFAFgHAAQgKAAgLgMIAHgKQAJAJAFAAQAAAAABAAQAAAAABgBQAAAAABAAQABgBAAAAQAFgGAAgcQAAgNgCgEQgBgCgFABIgPABQgLAngQAdgAAVgbIAJgHQAWAXAJAfIgMAFQgKgjgSgRg");
	this.shape_369.setTransform(404.55,188.8);

	this.shape_370 = new cjs.Shape();
	this.shape_370.graphics.f("#FFFFFF").s().p("AgRAeQAoAAANgNQAJgJgBgLQAAgMgJgJQgGgGgQAAQgNAAgTAGIgfANIgGgPIAfgIQAZgIAOAAQAWAAALAKQAKALAAARQAAASgKAKQgSASgqABg");
	this.shape_370.setTransform(390.6,189.375);

	this.shape_371 = new cjs.Shape();
	this.shape_371.graphics.f("#FFFFFF").s().p("AgHA+QgRAAgHgHQgFgGAAgIQgBgIAIgIQAKgKAUgKQAAgFgBgCQgCgDgHABQgLAAgXASIgJgJQAagPAJgTIgeACIgDgLIAmgCIAGgVIAJADQAGACgGACIgDAOIAkgEIACAMIgqACQgFALgGAHQAHgCAGAAQAGAAAEAEQADAEABAIIAmgNIADANQgVADgTAHIAAAZIgLAAIAAgVQgPAJgFAEQgGAGAAAGQAAAEADADQAEAEALgBIAtAAIAAALg");
	this.shape_371.setTransform(378.05,189);

	this.shape_372 = new cjs.Shape();
	this.shape_372.graphics.f("#FFFFFF").s().p("AADApQAUgGALgLQAKgLAAgNQAAgSgMgLQgLgMgYABIAJAFQAHADgHADQgIA2gNANQgHAHgIAAQgJAAgFgFQgNgNAAgUQAAgXARgRQATgSAaAAQAYAAANANQAQAQAAAUQAAAWgPAOQgJAJgTAJgAgegaQgOAPAAATQAAANAIAIQABABAAAAQABAAAAAAQABABAAAAQABAAABAAQADAAAEgEQANgNAGg1QgPADgKAKg");
	this.shape_372.setTransform(365.075,189.325);

	this.shape_373 = new cjs.Shape();
	this.shape_373.graphics.f("#FFFFFF").s().p("AgNA0QgIgIABgQIABgRIgcAAIAAgKIAdAAIADgUIgaAAIAAgLIAbAAIADgfIALACQAGABgFAEIgDAYIAUAAIAAALIgWAAIgCAUIAZAAIAAAKIgbAAIgBAOQgBAMAGAHQAFAFALAAQAOAAAFgEQAFgGAAgLQAAgIgDgLIALgCQAEAPAAAGQAAAQgIAJQgJAIgTABQgPAAgKgKg");
	this.shape_373.setTransform(352.525,188.85);

	this.shape_374 = new cjs.Shape();
	this.shape_374.graphics.f("#FFFFFF").s().p("AgzA2QAQgiAGglIgYABIgCgLIAbgBIAEgdIALACQAGACgFACIgFAWQANgBAKgDIACALIgaAEQgIAwgMAcgAAgA5QgUAAgSgKIAFgKQANAIAUAAIAYAAIAAAMgAAAgBQAYgKAcAAIABALQgfABgSAIg");
	this.shape_374.setTransform(340.35,188.825);

	this.shape_375 = new cjs.Shape();
	this.shape_375.graphics.f("#FFFFFF").s().p("AgOAZQAigBAKgLQAGgGAAgKQAAgKgHgHQgFgEgLgBQgKABgNAEIgeALIgGgLIAggKQAPgFAOAAQAOAAAJAIQAJAKAAAOQAAAPgIAJQgPAOgiABg");
	this.shape_375.setTransform(328.15,190.6);

	this.shape_376 = new cjs.Shape();
	this.shape_376.graphics.f("#FFFFFF").s().p("AgzAiQgEgJAAgdQAAgWACgXIAMADQAGACgGADQgCAVAAAQQAAAVADAJQACAKAGAAQAGAAAFgJIAFgNIALAIQgFAMgFAHQgIAJgIAAQgNAAgHgQgAAOgjIAMgHQAZAaAFAkIgPAEQgGgmgVgVg");
	this.shape_376.setTransform(316.25,189.15);

	this.shape_377 = new cjs.Shape();
	this.shape_377.graphics.f("#FFFFFF").s().p("Ag2AFQAAgYAGgiIALADQAGABgFAEQgGAgAAASQAAAVACAaIgMACQgCgdAAgUgAAZArQgZAAgQgQIAHgKQANAPAVgBIAeAAIAAAMgAgNgjQAngDAWAAIAAAMQgYgBglAEg");
	this.shape_377.setTransform(303.15,189.075);

	this.shape_378 = new cjs.Shape();
	this.shape_378.graphics.f("#FFFFFF").s().p("AgGA8QgWAAgJgIQgGgHAAgKQAAgIAGgHQAJgJAcAAIAUABIgOgOQgZACgeAAIgCgKQAcAAAXgDIgEgNQgUABgWABIgBgLQAWAAASgBQgDgKgBgNIALAAQAFABgFAEIADAPQAOgBAPgEIADALIgdAFIAHANQARgCARgFIAFAMQgOADgUACQAJALANAKIgJAJQgUgFgLAAQgWABgGAGQgDAEAAAEQAAAGADADQAEAEAUAAIAgAAIgCAMg");
	this.shape_378.setTransform(290.4,188.85);

	this.shape_379 = new cjs.Shape();
	this.shape_379.graphics.f("#FFFFFF").s().p("AgGAlQgMgMAAgSQAAgZATgPIg0AIIgDgNQA2gDA1gKIACANQgTAAgLAEQgMAEgKAKQgKALAAAPQAAANAIAJQALALAeABIgEAMQgggCgMgNg");
	this.shape_379.setTransform(268.85,189.375);

	this.shape_380 = new cjs.Shape();
	this.shape_380.graphics.f("#FFFFFF").s().p("AgOAZQAhgBALgLQAGgGAAgKQAAgKgHgHQgFgEgLgBQgKABgNAEIgfALIgFgLIAggKQAPgFAOAAQAOAAAJAIQAJAKAAAOQAAAPgIAJQgPAOgiABg");
	this.shape_380.setTransform(256.7,190.6);

	this.shape_381 = new cjs.Shape();
	this.shape_381.graphics.f("#FFFFFF").s().p("AgGA8QgWAAgJgIQgGgHAAgKQAAgIAGgHQAJgJAcAAIAUABIgOgOQgZACgeAAIgCgKQAcAAAXgDIgEgNQgUABgWABIgBgLQAWAAASgBQgDgKgBgNIALAAQAFABgFAEIADAPQAOgBAPgEIADALIgdAFIAHANQARgCARgFIAFAMQgOADgUACQAJALANAKIgJAJQgUgFgLAAQgWABgGAGQgDAEAAAEQAAAGADADQAEAEAUAAIAgAAIgCAMg");
	this.shape_381.setTransform(245.4,188.85);

	this.shape_382 = new cjs.Shape();
	this.shape_382.graphics.f("#FFFFFF").s().p("AgzAiQgEgJAAgdQAAgWACgXIALADQAHACgGADQgCAVAAAQQAAAVADAJQACAKAGAAQAGAAAFgJIAFgNIALAIQgFAMgGAHQgHAJgIAAQgOAAgGgQgAAPgjIALgHQAYAaAGAkIgOAEQgHgmgUgVg");
	this.shape_382.setTransform(223.7,189.15);

	this.shape_383 = new cjs.Shape();
	this.shape_383.graphics.f("#FFFFFF").s().p("AglA1QgFgGAAgIQAAgHAFgGQAHgHAPAAIAOAAIAAgRIgqABIAAgKIAqgBIAAgSIg0ABIAAgLIA0gBIAAgWIAJAAQAGABgFAEIAAAPIAtgCIAAAMIgtABIAAAUIAjgBIAAAKIgjABIAAATQAWAGAWAKIgGAMQgVgNgRgEQAAAOgHAHQgGAHgPAAQgLAAgHgHgAgdAhQgDADAAAEQAAADADADQAEAEAIAAQAHAAAEgEQAFgFgBgMIgMgBQgLABgEAEg");
	this.shape_383.setTransform(210.675,188.95);

	this.shape_384 = new cjs.Shape();
	this.shape_384.graphics.f("#FFFFFF").s().p("AgaAnQgIgIgCgQIAPAAQAAALAFAFQAHAHAMAAQAKAAAGgGQAFgFAAgGQAAgJgFgFQgFgFgSABIAAgLQARAAAFgFQAEgFABgFQgBgFgEgEQgFgFgKAAQgKAAgHAHQgDAEgCAIIgPAAQACgMAJgIQAJgKARAAQARAAAHAIQAIAHgBAKQAAAJgGAGQgEAEgFACQAGABAFADQAGAHAAALQAAAMgIAIQgIAJgRAAQgTAAgKgKg");
	this.shape_384.setTransform(199.6,189.175);

	this.shape_385 = new cjs.Shape();
	this.shape_385.graphics.f("#FFFFFF").s().p("AgCAHQgNgIgIABQgJgBgFAGQgGAGAAADIgMgHQAFgHAHgIQAJgHAKAAQALAAANAIQAOAIAKAAQAHAAAHgHQAEgCADgHIALAJQgGAIgHAGQgIAIgMAAQgKAAgPgJg");
	this.shape_385.setTransform(187.875,189.05);

	this.shape_386 = new cjs.Shape();
	this.shape_386.graphics.f("#FFFFFF").s().p("AgkAvIAAgLQAEgHAIgJQAKgKAYgQQAKgHAAgIQAAgFgEgEQgEgEgKAAQgKAAgFAEQgGAGAAANIgPAAQABgRAJgJQAKgJAQAAQAQAAAJAIQAHAHAAAKQAAAOgOAIIgZASQgHAGgIAKIA5AAIAAAMg");
	this.shape_386.setTransform(176.225,189.175);

	this.shape_387 = new cjs.Shape();
	this.shape_387.graphics.f("#FFFFFF").s().p("AAGA9QgbAAgLgMQgIgJAAgKQgBgKAHgGQAJgKAVAAQAUAAAEACQgOgPgFgLQgVABgWAAIgEgLIAsgBQgGgQgCgNIALAAQAFACgDADQACAKAEANQATgCANgDIADAMIgeADQAKAVAXAPIgIAJQgVgJgTAAQgSAAgGAHQgEADAAAGQAAAFAFAGQAIAHAbABIATAAIgCAMg");
	this.shape_387.setTransform(391.5,172.95);

	this.shape_388 = new cjs.Shape();
	this.shape_388.graphics.f("#FFFFFF").s().p("AgGA8QgWAAgIgIQgHgHAAgKQAAgIAGgHQAJgJAcAAIAUABIgOgOQgZACgeAAIgCgKQAcAAAYgCIgGgPQgUACgVAAIgBgLQAWABASgBQgDgLgBgMIALAAQAFABgFAEIADAQQAOgCAPgEIAEALIgeAFIAGANQASgCARgFIAFAMQgOADgUACQAJAKANALIgKAJQgTgFgLAAQgVAAgHAHQgEAEAAAEQAAAGAEADQAEAEAUAAIAgAAIgBAMg");
	this.shape_388.setTransform(380.2,172.85);

	this.shape_389 = new cjs.Shape();
	this.shape_389.graphics.f("#FFFFFF").s().p("AgyA2QgFgFAAgJQAAgPAKgKQAHgHAMgGIAAgXIgZACIgCgMQALABAQgCIAAgbIALAAQAEABgEADIAAAVQAMgCAJgEIACAMQgJADgOACIAAAWQAOgEAIAAQAXAAAMAKQAJAKAAANQAAANgHAHQgIAIgMAAQgMAAgGgGQgFgGgDgGIAJgGQACAFAFAEQAEAEAGAAQAHAAAFgFQADgEAAgIQAAgJgHgIQgHgHgQAAQgLAAgNAFIAAAdQAAAKgGAGQgGAGgKAAQgHAAgGgGgAgmAWQgHAHAAAKQAAAGACACQADADAEAAQAKAAAAgQIAAgVIgMAJgAAUgkIAJgKQASAMAJALIgIAJQgNgNgPgJg");
	this.shape_389.setTransform(367.825,173.025);

	this.shape_390 = new cjs.Shape();
	this.shape_390.graphics.f("#FFFFFF").s().p("AgyA2QgFgFAAgJQAAgPAKgKQAHgHAMgGIAAgXIgZACIgCgMQALABAQgCIAAgbIALAAQAEABgEADIAAAVQAMgCAJgEIACAMQgJADgOACIAAAWQAOgEAIAAQAXAAAMAKQAJAKAAANQAAANgHAHQgIAIgMAAQgMAAgGgGQgFgGgDgGIAJgGQACAFAFAEQAEAEAGAAQAHAAAFgFQADgEAAgIQAAgJgHgIQgHgHgQAAQgLAAgNAFIAAAdQAAAKgGAGQgGAGgKAAQgHAAgGgGgAgmAWQgHAHAAAKQAAAGACACQADADAEAAQAKAAAAgQIAAgVIgMAJgAAUgkIAJgKQASAMAJALIgIAJQgNgNgPgJg");
	this.shape_390.setTransform(354.575,173.025);

	this.shape_391 = new cjs.Shape();
	this.shape_391.graphics.f("#FFFFFF").s().p("AgjAwQgHgHAAgUIAAhJIALAAQAFABgEAEIAABEQAAANAFAFQAGAGAMAAQAUAAAWgYIAIALQgXAZgaAAQgUAAgJgJgAgHglIAGgHIAUAOIgGAHIgUgOgAADgxIAFgHIAWAOIgGAHIgVgOg");
	this.shape_391.setTransform(342.925,172.925);

	this.shape_392 = new cjs.Shape();
	this.shape_392.graphics.f("#FFFFFF").s().p("AgSA3QgGgFABgJQgBgHAGgGQAHgHANAAQAJAAAFACIAAghIAKAAQAGACgFADIAAAfQAOAEAPAIIgHAKQgMgHgKgDQgBALgGAGQgGAGgMAAQgOAAgGgGgAgKAiQgCADAAAEQAAAEACACQADADAIAAQAHAAAEgDQAEgFAAgJQgHgCgHAAQgIAAgEADgAg4AeQARgeAIgXIgWABIgCgLIAbgBIAHgaIAKADQAFACgFACIgFASQAJgBAJgDIADALQgPAEgKAAQgIAbgRAhgAAQgcIAEgLIAlANIgFAMQgXgKgNgEg");
	this.shape_392.setTransform(330.75,172.925);

	this.shape_393 = new cjs.Shape();
	this.shape_393.graphics.f("#FFFFFF").s().p("AgyA2QgFgFAAgJQAAgPAKgKQAHgHAMgGIAAgXIgZACIgCgMQALABAQgCIAAgbIALAAQAEABgEADIAAAVQAMgCAJgEIACAMQgJADgOACIAAAWQAOgEAIAAQAXAAAMAKQAJAKAAANQAAANgHAHQgIAIgMAAQgMAAgGgGQgFgGgDgGIAJgGQACAFAFAEQAEAEAGAAQAHAAAFgFQADgEAAgIQAAgJgHgIQgHgHgQAAQgLAAgNAFIAAAdQAAAKgGAGQgGAGgKAAQgHAAgGgGgAgmAWQgHAHAAAKQAAAGACACQADADAEAAQAKAAAAgQIAAgVIgMAJgAAUgkIAJgKQASAMAJALIgIAJQgNgNgPgJg");
	this.shape_393.setTransform(317.975,173.025);

	this.shape_394 = new cjs.Shape();
	this.shape_394.graphics.f("#FFFFFF").s().p("AgMAzQAkgSAAgiQAAgmgCgUIAKAAQAGABgEAEQABARAAAkQAAAogmAVgAgfAQQgDgEAAgcQAAgWACgRIAMAAQAEABgEACQgDANAAAXQAAAXACAAIAFgCQAEgDAIgLIAHAIQgIAKgHAHQgFADgGAAQgEAAgEgDg");
	this.shape_394.setTransform(305.9464,173.2);

	this.shape_395 = new cjs.Shape();
	this.shape_395.graphics.f("#FFFFFF").s().p("AgyA2QAPgiAFglIgXABIgDgLIAcgBIAEgdIALACQAGACgFACIgFAWQANgBAJgDIACALIgZAEQgJAwgMAcgAAgA5QgVAAgRgKIAFgKQANAIAUAAIAZAAIAAAMgAAAgBQAYgKAbAAIACALQgfABgSAIg");
	this.shape_395.setTransform(294.2,172.825);

	this.shape_396 = new cjs.Shape();
	this.shape_396.graphics.f("#FFFFFF").s().p("AgOAYQAhAAALgLQAGgGAAgLQAAgIgHgJQgFgDgLAAQgKAAgNADIgfAMIgFgMIAggJQAPgFAOAAQAOAAAJAIQAJAKAAANQAAAQgIAJQgPAOgiABg");
	this.shape_396.setTransform(282,174.6);

	this.shape_397 = new cjs.Shape();
	this.shape_397.graphics.f("#FFFFFF").s().p("AgoA1QgLgLAAgRQAAgZATgcIgZAGIgCgOQAZgCAOgHIAIALQgEABgDADQgUAeAAAVQAAAPAIAIQAGAGANAAQAMAAAGgGQALgLgBgeQAAgZgDgRIANgBQABANAEANQAHARATAVIgKAJQgJgLgLgWIABAKQAAAfgNAMQgKAKgSAAQgRAAgKgKgAAigkQgEgEAAgHQAAgGAEgEQAFgFAHAAQAGAAAFAFQADAEAAAGQAAAHgDAEQgFAFgGAAQgHAAgFgFgAAmg2QgCADAAAEQAAAFACADQADACAFAAQADAAADgCQADgDAAgFQAAgEgDgDQgDgCgDAAQgFAAgDACg");
	this.shape_397.setTransform(270.1,172.575);

	this.shape_398 = new cjs.Shape();
	this.shape_398.graphics.f("#FFFFFF").s().p("AgSgGIAJgKQAQAKAMAMIgKAMQgMgPgPgJg");
	this.shape_398.setTransform(257.075,177.6);

	this.shape_399 = new cjs.Shape();
	this.shape_399.graphics.f("#FFFFFF").s().p("AgLA5QgSAAgHgHQgHgHAAgKQAAgLAIgJQAHgHAPgIQgDgIAAgKIgDgkIAMAAQAGABgFAEIABAaQABALADAIQAOgHAagIIAFAPQgzAIgRASQgGAGAAAGQAAAFAEAEQAEAEAMAAIAzAAIAAAMg");
	this.shape_399.setTransform(248.725,172.8);

	this.shape_400 = new cjs.Shape();
	this.shape_400.graphics.f("#FFFFFF").s().p("AgjAtQgHgGAAgVIAAhIIALAAQAFABgEAEIAABDQAAAOAFAFQAGAGAMAAQAUAAAWgYIAIALQgXAZgaAAQgUAAgJgKg");
	this.shape_400.setTransform(238.275,173.15);

	this.shape_401 = new cjs.Shape();
	this.shape_401.graphics.f("#FFFFFF").s().p("AgRAyQAVgFANgNQAKgKAAgOQAAgJgFgGQgFgFgIABQgOACgdAJIgGgOIAngJIANgCQAMAAAIAIQAJAJAAAPQAAAVgPAPQgNANgWAGgAgZgwIADgNQAeAHAWACIgDANQgWgCgegHg");
	this.shape_401.setTransform(227.275,173.075);

	this.shape_402 = new cjs.Shape();
	this.shape_402.graphics.f("#FFFFFF").s().p("AgsAyQgGgGAAgIQAAgIAHgHQAHgHAPAAIAQABIgEhHIAKAAQAFABgEADIABAbQAPABAagEIAAALQgTADgVABIABAeQAVAFAZANIgGALQgZgOgPgEQgBAPgFAGQgIAIgPAAQgNAAgHgHgAgkAcQgDAEAAAEQAAAEACADQAEADAJAAQAJAAAEgDQAFgGAAgLIgOgCQgLAAgFAEg");
	this.shape_402.setTransform(216.625,173.075);

	this.shape_403 = new cjs.Shape();
	this.shape_403.graphics.f("#FFFFFF").s().p("Ag/A4QAQgZAMgmIgXADIgBgNIAbgBQAFgRADgSIAMAEQAGADgHACIgHAZIAOgBQAHAAAEADQAGAHAAAWQAAAggJAJQgEAFgIAAQgKAAgKgMIAHgJQAIAIAFAAQABAAAAAAQABAAAAAAQABAAAAgBQABAAABgBQAFgGAAgbQAAgOgDgEQgBgBgFAAIgOABQgMAngPAdgAASgYIAJgHQAXAXAJAfIgNAFQgKgigSgSgAAYgoIAHgHQAKAGAMAKIgIAHQgMgLgJgFgAAjg1IAHgGQAKAFALAKIgGAHIgWgQg");
	this.shape_403.setTransform(203.75,172.475);

	this.shape_404 = new cjs.Shape();
	this.shape_404.graphics.f("#FFFFFF").s().p("AgSAtQAoAAAKgKQAHgGAAgJQAAgKgGgGQgGgFgOAAQghAAgTAcIgKgKQAkghAPgbIgjAFIgEgMQAUAAAbgEIADgCIAHAHQAFAEgHABIgcAlQAPgEAKAAQARAAAKAKQAIAHAAAOQAAAOgJAJQgNANgoABg");
	this.shape_404.setTransform(190.425,173.05);

	this.shape_405 = new cjs.Shape();
	this.shape_405.graphics.f("#FFFFFF").s().p("AgzAiQgEgJAAgdQAAgXACgWIALADQAHACgGADQgCAVAAAQQAAAWADAIQACAKAGAAQAGAAAEgJIAGgNIALAIQgFAMgGAHQgHAJgIAAQgOAAgGgQgAAPgjIALgGQAYAZAGAkIgOAEQgHgmgUgVg");
	this.shape_405.setTransform(178.15,173.15);

	this.shape_406 = new cjs.Shape();
	this.shape_406.graphics.f("#FF0066").s().p("AgwA+QgKgJAAgcIAAhjIAQAAQAHACgGAFIAABcQAAATAHAGQAIAJAQAAQAcAAAegiIALAPQggAjgkAAQgaAAgNgNg");
	this.shape_406.setTransform(271.8,154.7);

	this.shape_407 = new cjs.Shape();
	this.shape_407.graphics.f("#FF0066").s().p("AgYBEQAegHARgRQAOgOAAgUQAAgMgIgIQgGgGgLAAQgUADgmAMIgIgTQAcgFAYgGQAMgDAHAAQAQAAAKALQAMALAAAVQAAAdgUAVQgSARgdAJgAgihBIAEgSQApAJAdADIgDASQgegDgpgJg");
	this.shape_407.setTransform(256.875,154.6);

	this.shape_408 = new cjs.Shape();
	this.shape_408.graphics.f("#FF0066").s().p("Ag8BEQgIgIAAgLQAAgLAKgKQAIgJAVAAIAVACIgFhhIANAAQAIABgGAEIACAlQATABAlgFIAAAPQgaAEgdAAIABAqQAdAGAiATIgIAPQghgTgWgFQAAATgIAIQgLALgUAAQgSAAgJgJgAgxAnQgFAFAAAFQAAAFAEAEQAFAFANAAQALAAAGgFQAHgHAAgQQgLgDgJABQgPgBgGAHg");
	this.shape_408.setTransform(242.45,154.6);

	this.shape_409 = new cjs.Shape();
	this.shape_409.graphics.f("#FF0066").s().p("AhWBMQAWgiARg0IghAEIgBgRIAlgCQAHgXAEgYIAQAGQAJADgKADIgIAiQAIgCAKAAQAJAAAGAFQAIAJABAeQAAArgOANQgFAHgLAAQgOAAgOgQIAKgNQAMAMAGAAQAEAAACgDQAIgIAAgmQAAgTgEgFQgCgCgHAAIgSABQgQA2gWAogAAYggIANgKQAfAfALArIgQAHQgOgwgZgXgAAhg3IAJgJQAOAIAQANIgKAKQgRgOgMgIgAAwhIIAJgJQANAIARANIgJAJQgRgNgNgIg");
	this.shape_409.setTransform(224.95,153.775);

	this.shape_410 = new cjs.Shape();
	this.shape_410.graphics.f("#FF0066").s().p("AhGAvQgFgNAAgoQAAgeADgfIAQAEQAIACgHAFQgDAcAAAWQAAAdADANQAEANAHAAQAIAAAHgMIAHgSIAOALQgGAQgHAKQgLAMgLAAQgSAAgJgVgAAUgwIAPgJQAiAkAHAwIgUAFQgJgzgbgdg");
	this.shape_410.setTransform(193.65,154.7);

	this.shape_411 = new cjs.Shape();
	this.shape_411.graphics.f("#FF0066").s().p("AgiBKQAkgVAAgYQgIAFgKABQgMAAgHgHQgJgJAAgLQAAgLAJgJQAJgJANAAQAJAAAIADIAAgRIhRAFIgDgPIBUgEIAAgjIANAAQAIACgHAEIAAAcIA/gEIAAAPIg/AEIAAAcQADAMAAAQQAAAmgpAagAgYgDQgFAEAAAHQAAAGAEAFQAEADAIAAQAIAAAFgFQAEgEAAgIQAAgFgEgFQgEgDgHAAQgIAAgFAFg");
	this.shape_411.setTransform(175.175,154.55);

	this.shape_412 = new cjs.Shape();
	this.shape_412.graphics.f("#FF0066").s().p("AgYBEQAegHARgRQAOgOAAgUQAAgMgIgIQgGgGgLAAQgUADgmAMIgIgTQAcgFAYgGQAMgDAHAAQAQAAAKALQAMALAAAVQAAAdgUAVQgSARgdAJgAgihBIAEgSQApAJAdADIgDASQgegDgpgJg");
	this.shape_412.setTransform(159.225,154.6);

	this.text_1 = new cjs.Text("あか・き・みどり・きみどり・ピンク・みずいろ・むらさき　\nなどのあかるいいろ　\n\nA ４～やつぎりのはんぶんくらいのおおきさ　　\nすきないろを　１まいえらんでつかう", "14px 'MS PGothic'", "#FFFFFF");
	this.text_1.lineHeight = 16;
	this.text_1.parent = this;
	this.text_1.setTransform(162.6,47.6);

	this.shape_413 = new cjs.Shape();
	this.shape_413.graphics.f("#FFFF00").s().p("AhjCAQgagbAAgqQAAg7AthIIg8AOIgGggQA+gEAkgSIARAbQgLADgFAHQgxBKAAAzQAAAlAUATQAPAPAfAAQAeAAAPgQQAZgZAAhLQAAg/gKgnIAigEQABAfAMAiQAQApAtAzIgYAXQgWgbgbg1IABAZQAABJgdAdQgZAZgsAAQgrAAgYgXgABChsIAOgQQAZANAWATIgNAQQgagVgWgLgABWiHIAOgPQAZANAWASIgNARQgagWgWgLg");
	this.shape_413.setTransform(106.275,25.65);

	this.shape_414 = new cjs.Shape();
	this.shape_414.graphics.f("#FFFF00").s().p("AgBBdIgJg5QgDgQgQAAQghAAgYAoQgPAYgOAlIgfgQQA3hVBLicIAdAQQAJAKgNABQgbApgnBHQAXgJARAAQAQAAAIAJQAKAJACAcIAIAyQADASASAAQASAAAMgMQAZgaAOhJIAeAOQgSBLgXAYQgbAbghAAQgpAAgGgsg");
	this.shape_414.setTransform(73.025,26.175);

	this.shape_415 = new cjs.Shape();
	this.shape_415.graphics.f("#FFFF00").s().p("AgaBwQARgVAJgZQgcgOgRghIAUgQQAPAfAQAIQAEgSAAgPIAAgfIgDgkQgZAIgWAWQgqApAAAwQAAAKAEANIgZAHQgUhXAWhfIAbAFQAKAFgNADQgKAuAAAcQARgbAQgRQAagaAhgIIgDgqIAYAAQAMADgKAHIADAdQAngCAYAYQATAUAAAmQAAAjgTAUQgWAVguABQgMAggSAWgAAig9IACAkIAAAkIgFAkQAdACAOgNQANgOAAgbQAAgdgNgOQgOgNgVAAIgFAAg");
	this.shape_415.setTransform(41.6544,29.55);

	this.shape_416 = new cjs.Shape();
	this.shape_416.graphics.f("#FFFF00").s().p("AhYB0QgQgRgBgxIAAixIAcAAQAMADgJAIIAACmQAAAhAMAMQAPAPAdAAQAzAAA0g7IAVAZQg6A/hBAAQgwAAgXgXgAgShbIANgRQAaAPAZASIgNARIgzghgAAIh4IAMgSIA0AhIgNASIgzghg");
	this.shape_416.setTransform(16.15,26.375);

	this.shape_417 = new cjs.Shape();
	this.shape_417.graphics.f("#FFFF00").s().p("AgvBmQAygeAAggQgMAHgNAAQgRAAgJgJQgMgMAAgQQAAgPAMgMQAMgMASAAQANAAAKADIAAgWIhvAHIgEgWIBzgFIAAgvIASAAQALACgJAGIAAAmIBWgGIAAAVIhWAFIAAAmQAEARAAAXQgBA0g4AjgAgigFQgGAFAAAKQAAAKAFAFQAFAFALAAQAMAAAHgHQAFgGAAgKQAAgIgFgGQgFgFgLAAQgLAAgHAHg");
	this.shape_417.setTransform(401.625,32.275);

	this.shape_418 = new cjs.Shape();
	this.shape_418.graphics.f("#FFFF00").s().p("AhGBiQgJgJAAgRQAAgOAKgKQANgNAcAAIAZABIAAggIhNACIAAgTIBNgCIAAgjIhgADIAAgVIBggDIAAgnIARAAQALACgJAGIAAAdIBUgDIAAAUIhUADIAAAlIBCgCIAAATIhCACIAAAlQAqAJAoATIgMAXQglgYghgIQAAAbgNANQgLAMgcAAQgVAAgNgNgAg3A9QgFAFAAAIQAAAHAFAFQAHAHAQAAQAMAAAIgIQAJgKgBgUQgLgCgLAAQgVAAgIAIg");
	this.shape_418.setTransform(377.725,32.075);

	this.shape_419 = new cjs.Shape();
	this.shape_419.graphics.f("#FFFF00").s().p("AgYBeQBDghAAhBQAAhFgEglIAVAAQALABgJAHQADAgAABDQAABLhHAngAg6AeQgHgHAAg1QAAgpAEghIAWAAQAIADgIAEQgFAYAAArQAAArAEAAQADAAAFgEQAHgHARgUIAOAPQgQAVgPALQgJAHgLAAQgHAAgGgGg");
	this.shape_419.setTransform(356.5025,32.575);

	this.shape_420 = new cjs.Shape();
	this.shape_420.graphics.f("#FFFF00").s().p("AgsAaQgPgOAAgKQAAgKALgKQBBg+ATgfIASAOQAJAKgOgCQgPAWhAA9QgEAEAAACQAAAGAEADQA4AtAiAoIgSASQgjgqgzgsg");
	this.shape_420.setTransform(339.275,31.975);

	this.shape_421 = new cjs.Shape();
	this.shape_421.graphics.f("#FFFF00").s().p("AggA4QBLgBAYgYQAPgPAAgWQAAgXgQgQQgMgMgfAAQgYAAgiAMQgbAJgfAOIgMgaIA5gRQAxgOAaAAQAoAAATATQAUAUAAAgQAAAigTASQgiAjhPABg");
	this.shape_421.setTransform(318.675,32.875);

	this.shape_422 = new cjs.Shape();
	this.shape_422.graphics.f("#FFFF00").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQANgNQAVgUAmgRQgBgLgDgEQgEgEgNAAQgUAAgqAkIgRgSQAvgcARgkIg4AFIgFgVIBGgDQAFgMAHgcIASAFQAKAEgKAEIgIAaQAkgDAhgFIAEAVIhPAGQgKAVgLAMQANgEALAAQANAAAHAIQAHAGAAAPIBGgWIAHAXQgoAGgjAOIAAAsIgUAAIAAgkQgdAOgJAJQgLALAAALQAAAHAFAGQAHAHAVAAIBVAAIAAATg");
	this.shape_422.setTransform(295.4,32.175);

	this.shape_423 = new cjs.Shape();
	this.shape_423.graphics.f("#FFFF00").s().p("AhIBvIAAjKIAUAAQAMABgJAHIAABAQAxAOAzAXIgNAYQg0gcgjgJIAABqgAABhRIAOgKQARANASAVIgOAKQgRgVgSgNgAAbhjIANgLQARANAQAVIgMAKQgOgRgUgQg");
	this.shape_423.setTransform(276.45,31.375);

	this.shape_424 = new cjs.Shape();
	this.shape_424.graphics.f("#FFFF00").s().p("AhwALIAAgVIDhAAIAAAVg");
	this.shape_424.setTransform(253.575,32.1);

	this.shape_425 = new cjs.Shape();
	this.shape_425.graphics.f("#FFFF00").s().p("AhSA8IAAgUIBIAAIAAhPIg5AAIAAgUICFAAIAAAUIg5AAIAABPIBKAAIAAAUg");
	this.shape_425.setTransform(231.225,34.6);

	this.shape_426 = new cjs.Shape();
	this.shape_426.graphics.f("#FFFF00").s().p("AhCBkIgOgWQBtgZA4hZIATASQg0BShsAjQgBAGgDAAQgCAAgEgFgAhngXIAQgVQAZANAaATIgQAUQgegVgVgKgAhIhTIANgVQAcAPAYARIgOAWQgcgUgXgNg");
	this.shape_426.setTransform(209.975,32.1755);

	this.shape_427 = new cjs.Shape();
	this.shape_427.graphics.f("#FFFF00").s().p("AhVBcQB+geAGhpIiXAAIAAgWICVAAIAbATQgFB6iFAmgAA4hAQgIgIAAgMQAAgMAIgJQAJgIAMAAQAMAAAIAIQAIAJAAAMQAAAMgIAIQgIAIgMAAQgMAAgJgIgABAhhQgGAFAAAIQAAAIAGAFQAFAFAIAAQAIAAAFgFQAFgFAAgIQAAgIgFgFQgFgFgIAAQgIAAgFAFg");
	this.shape_427.setTransform(187.275,30.775);

	this.shape_428 = new cjs.Shape();
	this.shape_428.graphics.f("#FFFF00").s().p("AhaBZIgJgbQCDgDAuhoIAWAPQg2Bvh+AGQgDAHgDAAQgCAAgCgFgAhehIIARgVQAVANAhAfIgUATQgbgZgYgRg");
	this.shape_428.setTransform(164.175,32.8521);

	this.shape_429 = new cjs.Shape();
	this.shape_429.graphics.f("#FFFF00").s().p("AgwBTQBigZAMhQIiaAAIAAgXICbAAIAJgDIASALQAGAFgIAFQgQBkhmAfgAhJhQIAAgXICLAAIAAAXg");
	this.shape_429.setTransform(142.4786,33.325);

	this.shape_430 = new cjs.Shape();
	this.shape_430.graphics.f("#FFFF00").s().p("AgQBFQgXgWAAgiQAAgvAmgbIhiAOIgGgXQBkgHBjgSIAEAXQgjABgVAGQgWAJgTATQgTATAAAeQAAAYAQAPQATAVA6ACIgIAWQg8gDgXgYgAAlgSIAKgMIAnAaIgKALQgXgPgQgKgAA6gqIAKgMQAOAIAYARIgKANQgYgSgOgIg");
	this.shape_430.setTransform(352.325,32.85);

	this.shape_431 = new cjs.Shape();
	this.shape_431.graphics.f("#FFFF00").s().p("AAABHIgHgsQgCgLgNAAQgZAAgSAeQgMASgLAcIgXgLQAqhCA5h3IAWANQAHAGgKACQgVAfgdA2QARgGANAAQANAAAGAGQAHAHACAVIAGAnQACANAOAAQANAAAKgJQATgTALg4IAWAKQgNA6gSASQgUAVgaAAQgfAAgEgig");
	this.shape_431.setTransform(327.625,31.9);

	this.shape_432 = new cjs.Shape();
	this.shape_432.graphics.f("#FFFF00").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdAAAWgDIAHg2IAVAEQALADgJAFIgIAoQAXgCASgGIAEAVIgwAIQgQBagWA0gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgDQAsgSAzAAIAEAVQg7ABgiAPg");
	this.shape_432.setTransform(303.025,31.85);

	this.shape_433 = new cjs.Shape();
	this.shape_433.graphics.f("#FFFF00").s().p("AAABHIgHgsQgCgLgNAAQgZAAgSAeQgMASgLAcIgXgLQAqhCA5h3IAWANQAHAGgKACQgVAfgdA2QARgGANAAQANAAAGAGQAHAHACAVIAGAnQACANAOAAQANAAAKgJQATgTALg4IAWAKQgNA6gSASQgUAVgaAAQgfAAgEgig");
	this.shape_433.setTransform(278.675,31.9);

	this.shape_434 = new cjs.Shape();
	this.shape_434.graphics.f("#FFFF00").s().p("AhwBiQAdguAWhJIgrAGIgCgWQASgBAggDQAKgfAGghIAVAIQAMAFgNAEIgMAtQAMgBANAAQANgBAHAIQANALAAArQAAA6gSARQgJALgNgBQgTABgUgXIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAKQgThCgiggg");
	this.shape_434.setTransform(253.325,31.8);

	this.shape_435 = new cjs.Shape();
	this.shape_435.graphics.f("#FFFF00").s().p("AggBeQgKgLAAgQQAAgOAIgJQAMgMAXABQAOAAANACQACgigCgjIhKAGIAAgVIBIgFQgBgcgDgXIAVAAQALADgJAFIACAqIA3gDIAAAWIg1ABQACAmgCAnQAfALAcAUIgMATQgVgQgagMQAAASgLAMQgMALgYABQgWgBgMgLgAgSA5QgFAFAAAFQAAAIAEAEQAHAIANAAQAPAAAGgIQAHgIgBgPQgRgFgKAAQgNAAgGAGgAhrAiQAAhQAMgzIAWAFQAHACgIAFQgLAjAABUQAAAnAFAYIgXADQgEgcAAgmg");
	this.shape_435.setTransform(228.025,32.1);

	this.shape_436 = new cjs.Shape();
	this.shape_436.graphics.f("#FFFF00").s().p("AAIBbQAfgeALgrQgkgOgkgEQgcA6gIAJQgMANgRAAQgMAAgIgJQgKgJAAgSQAAgVAVgVQAXgVAlAAIAXg7Ig6ANIgJgUQAigEAegIIANgFIAQAOQAKAGgMADQgMAXgPAmQAgAEAlAMQABgZgBgjIATAEQAMADgKAFQAAAigCAUQAUAHAZAOIgKAUQgVgNgRgHQgLAtgdAggAhRANQgQARAAAOQAAAGAEAEQADADAGAAQAJAAAIgLQAFgJATglQgYAAgOANg");
	this.shape_436.setTransform(201.3,32.7);

	this.shape_437 = new cjs.Shape();
	this.shape_437.graphics.f("#FFFF00").s().p("AhDBVQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRg");
	this.shape_437.setTransform(163.825,32.45);

	this.shape_438 = new cjs.Shape();
	this.shape_438.graphics.f("#FFFF00").s().p("AghBcQApgJAXgXQATgUAAgaQAAgRgKgKQgJgKgOABQgcAEg0ARIgMgbQAngHAigIQAQgEAJAAQAWAAAPAOQAQARAAAdQAAAogcAbQgYAYgpAMgAgvhaIAGgZQA4ANAoAEIgFAZQgogEg5gNg");
	this.shape_438.setTransform(400.625,32.325);

	this.shape_439 = new cjs.Shape();
	this.shape_439.graphics.f("#FFFF00").s().p("AhDBPQgKgLAAgNQAAgMAKgKQAMgMAVAAQALAAALACQgBg2gEg4IARAAQALACgIAGIACAqQAigBAcgFIAAAQQghAGgdAAIABAvQArAMAeAQIgKASQgkgSgbgJQgCAUgJAKQgNANgWAAQgTAAgIgJgAg3AsQgFAFgBAGQABAPAWABQAMAAAGgHQAIgGAAgRQgNgDgJAAQgQAAgFAGg");
	this.shape_439.setTransform(382.75,34.6);

	this.shape_440 = new cjs.Shape();
	this.shape_440.graphics.f("#FFFF00").s().p("AgsAaQgPgOAAgKQAAgKALgKQBBg+ATgfIASAOQAJAKgOgCQgPAWhAA9QgEAEAAACQAAAGAEADQA4AtAiAoIgSASQgjgqgzgsg");
	this.shape_440.setTransform(245.525,31.975);

	this.shape_441 = new cjs.Shape();
	this.shape_441.graphics.f("#FFFF00").s().p("AgRBXQgPgPAAgVQAAgaAPgPQAIgIALgHQg2AGgtAIIgGgVIAqgGQAcgUAvguQghAGglADIgEgWQBFgDATgHIAKgEIASATQAGAGgKACIhRBAQA+gJBHgGIAAAWIgnADQgoADgXAWQgLAMAAATQAAAOAJAJQAOAPAxABIgJAbQg0gEgTgVg");
	this.shape_441.setTransform(225.675,32.725);

	this.shape_442 = new cjs.Shape();
	this.shape_442.graphics.f("#FFFF00").s().p("AgcAtQBAgBAUgTQALgMAAgUQAAgSgOgNQgIgJgVABQgTgBgZAJQgYAHggANIgKgUIA6gTQAdgJAbAAQAaAAAQAQQARARAAAaQAAAdgPAPQgbAchBACg");
	this.shape_442.setTransform(202.95,35.15);

	this.shape_443 = new cjs.Shape();
	this.shape_443.graphics.f("#FFFF00").s().p("AAMBwQgzAAgWgVQgPgQAAgTQAAgTALgLQASgTAnAAQAmAAAFAEQgYgdgJgVQgpADgoAAIgGgVQAxAAAfgCQgKgcgFgYIAWAAQAJACgHAGQAEATAIAXQAkgDAZgGIAGAXQgeAEgdACQAVAmApAcIgPASQgmgRgjAAQgiAAgMANQgHAGAAALQAAAKAJAJQAOAPA1AAIAjAAIgFAWg");
	this.shape_443.setTransform(183.05,32.075);

	this.shape_444 = new cjs.Shape();
	this.shape_444.graphics.f("#FFFF00").s().p("AgNBzQggAAgNgNQgLgKAAgQQAAgQANgNQAVgUAmgRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgSgSQAwgcASgkIg5AFIgEgVIBFgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAjgDAigFIADAVIhOAGQgKAVgLAMQANgEALAAQANAAAHAIQAHAGABAPIBFgWIAGAXQgnAGgjAOIAAAsIgTAAIAAgkQgeAOgKAJQgKALgBALQAAAHAHAGQAGAHAVAAIBUAAIAAATg");
	this.shape_444.setTransform(286.55,32.175);

	this.shape_445 = new cjs.Shape();
	this.shape_445.graphics.f("#FFFF00").s().p("AgYBeQBDghAAhBQAAhFgEglIAVAAQALABgJAHQADAgAABDQAABLhHAngAg6AeQgHgHAAg1QAAgpAEghIAWAAQAIADgIAEQgFAYAAArQAAArAEAAQADAAAFgEQAHgHARgUIAOAPQgQAVgPALQgJAHgLAAQgHAAgGgGg");
	this.shape_445.setTransform(265.8525,32.575);

	this.shape_446 = new cjs.Shape();
	this.shape_446.graphics.f("#FFFF00").s().p("AgFB2Qg1AAgVgWQgPgPAAgTQAAgUALgLQASgSAnAAQAlAAAGAEQgXgdgJgVQgqACgoABIgHgVQAyAAAfgCQgKgdgFgXIAXAAQAJABgHAHQAEASAIAYQAjgDAZgGIAFAXQgdADgdACQAUAmAqAdIgPASQgmgRgjgBQgiAAgNANQgGAHAAALQAAAKAJAJQAOAOA0AAIAkAAIgFAXgAAshPIAJgPQAQAKAVAPIgJAOQgVgPgQgJgAA6hnIAJgOQAQAKAWAOIgJAPQgWgPgQgKg");
	this.shape_446.setTransform(245.125,31.5);

	this.shape_447 = new cjs.Shape();
	this.shape_447.graphics.f("#FFFF00").s().p("Ag3BrQA0geAAggQgNAHgNAAQgRAAgJgJQgMgMAAgQQAAgPAMgMQAMgMASAAQANgBALADIAAgVIhxAHIgEgWIB1gFIAAgwIASAAQAKADgJAFIAAAnIBWgGIAAAVIhWAFIAAAmQAEAPAAAZQAAA0g5AjgAgpAAQgGAFAAAKQAAAKAFAEQAFAFALABQAMgBAGgGQAHgHAAgJQAAgJgHgFQgEgFgLAAQgLAAgHAHgAAshhIAKgMQARAJARAOIgLAMQgPgMgSgLgABKhrIALgNQARAMAQAMIgLALQgOgKgTgMg");
	this.shape_447.setTransform(177.45,31.8);

	this.shape_448 = new cjs.Shape();
	this.shape_448.graphics.f("#FFFF00").s().p("AhGBiQgJgJAAgRQAAgOAKgKQANgNAcAAIAZABIAAggIhNACIAAgTIBNgCIAAgjIhgADIAAgVIBggDIAAgnIARAAQALACgJAGIAAAdIBUgDIAAAUIhUADIAAAlIBCgCIAAATIhCACIAAAlQAqAJAoATIgMAXQglgYghgIQAAAbgNANQgLAMgcAAQgVAAgNgNgAg3A9QgFAFAAAIQAAAHAFAFQAHAHAQAAQAMAAAIgIQAJgKgBgUQgLgCgLAAQgVAAgIAIg");
	this.shape_448.setTransform(152.825,32.075);

	this.shape_449 = new cjs.Shape();
	this.shape_449.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgMAAgUQAAgPALgMQARgQA1gBQATAAASAEQgPgQgKgNQgwAFg4AAIgDgUQA0AAAsgFQgGgMgEgNQgmAEgoAAIgCgVQAqABAhgDQgFgTgDgWIAWAAQAKACgKAFIAFAfQAagDAcgHIAHAUIg2AJQADAMAJAOQAggGAfgJIAJAWQgZAGglAFQAQATAZASIgSASQgkgJgVAAQgpAAgMANQgGAHAAAIQAAAKAFAGQAJAJAlAAIA9AAIgEAVg");
	this.shape_449.setTransform(356.75,31.9);

	this.shape_450 = new cjs.Shape();
	this.shape_450.graphics.f("#FFFF00").s().p("AhdBkQgLgKABgPQgBgcATgTQAOgOAVgLIAAgrQgZADgVAAIgEgVQAWABAcgDIAAgzIAUAAQAJACgJAGIAAAoQAXgEARgIIAFAWQgSAGgbAEIAAAoQAbgHAQAAQArAAAVAUQASARAAAaQAAAXgNAMQgPAPgXAAQgVAAgMgLQgKgKgFgLIARgMQAEAJAIAIQAHAHAMAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgOgNgdAAQgVAAgZAIIAAA2QABATgLALQgMAMgRAAQgNAAgLgMgAhHApQgNAOAAASQAAAKADAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAmhEIAPgSQAhAWASAVIgQAQQgYgYgagRg");
	this.shape_450.setTransform(333.8,32.225);

	this.shape_451 = new cjs.Shape();
	this.shape_451.graphics.f("#FFFF00").s().p("AhlAJQAAgsALhAIAUAGQAMACgLAHQgKA7AAAiQAAAoAEAwIgXACQgDg0AAgmgAAuBQQguABgggfIANgSQAbAbAmgBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgBhFAGg");
	this.shape_451.setTransform(309.45,32.3);

	this.shape_452 = new cjs.Shape();
	this.shape_452.graphics.f("#FFFF00").s().p("AgMBFQgXgWAAgiQAAgvAlgbIhhAOIgGgXQBkgHBjgSIAEAXQgjABgVAGQgWAJgTATQgTATAAAeQAAAYAPAPQAUAVA6ACIgIAWQg8gDgXgYg");
	this.shape_452.setTransform(284.975,32.85);

	this.shape_453 = new cjs.Shape();
	this.shape_453.graphics.f("#FFFF00").s().p("AgNBzQggAAgNgNQgLgKAAgQQAAgQANgNQAUgUAngRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgSgSQAwgcASgkIg5AFIgEgVIBFgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAkgDAhgFIADAVIhOAGQgKAVgKAMQAMgEALAAQAMAAAJAIQAFAGACAPIBEgWIAHAXQgnAGgjAOIAAAsIgTAAIAAgkQgeAOgKAJQgKALgBALQAAAHAHAGQAGAHAVAAIBUAAIAAATg");
	this.shape_453.setTransform(220.75,32.175);

	this.shape_454 = new cjs.Shape();
	this.shape_454.graphics.f("#FFFF00").s().p("AAIBbQAfgeAKgrQgjgOgkgEQgbA6gKAJQgLANgRAAQgMAAgIgJQgJgJAAgSQAAgVAUgVQAWgVAmAAIAWg7Ig4ANIgJgUQAhgEAfgIIALgFIAQAOQALAGgLADQgNAXgOAmQAfAEAlAMQACgZgBgjIATAEQALADgJAFQgBAigBAUQATAHAaAOIgLAUQgVgNgSgHQgJAtgeAggAhQANQgRARAAAOQAAAGAEAEQADADAGAAQAJAAAHgLQAHgJASglQgXAAgOANg");
	this.shape_454.setTransform(196.85,32.7);

	this.shape_455 = new cjs.Shape();
	this.shape_455.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQANAEgMAGQgEAmAAAeQAAApAFASQAGAQAJAAQALAAAJgPIAKgZIAVAOQgKAYgKAMQgPARgOAAQgZAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgLhGgmgng");
	this.shape_455.setTransform(145.75,32.45);

	this.shape_456 = new cjs.Shape();
	this.shape_456.graphics.f("#FFFF00").s().p("AgjBUQBMABATgUQALgKAAgSQAAgTgKgKQgLgLgaAAQg+AAgkA1IgRgRQBChAAcgwIhCAJIgHgYQAkAAA0gHIAHgDIALALQAKAKgMACIg1BEQAdgIARAAQAhAAASARQAOAOAAAbQAAAagPARQgZAYhMABg");
	this.shape_456.setTransform(122,32.25);

	this.shape_457 = new cjs.Shape();
	this.shape_457.graphics.f("#FFFF00").s().p("AhdBkQgKgKAAgPQgBgcATgTQAOgOAVgLIAAgrQgZADgWAAIgCgVQAVABAcgDIAAgzIAVAAQAHACgHAGIAAAoQAWgEARgIIAFAWQgSAGgaAEIAAAoQAagHAQAAQArAAAVAUQASARAAAaQAAAXgNAMQgPAPgXAAQgWAAgLgLQgKgKgFgLIARgMQAEAJAIAIQAHAHAMAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgNgNgeAAQgVAAgYAIIAAA2QgBATgKALQgMAMgRAAQgOAAgKgMgAhHApQgNAOAAASQAAAKADAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAlhEIAQgSQAhAWATAVIgQAQQgZgYgbgRg");
	this.shape_457.setTransform(369.15,32.225);

	this.shape_458 = new cjs.Shape();
	this.shape_458.graphics.f("#FFFF00").s().p("AhlAJQAAgsALhAIAUAGQAMACgLAHQgKA7AAAiQAAAoAFAwIgYACQgDg0AAgmgAAuBQQgvABgfgfIANgSQAaAbAngBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgBhFAGg");
	this.shape_458.setTransform(327.55,32.3);

	this.shape_459 = new cjs.Shape();
	this.shape_459.graphics.f("#FFFF00").s().p("Ag2BiIAHgZQAaANAOAAQALAAAFgFQAGgHAAgPQAAgQgJgJQgLgMgQgHQgYgMgEgEQgGgFAAgJQAAgJAJgRIAZAKQgIALAAAEQAAADAMAFQAeANALAMQAQAQABAaQgBAbgNANQgLAMgXAAQgVAAgagNgAh2BJQAcgaAegZIAUAPQgnAfgWAXgAAxAKIASgMQAhAeATAhIgUAOQgcgrgWgWgAgwhSIALgUQAhARAjAKIgLAWQgxgRgTgMgAAuhOIAKgMQAVALAQANIgKAMQgVgQgQgIgAA9hiIAKgMQAVALAPANIgKAMQgUgQgQgIg");
	this.shape_459.setTransform(277.1,32.175);

	this.shape_460 = new cjs.Shape();
	this.shape_460.graphics.f("#FFFF00").s().p("AhlAJQAAgsALhAIAUAGQAMACgLAHQgKA7AAAiQAAAoAFAwIgYACQgDg0AAgmgAAuBQQgvABgfgfIANgSQAaAbAngBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgBhFAGg");
	this.shape_460.setTransform(136.4,32.3);

	this.shape_461 = new cjs.Shape();
	this.shape_461.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQAMAEgLAGQgEAmAAAeQAAApAFASQAFAQALAAQAKAAAJgPIAKgZIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgMhGgmgng");
	this.shape_461.setTransform(111.6,32.45);

	this.shape_462 = new cjs.Shape();
	this.shape_462.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgtA4IgQgRIApgvQALgPAJgOIAAgYIgtAPIgGgVIAzgOIAAg7IASAAQAKACgIAGIAAAtIAMAGQAIAFgLAFIgJATIAAAHQAvgtAYAAQAfAAgDApIgFBNQgBAQANAAQAOAAAFgHQAKgLAFgPIASAOQgLATgIAKQgOANgRAAQgmAAACgnIAGhMQABgTgMAAQgSAAgxAwIAABmg");
	this.shape_462.setTransform(86.05,31.975);

	this.shape_463 = new cjs.Shape();
	this.shape_463.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgMAAgUQAAgPALgMQARgQA1gBQASAAATAEQgPgQgLgNQguAFg5AAIgEgUQA0AAAtgFQgGgMgEgNQglAEgpAAIgCgVQAqABAhgDQgFgTgDgWIAWAAQAKACgKAFIAGAfQAZgDAcgHIAHAUIg3AJQAFAMAIAOQAggGAggJIAJAWQgbAGgjAFQAPATAYASIgRASQgkgJgVAAQgpAAgLANQgIAHAAAIQAAAKAHAGQAHAJAmAAIA9AAIgEAVg");
	this.shape_463.setTransform(62.05,31.9);

	this.shape_464 = new cjs.Shape();
	this.shape_464.graphics.f("#FFFF00").s().p("AgbAtQA/gBAUgTQALgMAAgUQAAgSgOgNQgIgJgUABQgUgBgYAJQgZAHggANIgLgUIA8gTQAcgJAaAAQAbAAAQAQQASARAAAaQAAAdgQAPQgcAcg/ACg");
	this.shape_464.setTransform(203.35,35.15);

	this.shape_465 = new cjs.Shape();
	this.shape_465.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgMAAgUQAAgPALgMQASgQA0gBQASAAATAEQgOgQgMgNQgvAFg4AAIgEgUQA0AAAtgFQgGgMgEgNQglAEgpAAIgCgVQApABAigDQgFgTgDgWIAWAAQAJACgJAFIAGAfQAagDAbgHIAHAUIg3AJQAFAMAIAOQAggGAggJIAJAWQgaAGgkAFQAPATAYASIgRASQglgJgUAAQgpAAgMANQgGAHgBAIQABAKAFAGQAJAJAlAAIA9AAIgEAVg");
	this.shape_465.setTransform(182.3,31.9);

	this.shape_466 = new cjs.Shape();
	this.shape_466.graphics.f("#FFFF00").s().p("AhGBiQgJgJAAgRQAAgOAKgKQANgNAcAAIAZABIAAggIhNACIAAgTIBNgCIAAgjIhgADIAAgVIBggDIAAgnIARAAQALACgJAGIAAAdIBUgDIAAAUIhUADIAAAlIBCgCIAAATIhCACIAAAlQAqAJAoATIgMAXQglgYghgIQAAAbgNANQgLAMgcAAQgVAAgNgNgAg3A9QgFAFAAAIQAAAHAFAFQAHAHAQAAQAMAAAIgIQAJgKgBgUQgLgCgLAAQgVAAgIAIg");
	this.shape_466.setTransform(119.275,32.075);

	this.shape_467 = new cjs.Shape();
	this.shape_467.graphics.f("#FFFF00").s().p("AAHBMQAjgMAUgUQAUgTgBgbQAAgggUgVQgWgWgtACIARAKQANAEgNAHQgQBkgYAYQgNAOgOAAQgQAAgKgJQgYgZAAgkQAAgsAgggQAigiAwAAQAtAAAaAZQAcAdAAAnQAAAogbAaQgRASgjAQgAg4gwQgbAaAAAmQAAAXAQAPQACAEAHAAQAFAAAIgIQAXgXAMhlQgbAHgTATg");
	this.shape_467.setTransform(94.65,32.75);

	this.shape_468 = new cjs.Shape();
	this.shape_468.graphics.f("#FFFF00").s().p("AgbBWQggAAgMgNQgMgMAAgUQAAgLAEgPIAYADQgGAQAAAHQAAAJAHAGQAHAHAVAAIBuAAIAAAXgAhEg/IAAgWICDAAIAAAWg");
	this.shape_468.setTransform(71.625,32.475);

	this.shape_469 = new cjs.Shape();
	this.shape_469.graphics.f("#FFFF00").s().p("AhEBPQgKgLAAgNQAAgMAKgKQANgMAVAAQALAAAKACQgBg2gDg4IASAAQALACgJAGIABAqQAjgBAbgFIAAAQQggAGgeAAIABAvQAtAMAcAQIgJASQgkgSgcgJQAAAUgLAKQgMANgWAAQgTAAgJgJgAg4AsQgEAFAAAGQgBAPAXABQAMAAAGgHQAHgGAAgRQgMgDgJAAQgPAAgHAGg");
	this.shape_469.setTransform(471.35,34.6);

	this.shape_470 = new cjs.Shape();
	this.shape_470.graphics.f("#FFFF00").s().p("AAHBbQAggeAKgrQgkgOgjgEQgcA6gIAJQgMANgRAAQgMAAgIgJQgKgJABgSQAAgVAUgVQAWgVAmAAIAXg7Ig5ANIgJgUQAhgEAfgIIALgFIAQAOQALAGgLADQgMAXgPAmQAfAEAkAMQADgZgBgjIATAEQALADgJAFQAAAigCAUQATAHAaAOIgLAUQgVgNgSgHQgKAtgdAggAhQANQgRARAAAOQAAAGAEAEQADADAGAAQAJAAAHgLQAGgJATglQgYAAgNANg");
	this.shape_470.setTransform(405.55,32.7);

	this.shape_471 = new cjs.Shape();
	this.shape_471.graphics.f("#FFFF00").s().p("AguBsQggAAgMgMQgMgMABgUQAAgMADgPIAYADQgGAQAAAIQAAAJAHAGQAHAHAVAAIBuAAIAAAWgAhWgoIAAgWICCAAIAAAWgAAphFIAJgPQARAJAVARIgJAOQgWgQgQgJgAA3hdIAJgOQARAJAWAQIgJAPQgXgRgQgJg");
	this.shape_471.setTransform(335.05,30.725);

	this.shape_472 = new cjs.Shape();
	this.shape_472.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQAMAEgLAGQgEAmAAAeQAAApAFASQAFAQALAAQALAAAIgPIAKgZIAUAOQgJAYgKAMQgOARgPAAQgZAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgMhGglgng");
	this.shape_472.setTransform(310.6,32.45);

	this.shape_473 = new cjs.Shape();
	this.shape_473.graphics.f("#FFFF00").s().p("AAMBwQgzAAgWgVQgPgQAAgTQAAgTALgLQASgTAnAAQAlAAAHAEQgZgdgJgVQgpADgoAAIgHgVQAyAAAfgCQgKgcgFgYIAWAAQAJACgHAGQAEATAJAXQAjgDAZgGIAGAXQgeAEgdACQAVAmApAcIgPASQglgRgkAAQgiAAgNANQgGAGAAALQAAAKAKAJQAOAPAzAAIAkAAIgFAWg");
	this.shape_473.setTransform(288.2,32.075);

	this.shape_474 = new cjs.Shape();
	this.shape_474.graphics.f("#FFFF00").s().p("AgQBFQgXgWAAgiQAAgvAmgbIhiAOIgGgXQBkgHBjgSIAEAXQgjABgVAGQgWAJgTATQgTATAAAeQAAAYAQAPQATAVA6ACIgIAWQg8gDgXgYgAAlgSIAKgMIAnAaIgKALQgXgPgQgKgAA6gqIAKgMQAOAIAYARIgKANQgYgSgOgIg");
	this.shape_474.setTransform(249.575,32.85);

	this.shape_475 = new cjs.Shape();
	this.shape_475.graphics.f("#FFFF00").s().p("AAGBMQAkgMAVgUQASgTABgbQAAgggWgVQgVgWgtACIARAKQANAEgNAHQgPBkgZAYQgNAOgPAAQgPAAgKgJQgYgZAAgkQAAgsAfggQAjgiAxAAQAtAAAYAZQAdAdAAAnQAAAogaAaQgSASgjAQgAg5gwQgaAaAAAmQAAAXAPAPQAEAEAFAAQAHAAAHgIQAXgXALhlQgaAHgUATg");
	this.shape_475.setTransform(224.3,32.75);

	this.shape_476 = new cjs.Shape();
	this.shape_476.graphics.f("#FFFF00").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKAOAAQAQAAANAMQAOAOAFAfQARgCAKgMQANgMAAgUQAAgWgOgOQgNgMgcAAQggAAgTAMQgRANgcAfIgRgPQBJhIAlgxIhCAHIgHgXQAyAAAlgFIAJgEIALALQAMAKgQADIg8BEQAUgFAOAAQAmAAATASQASASAAAcQAAAdgQARQgYAYgmAAQgjAAgQgQgAgXA1QgGAFAAAGQAAAJAIAJQAKAKAQAAIAJAAQgDgbgJgJQgHgHgHAAQgHAAgEAEg");
	this.shape_476.setTransform(199.9,32.175);

	this.shape_477 = new cjs.Shape();
	this.shape_477.graphics.f("#FFFF00").s().p("AALBeQAqgEAOgOQALgLAAgUQAAgXgLgLQgNgMgYgCQgQA0gTAVIAFANIgSAOIgGgLQgaAWgSAAQgMAAgKgKQgLgLAAgTQgBgjAXgXQAPgNAPgIIACgnIgqACIgFgWIAwgBIADgtIATAAQALACgJAGIgDAkQAwgDAjgGIAEAWQgrAFgtACIgBAhQAOgGAYgBIADgQIAUADQAIACgGAGIgBAHQAfADARASQATASAAAfQAAAcgRARQgSATgqAHgAhAAXQgSASAAAeQAAAIAFAGQACACAHAAQAPAAATgTQgKgfgCgcQgIAEgKAKgAgaAAQABAZAJAZQAQgXAHggQgRAAgQAFg");
	this.shape_477.setTransform(176.8,32.225);

	this.shape_478 = new cjs.Shape();
	this.shape_478.graphics.f("#FFFF00").s().p("Ah1BoQAdguAWhIIgrAFIgCgWQASAAAggDQAKggAGggIAVAHQAMAFgNAEIgMAuQAMgCANAAQANAAAHAHQANAMAAAqQAAA6gSASQgJAKgNAAQgTAAgUgXIAOgSQAQAQAIAAQAFAAAEgEQALgLAAgzQAAgbgGgGQgDgDgJAAIgZACQgWBKgdA2gAAhgtIASgNQAqArAPA7IgWAJQgThBgighgAAthLIAMgMQATAKAWASIgNANQgYgTgQgKgABBhiIANgNQASALAWASIgMAMQgWgRgTgLg");
	this.shape_478.setTransform(152.075,31.175);

	this.shape_479 = new cjs.Shape();
	this.shape_479.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQAMAEgLAGQgEAmAAAeQAAApAFASQAFAQALAAQAKAAAJgPIAKgZIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgLhGgmgng");
	this.shape_479.setTransform(126.45,32.45);

	this.shape_480 = new cjs.Shape();
	this.shape_480.graphics.f("#FFFF00").s().p("AghBcQApgJAXgXQATgUAAgaQAAgRgKgKQgJgKgOABQgcAEg0ARIgMgbQAngHAigIQAQgEAJAAQAWAAAPAOQAQARAAAdQAAAogcAbQgYAYgpAMgAgvhaIAGgZQA4ANAoAEIgFAZQgogEg5gNg");
	this.shape_480.setTransform(104.275,32.325);

	this.shape_481 = new cjs.Shape();
	this.shape_481.graphics.f("#FFFF00").s().p("AgUBVQANgQAHgTQgVgKgNgaIAPgMQALAYAMAGQADgPAAgKIAAgYIgCgbQgTAGgQAQQghAgAAAkQAAAIADALIgTAFQgPhEARhIIAUAEQAJAFgLABQgIAkAAAVQAOgVAMgMQAUgUAYgGIgCghIATAAQAJACgHAGIACAXQAdgDASASQAQAQAAAdQAAAbgQAPQgQARgjAAQgJAZgOAQgAAaguIACAbIAAAcIgEAbQAWABAKgKQAKgKAAgVQAAgWgKgKQgKgLgRAAIgDABg");
	this.shape_481.setTransform(83.961,34.5);

	this.shape_482 = new cjs.Shape();
	this.shape_482.graphics.f("#FFFF00").s().p("AgPBtIgIgWQBGACARgRQAJgJAAgOQAAgNgKgKQgJgJgUAAQgbAAgTAKQgMAGgdAYIgSgPIALgNQAMgiAGgkQgbADgWAAIgEgUQAYAAAigDQAEgWADgaIATAFQALADgJAFIgHAhQAogEAXgFIAEAVIhHAIIgPA7QAkgRAdAAQAjAAAQAPQAPAOAAAYQAAAWgPAOQgVAWhCAAIgJgBg");
	this.shape_482.setTransform(61.25,32.1047);

	this.shape_483 = new cjs.Shape();
	this.shape_483.graphics.f("#FF66CC").s().p("AAABHIgHgsQgCgMgNABQgZAAgSAdQgMATgLAcIgXgMQAqhBA5h3IAWANQAHAGgKACQgVAfgdA2QARgGANAAQANAAAGAGQAHAHACAVIAGAnQACANAOAAQANAAAKgJQATgTALg4IAWAKQgNA6gSASQgUAVgaAAQgfAAgEgig");
	this.shape_483.setTransform(167.775,59.9);

	this.shape_484 = new cjs.Shape();
	this.shape_484.graphics.f("#FF66CC").s().p("AgUBkQgnAAAAgnIAAhJIgyAEIgEgWIA2gCIAAg0IATAAQAKACgIAGIAAArIBLgGIAAg7IASAAQAKACgIAFIAAAzIA3gCIACAVIg5ABIAAAkQAAAdgbAAIghAAIgEgXIAiAAQAKABAAgLIAAgfIhLAFIAABJQAAASATAAIBiAAIgEAXg");
	this.shape_484.setTransform(142.125,60.4);

	this.shape_485 = new cjs.Shape();
	this.shape_485.graphics.f("#FF66CC").s().p("AhGBiQgJgJAAgRQAAgOAKgKQANgNAcAAIAZABIAAggIhNACIAAgTIBNgCIAAgjIhgADIAAgVIBggDIAAgnIARAAQALACgJAGIAAAdIBUgDIAAAUIhUADIAAAlIBCgCIAAATIhCACIAAAlQAqAJAoATIgMAXQglgYghgIQAAAbgNANQgLAMgcAAQgVAAgNgNgAg3A9QgFAFAAAIQAAAHAFAFQAHAHAQAAQAMAAAIgIQAJgKgBgUQgLgCgLAAQgVAAgIAIg");
	this.shape_485.setTransform(117.675,60.075);

	this.shape_486 = new cjs.Shape();
	this.shape_486.graphics.f("#FF66CC").s().p("AgYBeQBDghAAhBQAAhFgEglIAVAAQALABgJAHQADAgAABDQAABLhHAngAg6AeQgHgHAAg1QAAgpAEghIAWAAQAIADgIAEQgFAYAAArQAAArAEAAQADAAAFgEQAHgHARgUIAOAPQgQAVgPALQgJAHgLAAQgHAAgGgGg");
	this.shape_486.setTransform(96.4525,60.575);

	this.shape_487 = new cjs.Shape();
	this.shape_487.graphics.f("#FF66CC").s().p("AgMBvQgoAAgRgPQgMgNAAgTQAAgPALgMQASgRA0AAQATAAASAEQgOgQgMgNQgvAFg4AAIgDgUQA0ABAsgGQgGgNgEgMQgmADgoABIgCgVQApABAigDQgFgTgDgWIAWAAQAKABgKAHIAFAeQAbgDAbgHIAHAUIg3AJQAFAMAHAOQAhgFAfgKIAJAWQgZAGgkAFQAPATAYASIgRARQgkgHgVgBQgoAAgMANQgIAHAAAIQAAAKAHAGQAHAJAmgBIA9AAIgEAWg");
	this.shape_487.setTransform(75.8,59.9);

	this.shape_488 = new cjs.Shape();
	this.shape_488.graphics.f("#FF66CC").s().p("AggBeQgKgLAAgQQAAgOAIgJQAMgMAXABQAOAAANACQACgigCgjIhKAGIAAgVIBIgFQgBgcgDgXIAVAAQALADgJAFIACAqIA3gDIAAAWIg1ABQACAmgCAnQAfALAcAUIgMATQgVgQgagMQAAASgLAMQgMALgYABQgWgBgMgLgAgSA5QgFAFAAAFQAAAIAEAEQAHAIANAAQAPAAAGgIQAHgIgBgPQgRgFgKAAQgNAAgGAGgAhrAiQAAhQAMgzIAWAFQAHACgIAFQgLAjAABUQAAAnAFAYIgXADQgEgcAAgmg");
	this.shape_488.setTransform(510.375,32.1);

	this.shape_489 = new cjs.Shape();
	this.shape_489.graphics.f("#FF66CC").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQANAEgMAGQgEAmAAAeQAAApAGASQAEAQALAAQAKAAAJgPIAKgZIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgMhGgmgng");
	this.shape_489.setTransform(484.55,32.45);

	this.shape_490 = new cjs.Shape();
	this.shape_490.graphics.f("#FF66CC").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgLAAgOQAAgNgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgdAtgBQAbABAQAOQAOAOAAAWQAAAXgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgQgogLg");
	this.shape_490.setTransform(461.725,32.05);

	this.shape_491 = new cjs.Shape();
	this.shape_491.graphics.f("#FF66CC").s().p("AgsAaQgPgOAAgKQAAgKALgKQBBg+ATgfIASAOQAJAKgOgCQgPAWhAA9QgEAEAAACQAAAGAEADQA4AtAiAoIgSASQgjgqgzgsg");
	this.shape_491.setTransform(443.525,31.975);

	this.shape_492 = new cjs.Shape();
	this.shape_492.graphics.f("#FF66CC").s().p("ABPA6IAAhCQgBgNgHgJQgJgIgOAAQgLABgMALQgHAIgHAQIAAA8IgWAAIAAhFQAAgKgJgJQgHgIgOAAQgNABgKAKQgKAKgEAKIAABBIgXAAIAAhxIAXAAIAAAUQAUgWAWAAQAVAAANAMQAGAHAFAJQAEgGAFgFQAQgRATAAQAYAAAMALQANAOAAARIAABJg");
	this.shape_492.setTransform(423.5,35.45);

	this.shape_493 = new cjs.Shape();
	this.shape_493.graphics.f("#FF66CC").s().p("AgrAsQgSgSAAgaQAAgXASgSQASgRAbgBQAcABAQAQQALALADANIgaAAQgDgGgFgGQgJgJgPAAQgQAAgLALQgLAMAAAQQAAATAKAKQALALARAAQAPAAALgKQAHgIABgJIAaAAQgDARgNAOQgQAQgdAAQgcAAgQgQg");
	this.shape_493.setTransform(404.4,35.6);

	this.shape_494 = new cjs.Shape();
	this.shape_494.graphics.f("#FF66CC").s().p("AgdBXIBFiXIhoAAIAAgWICBAAIAAAWIhECXg");
	this.shape_494.setTransform(387.35,32.525);

	this.shape_495 = new cjs.Shape();
	this.shape_495.graphics.f("#FF66CC").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgLAAgOQAAgNgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgdAtgBQAbABAQAOQAOAOAAAWQAAAXgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgQgogLg");
	this.shape_495.setTransform(368.675,32.05);

	this.shape_496 = new cjs.Shape();
	this.shape_496.graphics.f("#FF66CC").s().p("AhwBiQAdguAWhJIgrAGIgCgWQASgBAggDQAKgfAGghIAVAIQAMAFgNAEIgMAtQAMgBANAAQANgBAHAIQANALAAArQAAA6gSARQgJALgNgBQgTABgUgXIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAKQgThCgiggg");
	this.shape_496.setTransform(345.125,31.8);

	this.shape_497 = new cjs.Shape();
	this.shape_497.graphics.f("#FF66CC").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdAAAWgDIAHg2IAVAEQALADgJAFIgIAoQAXgCASgGIAEAVIgwAIQgQBagWA0gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgDQAsgSAzAAIAEAVQg7ABgiAPg");
	this.shape_497.setTransform(319.875,31.85);

	this.shape_498 = new cjs.Shape();
	this.shape_498.graphics.f("#FF66CC").s().p("AhDBVQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRg");
	this.shape_498.setTransform(299.025,32.45);

	this.shape_499 = new cjs.Shape();
	this.shape_499.graphics.f("#FF66CC").s().p("AAXBYQAigMANgOQAQgPAAgZQAAgbgQgQQgTgTgegCQgLAqgWAsIATAXIgQALIgOgQQgIAOgJAJQgNANgNAAQgPAAgMgMQgNgNAAgYQAAglAogoQgIgfgDgbIAUAAQAIACgGAHQABAVAFAQQAagRAbgDQADgQAEgeIAVAFQAKAEgKAEIgHAhQAlABAXAXQAWAWAAAlQAAAjgUATQgTATggALgAhWAyQAAAPAIAHQAFAGAHgBQAEABAHgIQAHgGALgSQgOgVgKgeQgZAdAAAagAgtgUQALAhAJAOQASghAHgiQgYAEgVAQg");
	this.shape_499.setTransform(258,31.85);

	this.shape_500 = new cjs.Shape();
	this.shape_500.graphics.f("#FF66CC").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdAAAWgDIAHg2IAVAEQALADgJAFIgIAoQAXgCASgGIAEAVIgwAIQgQBagWA0gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgDQAsgSAzAAIAEAVQg7ABgiAPg");
	this.shape_500.setTransform(233.275,31.85);

	this.shape_501 = new cjs.Shape();
	this.shape_501.graphics.f("#FF66CC").s().p("AgvBmQAygeAAggQgMAHgNAAQgRAAgJgJQgMgMAAgQQAAgPAMgMQAMgMASAAQANAAAKADIAAgWIhvAHIgEgWIBzgFIAAgvIASAAQALACgJAGIAAAmIBWgGIAAAVIhWAFIAAAmQAEARAAAXQgBA0g4AjgAgigFQgGAFAAAKQAAAKAFAFQAFAFALAAQAMAAAHgHQAFgGAAgKQAAgIgFgGQgFgFgLAAQgLAAgHAHg");
	this.shape_501.setTransform(208.725,32.275);

	this.shape_502 = new cjs.Shape();
	this.shape_502.graphics.f("#FF66CC").s().p("AgsAaQgPgOAAgKQAAgKALgKQBBg+ATgfIASAOQAJAKgOgCQgPAWhAA9QgEAEAAACQAAAGAEADQA4AtAiAoIgSASQgjgqgzgsg");
	this.shape_502.setTransform(188.925,31.975);

	this.shape_503 = new cjs.Shape();
	this.shape_503.graphics.f("#FF66CC").s().p("AhwBiQAdguAWhJIgrAGIgCgWQASgBAggDQAKgfAGghIAVAIQAMAFgNAEIgMAtQAMgBANAAQANgBAHAIQANALAAArQAAA6gSARQgJALgNgBQgTABgUgXIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAKQgThCgiggg");
	this.shape_503.setTransform(168.225,31.8);

	this.shape_504 = new cjs.Shape();
	this.shape_504.graphics.f("#FF66CC").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQAOgNQATgUAngRQgBgLgDgEQgEgEgNAAQgUAAgqAkIgRgSQAvgcARgkIg4AFIgFgVIBGgDQAFgMAHgcIATAFQAJAEgJAEIgJAaQAjgDAigFIAEAVIhPAGQgKAVgKAMQAMgEALAAQANAAAIAIQAFAGABAPIBGgWIAHAXQgoAGgiAOIAAAsIgVAAIAAgkQgdAOgJAJQgLALAAALQAAAHAFAGQAHAHAVAAIBVAAIAAATg");
	this.shape_504.setTransform(143.85,32.175);

	this.shape_505 = new cjs.Shape();
	this.shape_505.graphics.f("#FF66CC").s().p("Ag9BmIAAjLIAUAAQAMABgIAHIAABAQAwAPAzAXIgNAXQg0gbgigIIAABpg");
	this.shape_505.setTransform(125.5,32.3);

	this.shape_506 = new cjs.Shape();
	this.shape_506.graphics.f("#FF66CC").s().p("AAJBrIAAh1QgjAbgvAWIgSgVQBqgsA3hRIATAQQAIAHgPADQgTAZgfAbIAACIg");
	this.shape_506.setTransform(105.2891,32.3);

	this.shape_507 = new cjs.Shape();
	this.shape_507.graphics.f("#FF66CC").s().p("AgwBTQBigZAMhQIiaAAIAAgXICbAAIAJgDIASALQAGAFgIAFQgQBkhmAfgAhJhQIAAgXICLAAIAAAXg");
	this.shape_507.setTransform(84.0786,33.325);

	this.shape_508 = new cjs.Shape();
	this.shape_508.graphics.f("#FF66CC").s().p("AhYBYQgkgkAAg0QAAgzAkglQAlgkAzAAQA0AAAkAkQAlAlAAAzQAAA0glAkQgkAlg0AAQgzAAglglgAhQhQQgiAhABAvQgBAwAiAhQAhAiAvAAQAwAAAhgiQAighAAgwQAAgvgighQghgigwABQgvgBghAigAgHBWIAAiHIgnAAIAAgRQAlACAJgYIAPAAIAACug");
	this.shape_508.setTransform(43.45,32.2);

	this.shape_509 = new cjs.Shape();
	this.shape_509.graphics.f("#FFFF00").s().p("AgMBvQgoAAgRgPQgMgMAAgUQAAgPALgMQASgQA0gBQATAAASAEQgPgQgLgNQguAFg5AAIgEgUQA1AAAsgFQgGgMgEgNQgmAEgoAAIgCgVQApABAigDQgFgTgDgWIAWAAQAKACgKAFIAFAfQAagDAcgHIAHAUIg3AJQAEAMAIAOQAhgGAggJIAJAWQgbAGgjAFQAPATAYASIgRASQgkgJgVAAQgpAAgLANQgIAHAAAIQAAAKAHAGQAIAJAlAAIA9AAIgEAVg");
	this.shape_509.setTransform(300.45,31.9);

	this.shape_510 = new cjs.Shape();
	this.shape_510.graphics.f("#FFFF00").s().p("Ag/BvIAAhTIgnAvIgQgOQAjgjAUglIAAgPIgwALIgFgVIA1gJIAAhBIASAAQALACgJAGIAAAsIAQAMIgQAVIAAAJQAugpAqAAQAYAAAOAOQANANAAAsQAAAXgDAQQANAGANAIIgOAWQgJgIgKgHQgOAegjAAQgYAAgLgKQgIgKgBgPQABgNAHgJQAMgLASAAQAVAAATAIQACgMAAgTQABghgKgJQgGgHgPAAQgnAAgvArIAABogAAQA7QgFAFgBAGQAAAGAFAFQAGAGAMAAQAZAAALgYQgYgKgJAAQgOAAgGAGg");
	this.shape_510.setTransform(235.85,32.175);

	this.shape_511 = new cjs.Shape();
	this.shape_511.graphics.f("#FFFF00").s().p("AAMBwQgzAAgWgVQgPgQAAgTQAAgTALgLQASgTAnAAQAlAAAHAEQgZgdgJgVQgpADgoAAIgGgVQAyAAAegCQgKgcgFgYIAWAAQAJACgHAGQAEATAIAXQAkgDAZgGIAGAXQgeAEgdACQAVAmApAcIgPASQgmgRgjAAQgiAAgNANQgGAGAAALQAAAKAJAJQAOAPA1AAIAjAAIgFAWg");
	this.shape_511.setTransform(212.95,32.075);

	this.shape_512 = new cjs.Shape();
	this.shape_512.graphics.f("#FFFF00").s().p("AhSBeQgLgMAAgPQAAgPANgNQAMgNAcAAQATAAALADIgIiFIATAAQAJABgHAHIACAxQAcACAxgIIAAAWQgjAEgoABQACAeAAAcQAnAJAuAYIgKAWQgugbgdgHQgBAbgKAKQgPAQgdgBQgYABgMgMgAhDA1QgHAHAAAHQAAAHAFAFQAHAIARAAQARAAAHgIQAKgKAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_512.setTransform(105.775,32.3);

	this.shape_513 = new cjs.Shape();
	this.shape_513.graphics.f("#FFFF00").s().p("AgnBtQgiAAgNgNQgNgNAAgSQAAgWAQgQQAMgNAcgPQgFgPgCgSIgEhDIAWAAQALACgJAGIACAxQABAVAGANQAbgMAwgNIAKAaQhfAQggAhQgMALAAAMQAAAJAHAHQAIAIAWAAIBhAAIAAAWgAAchKIAKgOIAoAZIgKAOIgogZgAAyhfIALgNIAnAZIgKANIgogZg");
	this.shape_513.setTransform(246.65,49.2);

	this.shape_514 = new cjs.Shape();
	this.shape_514.graphics.f("#FFFF00").s().p("AgZBhQgQgQADgdIACgeIg1AAIAAgUIA3AAIAFgmIgwAAIAAgUIAzAAIAFg5IAVADQALADgJAFIgHAuIAnAAIAAAUIgqAAIgEAmIAwAAIAAAUIgzAAIgCAZQgCAWALAMQAKALAUAAQAbAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdAAAKQgBAggPAPQgQAQglAAQgcAAgSgRg");
	this.shape_514.setTransform(224.05,49.625);

	this.shape_515 = new cjs.Shape();
	this.shape_515.graphics.f("#FFFF00").s().p("AhlAJQAAgtALg+IAVAEQALACgKAIQgLA6AAAjQAAAoAEAwIgXADQgDg1AAgmgAAuBRQguAAgggfIANgSQAaAbAngBIA4AAIAAAXgAgYhBQBIgHApABIAAAWQgsgChFAIg");
	this.shape_515.setTransform(184.6,50.05);

	this.shape_516 = new cjs.Shape();
	this.shape_516.graphics.f("#FFFF00").s().p("AhSBdQgLgLAAgPQAAgPANgNQAMgMAcAAQATAAALACIgIiFIATAAQAJABgHAHIACAxQAcABAxgGIAAAUQgjAFgoACQACAdAAAbQAnAKAuAYIgKAVQgugagdgHQgBAbgKALQgPAOgdAAQgYAAgMgMgAhDA1QgHAHAAAHQAAAHAFAFQAHAIARgBQARABAHgIQAKgKAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_516.setTransform(142.475,50.05);

	this.shape_517 = new cjs.Shape();
	this.shape_517.graphics.f("#FFFF00").s().p("AAHBMQAjgMAVgTQASgUAAgbQAAgggUgVQgWgWgtACIARAJQANAGgNAGQgPBlgZAXQgNAOgOAAQgRAAgJgJQgYgYAAglQAAgsAggfQAigjAxAAQAsAAAaAaQAcAcAAAmQAAApgaAbQgRARgkAQgAg4gwQgbAbAAAlQAAAYAPAPQAEADAFAAQAHAAAHgIQAXgXAMhlQgbAHgTATg");
	this.shape_517.setTransform(117.85,50.5);

	this.shape_518 = new cjs.Shape();
	this.shape_518.graphics.f("#FFFF00").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKAOAAQAQAAANAMQAOAOAFAfQAQgCAMgMQAMgMAAgUQAAgWgOgOQgNgMgcAAQggAAgTAMQgRANgcAfIgRgPQBJhIAlgxIhCAHIgHgXQAxAAAmgFIAJgEIALALQALAKgPADIg8BEQAUgFAOAAQAmAAATASQASASAAAcQAAAdgQARQgZAYglAAQgiAAgRgQgAgYA1QgFAFAAAGQAAAJAIAJQALAKAPAAIAJAAQgDgbgJgJQgHgHgHAAQgHAAgFAEg");
	this.shape_518.setTransform(73.55,49.925);

	this.shape_519 = new cjs.Shape();
	this.shape_519.graphics.f("#FFFF00").s().p("AhDBZQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRgAgOhFIAKgNQAUALATANIgKAOIgngZgAAGhcIAKgNIAnAaIgKAMIgngZg");
	this.shape_519.setTransform(53.575,49.8);

	this.shape_520 = new cjs.Shape();
	this.shape_520.graphics.f("#FFFF00").s().p("Ag0gMIgxATIgLgTIA3gWQgFgWgEgoIAVAAQAKACgIAGQAAARAGAeIAygTIACguIATAAQALACgJAGIgDAjQAJgCAKAAQAdAAAPAPQARAQAAAZQAAAYgNAMQgPAPgYAAQghAAgTgRIAJgTQAWAPATAAQAQAAAKgLQAGgFAAgOQAAgQgKgKQgLgLgSAAQgVAAgUAIIgrARQASBBAZA2IgWAJQgYg3gRhAg");
	this.shape_520.setTransform(29.975,50);

	this.shape_521 = new cjs.Shape();
	this.shape_521.graphics.f("#FFFF00").s().p("Ag3BrQAzgeAAggQgMAHgNAAQgRAAgKgJQgMgNABgPQgBgPAMgMQANgNASAAQAMAAALADIAAgVIhvAHIgFgWIB0gFIAAgvIATAAQAKACgJAFIAAAnIBWgGIAAAVIhWAFIAAAmQAEAPAAAZQAAA0g5AjgAgpAAQgGAFAAAKQAAAKAFAEQAFAGALAAQALAAAIgIQAFgGAAgJQAAgJgFgFQgGgFgKAAQgLAAgHAHgAAshiIALgLQARAJAQAOIgLAMQgQgMgRgMgABLhrIAKgNQARALARANIgMALQgOgKgSgMg");
	this.shape_521.setTransform(317.7,21.55);

	this.shape_522 = new cjs.Shape();
	this.shape_522.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgMAAgOQAAgMgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgeAtAAQAbAAAQAPQAOAOAAAVQAAAYgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgPgogMg");
	this.shape_522.setTransform(294.475,21.8);

	this.shape_523 = new cjs.Shape();
	this.shape_523.graphics.f("#FFFF00").s().p("AgiBmQgLgKAAgQQAAgNALgKQANgOAYAAQARAAALADIAAg9IASAAQALADgJAGIAAA6QAZAIAcAOIgNATQgWgNgSgGQgDAVgKAKQgNANgVAAQgbAAgLgMgAgSBAQgFAFAAAHQAAAHAEAEQAGAGAOAAQAOAAAGgGQAKgJAAgQQgNgEgPAAQgPAAgGAGgAhpA5QAgg4AOgsQgQACgYAAIgEgVQAaAAAZgCIAMgxIATAGQAKAEgKAEIgJAhQARgCARgFIAFAVQgbAGgTABQgQAzgfA9gAAeg1IAIgUQAcAJAoAPIgJAVQgrgSgYgHg");
	this.shape_523.setTransform(272.075,21.775);

	this.shape_524 = new cjs.Shape();
	this.shape_524.graphics.f("#FFFF00").s().p("AhwBiQAdguAWhIIgrAFIgCgWQASAAAggEQAKgfAGghIAVAHQAMAFgNAEIgMAuQAMgBANAAQANgBAHAIQANAMAAAqQAAA6gSARQgJAKgNAAQgTAAgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_524.setTransform(247.475,21.55);

	this.shape_525 = new cjs.Shape();
	this.shape_525.graphics.f("#FFFF00").s().p("AgZBhQgPgQACgdIABgeIg0AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQAMADgKAFIgHAuIAnAAIAAAUIgqAAIgEAmIAvAAIAAAUIgyAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdgBAKQABAggQAPQgQAQgkAAQgdAAgSgRg");
	this.shape_525.setTransform(206.7,21.625);

	this.shape_526 = new cjs.Shape();
	this.shape_526.graphics.f("#FFFF00").s().p("AgMBFQgXgWAAgiQAAgvAlgbIhhAOIgGgXQBkgHBjgSIAEAYQgjAAgVAGQgWAJgTATQgTATAAAeQAAAYAPAPQAUAVA6ACIgIAWQg8gDgXgYg");
	this.shape_526.setTransform(184.525,22.6);

	this.shape_527 = new cjs.Shape();
	this.shape_527.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgNAAgTQAAgPALgMQASgRA0AAQASAAATAEQgOgQgMgNQgvAFg4AAIgEgUQA0ABAtgGQgGgNgEgMQglADgpABIgCgVQApABAigDQgFgTgDgWIAWAAQAJABgJAHIAGAeQAagDAbgHIAHAUIg3AJQAFAMAIAOQAggFAggKIAJAWQgaAGgkAFQAPATAYASIgRARQglgHgUgBQgpAAgMANQgGAHgBAIQABAKAFAGQAJAJAlAAIA9AAIgEAVg");
	this.shape_527.setTransform(140.9,21.65);

	this.shape_528 = new cjs.Shape();
	this.shape_528.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgMAAgOQAAgMgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgeAtAAQAbAAAQAPQAOAOAAAVQAAAYgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgPgogMg");
	this.shape_528.setTransform(119.675,21.8);

	this.shape_529 = new cjs.Shape();
	this.shape_529.graphics.f("#FFFF00").s().p("AhwBiQAdguAWhIIgrAFIgCgWQASAAAggEQAKgfAGghIAVAHQAMAFgNAEIgMAuQAMgBANAAQANgBAHAIQANAMAAAqQAAA6gSARQgJAKgNAAQgTAAgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_529.setTransform(96.125,21.55);

	this.shape_530 = new cjs.Shape();
	this.shape_530.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgMAAgOQAAgMgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgeAtAAQAbAAAQAPQAOAOAAAVQAAAYgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgPgogMg");
	this.shape_530.setTransform(72.775,21.8);

	this.shape_531 = new cjs.Shape();
	this.shape_531.graphics.f("#FFFF00").s().p("AgPBtIgHgWQBFACARgRQAJgJAAgOQAAgNgKgKQgJgJgVAAQgaAAgTAKQgMAGgdAYIgSgPIALgNQALgiAIgkQgcADgXAAIgCgUQAXAAAhgDQAFgWADgaIATAFQALADgJAFIgHAhQAngEAYgFIAEAVIhHAIIgPA7QAkgRAeAAQAiAAAQAPQAOAOAAAYQAAAWgOAOQgVAWhCAAIgJgBg");
	this.shape_531.setTransform(49.85,21.8547);

	this.shape_532 = new cjs.Shape();
	this.shape_532.graphics.f("#FFFF00").s().p("AgnBtQgiAAgNgNQgNgNAAgSQAAgWAQgQQANgMAcgPQgHgQAAgSIgEhDIAVAAQALACgJAGIACAxQABAVAGAOQAcgNAvgNIALAaQhgARghAgQgLALAAAMQAAAJAHAIQAIAHAWAAIBgAAIAAAWgAAchKIAKgOIAnAZIgKANIgngYgAAyhfIAKgNIAoAZIgKANIgogZg");
	this.shape_532.setTransform(28.9,21.2);

	this.instance_7 = new lib.矢印();
	this.instance_7.setTransform(262.95,116.5,1,1,0,0,0,15,61.5);

	this.shape_533 = new cjs.Shape();
	this.shape_533.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAFQAMAEgLAHQgEAlAAAeQAAApAGASQAEARALAAQAKAAAJgQIAKgZIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgMhGgmgng");
	this.shape_533.setTransform(427.85,22.2);

	this.shape_534 = new cjs.Shape();
	this.shape_534.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgtA4IgQgRIApgvQALgPAJgOIAAgYIgtAPIgGgVIAzgOIAAg7IASAAQAKACgIAGIAAAtIAMAGQAIAFgLAFIgJATIAAAHQAvgtAYAAQAfAAgDApIgFBNQgBAQANAAQAOAAAFgHQAKgLAFgPIASAOQgLATgIAKQgOANgRAAQgmAAACgnIAFhMQACgTgMAAQgSAAgxAwIAABmg");
	this.shape_534.setTransform(335.8,21.725);

	this.shape_535 = new cjs.Shape();
	this.shape_535.graphics.f("#FFFF00").s().p("AgVBqQgiAAgNgOQgNgNAAgRQAAgWAQgQQAMgNAcgPQgGgPgBgSIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLAMAAAMQAAAJAHAHQAHAHAXAAIBgAAIAAAXg");
	this.shape_535.setTransform(313.275,21.55);

	this.shape_536 = new cjs.Shape();
	this.shape_536.graphics.f("#FFFF00").s().p("AgVBqQgiAAgNgOQgNgNAAgRQAAgWAQgQQAMgNAcgPQgGgPgBgSIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLAMAAAMQAAAJAHAHQAHAHAXAAIBgAAIAAAXg");
	this.shape_536.setTransform(276.125,21.55);

	this.shape_537 = new cjs.Shape();
	this.shape_537.graphics.f("#FFFF00").s().p("AgcAtQBAgBAUgTQALgMAAgUQAAgSgOgNQgJgJgUABQgTgBgZAJQgXAHghANIgKgUIA6gTQAdgJAbAAQAaAAAQAQQARARAAAaQAAAdgPAPQgcAchAACg");
	this.shape_537.setTransform(214.75,24.9);

	this.shape_538 = new cjs.Shape();
	this.shape_538.graphics.f("#FFFF00").s().p("AgjBUQBMABATgUQALgLAAgRQAAgTgKgKQgLgKgbAAQg9AAgkA1IgSgSQBDhAAcgxIhCAJIgHgXQAkAAAzgHIAHgDIAMALQAKAKgNACIg0BEQAdgIARAAQAhAAARARQAQAPAAAaQAAAbgQAQQgZAYhMABg");
	this.shape_538.setTransform(134.9,22);

	this.shape_539 = new cjs.Shape();
	this.shape_539.graphics.f("#FFFF00").s().p("AgVBqQgiAAgNgOQgNgNAAgRQAAgWAQgQQAMgNAcgPQgGgPgBgSIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLAMAAAMQAAAJAHAHQAHAHAXAAIBgAAIAAAXg");
	this.shape_539.setTransform(93.925,21.55);

	this.shape_540 = new cjs.Shape();
	this.shape_540.graphics.f("#FFFF00").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdAAAWgCIAHg3IAVAEQALADgJAFIgIAoQAXgCASgGIAEAVIgwAIQgQBagWA0gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgEQAsgRAzAAIAEAVQg7ACgiAOg");
	this.shape_540.setTransform(71.375,21.6);

	this.shape_541 = new cjs.Shape();
	this.shape_541.graphics.f("#FFFF00").s().p("AgcAtQA/gBAVgTQALgMAAgUQAAgSgOgNQgJgJgTABQgUgBgYAJQgYAHghANIgLgUIA7gTQAdgJAaAAQAbAAAQAQQASARAAAaQAAAdgQAPQgbAchAACg");
	this.shape_541.setTransform(48.75,24.9);

	this.shape_542 = new cjs.Shape();
	this.shape_542.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgNAAgTQAAgPALgMQARgRA1AAQATAAASAEQgPgQgKgNQgvAFg5AAIgDgUQAzABAtgGQgGgNgEgMQglADgpABIgCgVQAqABAhgDQgFgTgDgWIAWAAQAJABgJAHIAGAeQAZgDAcgHIAHAUIg2AJQADAMAJAOQAggFAggKIAIAWQgZAGglAFQAQATAZASIgSARQglgHgUgBQgoAAgNANQgGAHAAAIQAAAKAFAGQAJAJAlAAIA9AAIgEAVg");
	this.shape_542.setTransform(27.7,21.65);

	this.shape_543 = new cjs.Shape();
	this.shape_543.graphics.f("#FFFF00").s().p("AgQBFQgXgWAAgiQAAgvAmgbIhiAOIgGgXQBkgHBjgSIAEAYQgjAAgVAGQgWAJgTATQgTATAAAeQAAAYAQAPQATAVA6ACIgIAWQg8gDgXgYgAAlgRIAKgNIAnAZIgKAMQgXgQgQgIgAA6gqIAKgMQAOAIAYARIgKANQgYgSgOgIg");
	this.shape_543.setTransform(433.025,22.6);

	this.shape_544 = new cjs.Shape();
	this.shape_544.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAFQANAEgMAHQgEAlAAAeQAAApAGASQAFARAJAAQALAAAJgQIAKgZIAUAOQgJAYgKAMQgOARgOAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgMhGgmgng");
	this.shape_544.setTransform(408.85,22.2);

	this.shape_545 = new cjs.Shape();
	this.shape_545.graphics.f("#FFFF00").s().p("Ag4B0IAAhaIgpAxIgRgQIAcgeQAUgYAKgRIAAgZIgvAMIgGgVIA1gLIAAg6IATAAQALACgJAGIAAApIAPAJQAKAGgNAGIgMARIAAAMQArgjApAAQAeAAARAQQATATAAAeQAAAfgRARQgXAXgrAQIgKgUQAmgPARgRQAPgOAAgVQAAgVgPgOQgLgLgTAAQglAAgtApIAABrg");
	this.shape_545.setTransform(383.075,22.025);

	this.shape_546 = new cjs.Shape();
	this.shape_546.graphics.f("#FFFF00").s().p("AhSBeQgLgLAAgQQAAgPANgNQAMgNAcAAQATABALACIgIiFIATAAQAJABgHAHIACAxQAcABAxgGIAAAVQgjAEgoACQACAdAAAbQAnAKAuAYIgKAVQgugagdgHQgBAbgKALQgPAPgdgBQgYABgMgMgAhDA1QgHAHAAAHQAAAHAFAFQAHAIARgBQARABAHgIQAKgKAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_546.setTransform(359.325,22.05);

	this.shape_547 = new cjs.Shape();
	this.shape_547.graphics.f("#FFFF00").s().p("AgYBhQgQgQABgdIADgeIg0AAIAAgUIA3AAIADgmIgvAAIAAgUIAzAAIAFg5IAVADQALADgJAFIgHAuIAmAAIAAAUIgpAAIgEAmIAwAAIAAAUIgzAAIgCAZQgCAWALAMQAKALAUAAQAbAAAJgJQAJgKAAgVQAAgPgGgVIAWgEQAGAdABAKQAAAggPAPQgRAQglAAQgcAAgRgRg");
	this.shape_547.setTransform(320.15,21.625);

	this.shape_548 = new cjs.Shape();
	this.shape_548.graphics.f("#FFFF00").s().p("AgYB2QgoAAgRgQQgMgNAAgTQAAgPALgMQASgQA1AAQASAAASADQgOgQgLgOQgvAGg5AAIgDgUQA0ABAtgGQgHgNgEgLQglACgpABIgCgVQAqABAhgDQgFgSgDgXIAWAAQALABgKAHIAGAeQAZgDAbgHIAHAUIg2AJQAEANAIAMQAggFAggIIAJAVQgaAGgkAFQAPATAZASIgSASQgkgJgVAAQgoAAgMANQgHAHAAAIQAAAKAGAGQAIAJAlgBIA9AAIgEAXgAAphSIALgNQAVAOAVAPIgKAOQgWgRgVgNgAA4hnIALgOQAWAOATAQIgKANQgWgTgUgKg");
	this.shape_548.setTransform(274.925,21.25);

	this.shape_549 = new cjs.Shape();
	this.shape_549.graphics.f("#FFFF00").s().p("AgvBmQAygeAAggQgMAHgNAAQgRAAgJgJQgMgMAAgQQAAgPAMgMQAMgMASAAQANAAAKADIAAgWIhvAHIgEgWIBzgFIAAgvIASAAQALACgJAGIAAAmIBWgGIAAAVIhWAFIAAAmQAEARAAAXQgBA0g4AjgAgigFQgGAFAAAKQAAAKAFAFQAFAFALAAQAMAAAHgHQAFgGAAgKQAAgIgFgGQgFgFgLAAQgLAAgHAHg");
	this.shape_549.setTransform(250.025,22.025);

	this.shape_550 = new cjs.Shape();
	this.shape_550.graphics.f("#FFFF00").s().p("AgPBtIgHgWQBFACARgRQAJgJAAgOQAAgNgKgKQgJgJgUAAQgbAAgTAKQgNAGgcAYIgSgPIALgNQAMgiAGgkQgbADgWAAIgDgUQAXAAAigDQAFgWACgaIATAFQALADgJAFIgHAhQAngEAYgFIAEAVIhHAIIgPA7QAkgRAeAAQAiAAAQAPQAOAOABAYQgBAWgOAOQgVAWhCAAIgJgBg");
	this.shape_550.setTransform(199.5,21.8547);

	this.shape_551 = new cjs.Shape();
	this.shape_551.graphics.f("#FF66CC").s().p("AgMBvQgpAAgQgPQgMgNAAgTQAAgPALgMQASgRA0AAQASAAATAEQgOgQgMgNQguAFg5AAIgEgUQA0ABAtgGQgGgNgEgMQglADgpABIgCgVQAqABAhgDQgFgTgDgWIAWAAQAJABgJAHIAGAeQAagDAbgHIAHAUIg3AJQAFAMAIAOQAggFAggKIAJAWQgaAGglAFQAQATAYASIgRARQglgHgUgBQgoAAgNANQgGAHgBAIQABAKAFAGQAJAJAlAAIA9AAIgEAVg");
	this.shape_551.setTransform(348,21.65);

	this.shape_552 = new cjs.Shape();
	this.shape_552.graphics.f("#FF66CC").s().p("AhlAJQAAgsALhAIAUAFQALACgJAIQgLA6AAAjQAAAoAFAwIgYADQgDg1AAgmgAAuBQQgvAAgfgeIANgSQAbAbAmgBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgChFAIg");
	this.shape_552.setTransform(308.05,22.05);

	this.shape_553 = new cjs.Shape();
	this.shape_553.graphics.f("#FF66CC").s().p("AghBcQApgJAXgXQATgUAAgaQAAgRgKgKQgJgKgOABQgcAEg0ARIgMgbQAngHAigIQAQgEAJAAQAWAAAPAOQAQARAAAdQAAAogcAbQgYAYgpAMgAgvhaIAGgZQA4ANAoAEIgFAZQgogEg5gNg");
	this.shape_553.setTransform(285.675,22.075);

	this.shape_554 = new cjs.Shape();
	this.shape_554.graphics.f("#FF66CC").s().p("AhSBeQgLgLAAgQQAAgPANgNQAMgNAcAAQATABALACIgIiFIATAAQAJABgHAHIACAxQAcABAxgGIAAAVQgjAEgoACQACAdAAAbQAnAKAuAYIgKAVQgugagdgHQgBAbgKALQgPAPgdgBQgYABgMgMgAhDA1QgHAHAAAHQAAAHAFAFQAHAIARgBQARABAHgIQAKgKAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_554.setTransform(265.925,22.05);

	this.shape_555 = new cjs.Shape();
	this.shape_555.graphics.f("#FF66CC").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAFQAMAEgLAHQgEAlAAAeQAAApAFASQAGARAJAAQAMAAAIgQIAKgZIAVAOQgKAYgKAMQgPARgOAAQgZAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgMhGglgng");
	this.shape_555.setTransform(242.4,22.2);

	this.shape_556 = new cjs.Shape();
	this.shape_556.graphics.f("#FF66CC").s().p("AgiBmQgLgKAAgQQAAgNALgKQANgOAYAAQARAAALADIAAg9IASAAQALADgJAGIAAA6QAZAIAcAOIgNATQgWgNgSgGQgDAVgKAKQgNANgVAAQgbAAgLgMgAgSBAQgFAFAAAHQAAAHAEAEQAGAGAOAAQAOAAAGgGQAKgJAAgQQgNgEgPAAQgPAAgGAGgAhpA5QAgg4AOgsQgQACgYAAIgEgVQAaAAAZgCIAMgxIATAGQAKAEgKAEIgJAhQARgCARgFIAFAVQgbAGgTABQgQAzgfA9gAAeg1IAIgUQAcAJAoAPIgJAVQgrgSgYgHg");
	this.shape_556.setTransform(218.075,21.775);

	this.shape_557 = new cjs.Shape();
	this.shape_557.graphics.f("#FF66CC").s().p("AgYB2QgoAAgRgQQgMgNAAgTQAAgPALgMQASgQA1AAQASAAASADQgOgQgLgOQgvAGg5AAIgDgUQA0ABAtgGQgHgNgEgLQglACgpABIgCgVQAqABAhgDQgFgSgDgXIAWAAQALABgKAHIAGAeQAZgDAbgHIAHAUIg2AJQAEANAIAMQAggFAggIIAJAVQgaAGgkAFQAPATAZASIgSASQgkgJgVAAQgoAAgMANQgHAHAAAIQAAAKAGAGQAIAJAlgBIA9AAIgEAXgAAphSIALgNQAVAOAVAPIgKAOQgWgRgVgNgAA4hnIALgOQAWAOATAQIgKANQgWgTgUgKg");
	this.shape_557.setTransform(195.075,21.25);

	this.shape_558 = new cjs.Shape();
	this.shape_558.graphics.f("#FF66CC").s().p("AgvBmQAygeAAggQgMAHgNAAQgRAAgJgJQgMgMAAgQQAAgPAMgMQAMgMASAAQANAAAKADIAAgWIhvAHIgEgWIBzgFIAAgvIASAAQALACgJAGIAAAmIBWgGIAAAVIhWAFIAAAmQAEARAAAXQgBA0g4AjgAgigFQgGAFAAAKQAAAKAFAFQAFAFALAAQAMAAAHgHQAFgGAAgKQAAgIgFgGQgFgFgLAAQgLAAgHAHg");
	this.shape_558.setTransform(170.175,22.025);

	this.shape_559 = new cjs.Shape();
	this.shape_559.graphics.f("#FF66CC").s().p("AgEBgQAigoAAg1IAAgcQgmAEgiAAIAAgXQAiABAmgDIAAg+IATAAQAIACgGAGIAAA1QAZgCAWgEIADAVIgyAFIAAAiQAAA7gjArgAhkAEQAAg6AKgsIATAFQANADgMAHQgIArgBAsQABAkAHApIgWAEQgHgkAAgtg");
	this.shape_559.setTransform(146.4,22.275);

	this.shape_560 = new cjs.Shape();
	this.shape_560.graphics.f("#FF66CC").s().p("AgoBUQBLgBAZgZQAPgPAAgWQAAgXgQgQQgNgMgeAAQgYAAgjAMQgaAJggAOIgLgaIA5gQQAygOAYAAQApAAATATQATATAAAgQAAAigSATQgjAihPABgAAnhQIAMgMQAVAOAPAQIgNANQgNgOgWgRgABEheIAMgMQARANAQARIgMANQgSgTgPgMg");
	this.shape_560.setTransform(121.075,19.875);

	this.shape_561 = new cjs.Shape();
	this.shape_561.graphics.f("#FF66CC").s().p("AhwBiQAdguAWhIIgrAFIgCgWQASAAAggEQAKgfAGghIAVAHQAMAFgNAEIgMAuQAMgBANAAQANgBAHAIQANAMAAAqQAAA6gSARQgJAKgNAAQgTAAgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgDgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_561.setTransform(95.525,21.55);

	this.shape_562 = new cjs.Shape();
	this.shape_562.graphics.f("#FF66CC").s().p("AgPBtIgIgWQBGACARgRQAJgJAAgOQAAgNgKgKQgJgJgUAAQgbAAgTAKQgMAGgdAYIgSgPIALgNQAMgiAGgkQgbADgWAAIgEgUQAYAAAigDQAEgWACgaIAUAFQALADgJAFIgHAhQAogEAXgFIAEAVIhHAIIgPA7QAkgRAdAAQAjAAAQAPQAPAOAAAYQAAAWgPAOQgVAWhCAAIgJgBg");
	this.shape_562.setTransform(70.15,21.8547);

	this.shape_563 = new cjs.Shape();
	this.shape_563.graphics.f("#FF66CC").s().p("AhYBYQgkgkAAg0QAAgzAkgkQAlglAzAAQA0AAAlAlQAkAkAAAzQAAA0gkAkQglAlg0AAQgzAAglglgAhQhQQgiAhAAAvQAAAwAiAhQAhAiAvAAQAwAAAhgiQAighAAgwQAAgvgighQghgigwABQgvgBghAigAg6BWIAAgVQALgZAagUQAbgWALgLQALgKAAgQQAAgMgJgKQgGgGgNAAQgOAAgGAGQgKAKACAPIgZAAQgBgYAPgOQAPgQAYAAQAXAAAOAPQAQAPAAAVQAAAVgPAQQgLAKgUAPQghAZgFAPIBZAAIAAAXg");
	this.shape_563.setTransform(29.85,21.95);

	this.shape_564 = new cjs.Shape();
	this.shape_564.graphics.f("#FF66CC").s().p("AgMBwQgpAAgQgQQgMgNAAgTQAAgPALgMQASgRA0AAQASABATADQgOgQgMgNQguAFg5AAIgEgUQA0ABAtgGQgGgNgEgMQglADgpABIgCgVQAqABAhgDQgFgTgDgWIAWAAQAJABgJAHIAGAeQAagDAbgHIAHAUIg3AJQAFANAIAMQAggEAggKIAJAWQgaAGglAFQAQATAYASIgRARQglgHgUgBQgoAAgNANQgGAHgBAIQABAKAFAGQAJAJAlgBIA9AAIgEAXg");
	this.shape_564.setTransform(302.1,49.65);

	this.shape_565 = new cjs.Shape();
	this.shape_565.graphics.f("#FF66CC").s().p("AhdBkQgKgKAAgPQgBgcATgTQAOgOAVgLIAAgrQgZADgWAAIgCgVQAVABAcgDIAAgzIAVAAQAHACgHAGIAAAoQAWgEARgIIAFAWQgSAGgaAEIAAAoQAagHAQAAQArAAAVAUQASARAAAaQAAAXgNAMQgPAPgXAAQgWAAgLgLQgKgKgFgLIARgMQAEAJAIAIQAHAHAMAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgNgNgeAAQgVAAgYAIIAAA2QgBATgKALQgMAMgRAAQgOAAgKgMgAhHApQgNAOAAASQAAAKADAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAlhEIAQgSQAhAWATAVIgQAQQgZgYgbgRg");
	this.shape_565.setTransform(279.15,49.975);

	this.shape_566 = new cjs.Shape();
	this.shape_566.graphics.f("#FF66CC").s().p("AgMBFQgXgWAAgiQAAgvAlgbIhhAOIgGgXQBkgIBjgRIAEAYQgjAAgVAGQgWAJgTATQgTATAAAeQAAAYAPAPQAUAVA6ACIgIAWQg8gDgXgYg");
	this.shape_566.setTransform(254.825,50.6);

	this.shape_567 = new cjs.Shape();
	this.shape_567.graphics.f("#FF66CC").s().p("AgbBWQggAAgMgNQgMgMAAgUQAAgLAEgPIAYADQgGAQAAAHQAAAJAHAGQAHAHAVAAIBuAAIAAAXgAhEg/IAAgWICDAAIAAAWg");
	this.shape_567.setTransform(213.025,50.225);

	this.shape_568 = new cjs.Shape();
	this.shape_568.graphics.f("#FF66CC").s().p("AAGBMQAkgMAUgTQAUgUgBgbQABgggWgVQgVgWgsACIARAJQAMAGgMAGQgRBlgYAXQgNAOgPAAQgQAAgJgJQgYgYAAglQAAgsAggfQAigjAwAAQAuAAAYAaQAdAcAAAmQAAApgbAbQgQARgkAQgAg5gwQgaAbAAAlQAAAYAQAPQACADAHAAQAFAAAIgIQAXgXALhlQgaAHgUATg");
	this.shape_568.setTransform(189.35,50.5);

	this.shape_569 = new cjs.Shape();
	this.shape_569.graphics.f("#FF66CC").s().p("AhwBiQAdguAWhIIgrAFIgCgWQASAAAggEQAKgfAGghIAVAHQAMAFgNAEIgMAuQAMgBANAAQANgBAHAIQANAMAAAqQAAA6gSARQgJAKgNAAQgTAAgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgGQgDgEgJAAIgZACQgWBLgdA2gAAmgzIASgNQAqAqAPA7IgWAJQgThBgiggg");
	this.shape_569.setTransform(146.325,49.55);

	this.shape_570 = new cjs.Shape();
	this.shape_570.graphics.f("#FF66CC").s().p("AggA4QBLgBAYgYQAPgPAAgWQAAgXgQgQQgMgMgfAAQgYAAgiAMQgbAJgfAOIgMgaIA5gRQAxgOAaAAQAoAAATATQAUAUAAAgQAAAigTASQgiAjhPABg");
	this.shape_570.setTransform(120.425,50.625);

	this.shape_571 = new cjs.Shape();
	this.shape_571.graphics.f("#FF66CC").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQANACgMAIQgEAlAAAeQAAApAGASQAEARAKAAQALAAAJgQIAKgZIAVAOQgKAXgKANQgPARgOAAQgZAAgMgegAAbhBIAVgMQAuAvAKBDIgbAHQgNhGglgng");
	this.shape_571.setTransform(81.05,50.2);

	this.shape_572 = new cjs.Shape();
	this.shape_572.graphics.f("#FF66CC").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQANgNQAVgUAmgRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgRgSQAvgcASgkIg5AFIgFgVIBGgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAjgDAigFIADAVIhOAGQgKAVgLAMQANgEALAAQANAAAHAIQAHAGAAAPIBGgWIAHAXQgoAGgjAOIAAAsIgUAAIAAgkQgdAOgJAJQgMALAAALQABAHAFAGQAIAHAUAAIBVAAIAAATg");
	this.shape_572.setTransform(494.65,21.925);

	this.shape_573 = new cjs.Shape();
	this.shape_573.graphics.f("#FF66CC").s().p("AhEBPQgKgLAAgNQAAgMAKgKQANgMAVAAQALAAAKACQAAg2gEg4IASAAQALACgKAGIACAqQAjgBAbgFIAAAQQggAGgeAAIABAvQAsAMAeAPIgJASQglgRgcgJQgBAUgKAKQgMANgWAAQgTAAgJgJgAg3AsQgGAFAAAGQAAAPAXABQAMAAAGgHQAIgGgBgRQgMgDgJAAQgQAAgFAGg");
	this.shape_573.setTransform(474.6,24.35);

	this.shape_574 = new cjs.Shape();
	this.shape_574.graphics.f("#FF66CC").s().p("AhDBVQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRg");
	this.shape_574.setTransform(455.725,22.2);

	this.shape_575 = new cjs.Shape();
	this.shape_575.graphics.f("#FF66CC").s().p("AglBnQgKgKAAgRQAAgOAIgIQANgMAYAAQAMAAANADQACgjgCgiIhKAFIAAgVIBIgFQgBgcgDgWIAWAAQALACgJAGIACApIA2gDIAAAWIg0ACQACAlgCAnQAeALAdAUIgNAUQgVgRgZgMQAAATgMALQgMAMgWAAQgXAAgNgMgAgWBCQgFAFAAAFQAAAIAEAFQAHAHAOAAQANAAAGgHQAHgJgBgPQgRgFgIAAQgOAAgGAGgAhwAsQAAhRAMgyIAXAEQAHADgIAEQgLAkAABUQAAAmAFAYIgYAEQgEgdAAglgAAzhRIAKgMQAUALAQANIgKAMQgUgQgQgIgABChlIAKgNQAVANAQAMIgKAMQgUgPgRgJg");
	this.shape_575.setTransform(433.125,20.925);

	this.shape_576 = new cjs.Shape();
	this.shape_576.graphics.f("#FF66CC").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgMAAgOQAAgMgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgeAtAAQAbAAAQAPQAOAOAAAVQAAAYgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgPgogMg");
	this.shape_576.setTransform(385.175,21.8);

	this.shape_577 = new cjs.Shape();
	this.shape_577.graphics.f("#FF66CC").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAFQANAEgMAHQgEAlAAAeQAAApAGASQAFARAJAAQALAAAJgQIAKgZIAVAOQgKAYgKAMQgOARgOAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgMhGgmgng");
	this.shape_577.setTransform(362.5,22.2);

	this.shape_578 = new cjs.Shape();
	this.shape_578.graphics.f("#FF66CC").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdAAAWgCIAHg3IAVAEQALADgJAFIgIAoQAXgCASgGIAEAVIgwAIQgQBagWA0gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgEQAsgRAzAAIAEAVQg7ACgiAOg");
	this.shape_578.setTransform(337.775,21.6);

	this.shape_579 = new cjs.Shape();
	this.shape_579.graphics.f("#FF66CC").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKANAAQARAAANAMQAOAOAFAfQAQgCAMgMQAMgMAAgUQAAgWgOgOQgNgMgcAAQggAAgTAMQgRANgcAfIgRgPQBJhIAlgxIhCAHIgHgXQAxAAAmgFIAJgEIALALQALAKgPADIg9BEQAVgFAOAAQAmAAATASQASASAAAcQAAAdgQARQgZAYglAAQgiAAgRgQgAgXA1QgGAFAAAGQAAAJAIAJQALAKAPAAIAJAAQgDgbgJgJQgHgHgHAAQgHAAgEAEg");
	this.shape_579.setTransform(297.2,21.925);

	this.shape_580 = new cjs.Shape();
	this.shape_580.graphics.f("#FF66CC").s().p("AAXBYQAhgMAPgOQAPgPAAgZQAAgcgPgPQgUgTgegCQgMAqgVAsIASAXIgOALIgPgQQgIAOgJAJQgNANgOAAQgOAAgMgMQgNgNAAgYQAAgmAngnQgGgegEgcIATAAQAKACgIAHQADAVADAQQAbgRAagDQAEgPAEgfIAVAFQAKAEgKAEIgHAhQAlABAWAXQAXAXAAAkQAAAjgUATQgTATggALgAhWAyQAAAOAIAJQAGAEAFAAQAGABAHgIQAFgGAMgSQgNgVgKgeQgaAdAAAagAgsgUQAKAhAJAOQASggAHgjQgYAEgUAQg");
	this.shape_580.setTransform(273.35,21.6);

	this.shape_581 = new cjs.Shape();
	this.shape_581.graphics.f("#FF66CC").s().p("AgVBqQgiAAgNgOQgNgNAAgRQAAgWAQgQQAMgNAcgPQgGgPgBgSIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLAMAAAMQAAAJAHAHQAHAHAXAAIBgAAIAAAXg");
	this.shape_581.setTransform(251.275,21.55);

	this.shape_582 = new cjs.Shape();
	this.shape_582.graphics.f("#FF66CC").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQANgNQAVgUAmgRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgRgSQAwgcARgkIg5AFIgFgVIBGgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAjgDAigFIADAVIhOAGQgKAVgLAMQANgEALAAQANAAAHAIQAHAGAAAPIBGgWIAHAXQgoAGgjAOIAAAsIgUAAIAAgkQgdAOgJAJQgMALAAALQABAHAFAGQAIAHAUAAIBVAAIAAATg");
	this.shape_582.setTransform(229.6,21.925);

	this.shape_583 = new cjs.Shape();
	this.shape_583.graphics.f("#FF66CC").s().p("AhVBcQB+geAGhpIiXAAIAAgWICVAAIAbATQgFB6iFAmgAA4hAQgIgIAAgMQAAgMAIgJQAJgIAMAAQAMAAAIAIQAIAJAAAMQAAAMgIAIQgIAIgMAAQgMAAgJgIgABAhhQgGAFAAAIQAAAIAGAFQAFAFAIAAQAIAAAFgFQAFgFAAgIQAAgIgFgFQgFgFgIAAQgIAAgFAFg");
	this.shape_583.setTransform(207.525,20.525);

	this.shape_584 = new cjs.Shape();
	this.shape_584.graphics.f("#FF66CC").s().p("AhwALIAAgVIDhAAIAAAVg");
	this.shape_584.setTransform(183.225,21.85);

	this.shape_585 = new cjs.Shape();
	this.shape_585.graphics.f("#FF66CC").s().p("AgsBWQAqghAAg4IAAgNIhlAAIAAgXIDPAAIAAAXIhTAAIAAANQAAA/gtAqgAhDhOIAAgXICHAAIAAAXg");
	this.shape_585.setTransform(158.775,22.875);

	this.shape_586 = new cjs.Shape();
	this.shape_586.graphics.f("#FF66CC").s().p("AhlAJQAAgsALhAIAUAFQAMACgLAIQgKA6AAAjQAAAoAEAwIgXADQgDg1AAgmgAAuBQQguAAgggeIANgSQAbAbAmgBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgChFAIg");
	this.shape_586.setTransform(118.65,22.05);

	this.shape_587 = new cjs.Shape();
	this.shape_587.graphics.f("#FF66CC").s().p("AhDBZQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRgAgOhFIAKgOQAUAMATANIgKAOIgngZgAAGhcIAKgNIAnAaIgKAMIgngZg");
	this.shape_587.setTransform(96.825,21.8);

	this.shape_588 = new cjs.Shape();
	this.shape_588.graphics.f("#FF66CC").s().p("AggBeQgKgLAAgQQAAgOAIgJQAMgMAXABQAOAAANACQACgigCgjIhKAFIAAgUIBIgFQgBgcgDgWIAVAAQALACgJAFIACAqIA3gDIAAAVIg1ACQACAmgCAnQAfALAcAUIgMAUQgVgRgagMQAAASgLAMQgMAMgYgBQgWABgMgMgAgSA5QgFAFAAAFQAAAIAEAEQAHAIANAAQAPAAAGgIQAHgIgBgPQgRgFgKAAQgNAAgGAGgAhrAiQAAhRAMgyIAWAFQAHACgIAFQgLAjAABUQAAAnAFAXIgXAEQgEgcAAgmg");
	this.shape_588.setTransform(73.775,21.85);

	this.shape_589 = new cjs.Shape();
	this.shape_589.graphics.f("#FF66CC").s().p("AhYBYQgkgkAAg0QAAgzAkgkQAlglAzAAQA0AAAlAlQAkAkAAAzQAAA0gkAkQglAlg0AAQgzAAglglgAhQhQQgiAhAAAvQAAAwAiAhQAhAiAvAAQAwAAAhgiQAighAAgwQAAgvgighQghgigwABQgvgBghAigAgtBKQgMgMgCgUIAZAAQACALAFAGQAJAIAPAAQAPAAAKgJQAHgIAAgOQAAgNgHgJQgLgKgbAAIAAgUQAaABAIgIQAIgIgBgLQABgNgJgIQgGgGgMAAQgOAAgJAIQgGAHgDAIIgaAAQAEgQALgLQAQgRAcAAQAXAAAOAPQANAMAAARQAAATgJAJQgLALgOACQASAEAJAHQAMAMAAARQAAAXgOAOQgRAQgbAAQgcAAgOgOg");
	this.shape_589.setTransform(29.85,21.95);

	this.instance_8 = new lib.矢印();
	this.instance_8.setTransform(190.3,143.1,0.43,1,-64.7155,0,0,15,62);

	this.shape_590 = new cjs.Shape();
	this.shape_590.graphics.f("#FF66CC").s().p("AgzAiQgEgJAAgdQAAgXACgWIAMADQAGACgGAEQgCATAAARQAAAWACAIQADAKAGAAQAGAAAEgJIAGgNIAKAIQgEAMgFAHQgJAJgHAAQgNAAgHgQgAAOgiIAMgHQAZAaAFAjIgPAEQgGgmgVgUg");
	this.shape_590.setTransform(141.05,348.3);

	this.shape_591 = new cjs.Shape();
	this.shape_591.graphics.f("#FF66CC").s().p("AgSA3QgGgFABgJQgBgHAGgFQAHgIAMAAQAKAAAFACIAAggIAKAAQAGABgFADIAAAfQAOAEAOAIIgGAKQgMgHgKgDQgCALgFAGQgGAGgMAAQgOAAgGgGgAgKAjQgCACAAAEQAAAEACACQAEADAGAAQAIAAAEgDQAEgFAAgIQgGgDgJAAQgHAAgEAEgAg4AfQARgeAIgXIgWABIgCgMIAbgBIAHgaIAKADQAGACgGADIgFARIASgEIADAMQgOADgLABQgIAagRAhgAAQgcIAEgLIAlANIgFAMQgXgKgNgEg");
	this.shape_591.setTransform(140.65,335.475);

	this.shape_592 = new cjs.Shape();
	this.shape_592.graphics.f("#FF66CC").s().p("AgQA6IgEgMIANAAQAaAAAIgHQAFgGABgIQAAgGgGgGQgFgFgMAAQgXAAgTAYIgLgBIAGg6IALADQAGACgGACIgDAiQASgPAZAAQAOAAAJAIQAHAHAAALQAAANgJAJQgMALgdAAgAgggvIAFgKIApANIgGALQgSgIgWgGg");
	this.shape_592.setTransform(140.9,321.525);

	this.shape_593 = new cjs.Shape();
	this.shape_593.graphics.f("#FF66CC").s().p("AgGA8QgWAAgIgIQgHgHAAgKQAAgJAGgGQAJgJAcAAQAKAAAJACIgNgPQgYACggAAIgBgKQAcAAAXgDIgFgNQgUABgVAAIgBgLQAWABASgCQgDgJgBgNIALAAQAFABgFADIADARQAOgCAPgEIAEALIgeAFIAGAOQASgDARgFIAFAMIgiAGQAJAKANAJIgKAKQgTgFgLAAQgVAAgHAHQgEAEAAAEQAAAGAEADQAEAEAUAAIAgAAIgBAMg");
	this.shape_593.setTransform(140.8,307.425);

	this.shape_594 = new cjs.Shape();
	this.shape_594.graphics.f("#FF66CC").s().p("AgRAyQgFgFAAgJQAAgIAEgEQAHgHAMAAQAHAAAHACQABgSgBgTIgnADIAAgMIAmgCQAAgPgCgMIALAAQAGABgEAEIABAWIAdgBIAAALIgcABQABATgBAWQAQAFAPAMIgGAKQgMgJgNgHQAAALgGAFQgHAHgMAAQgMAAgHgHgAgJAfQgDADAAACQAAAEADACQADAFAHAAQAIAAADgFQAEgDgBgJQgJgCgFAAQgHAAgDADgAg5ATQAAgsAGgaIANACQADABgEACQgGAUAAAtQAAAUADANIgNACQgCgPAAgUg");
	this.shape_594.setTransform(140.925,279);

	this.shape_595 = new cjs.Shape();
	this.shape_595.graphics.f("#FF66CC").s().p("AgyA3QAOgjAGglIgXABIgCgLIAbgBIAEgdIALACQAGACgFACIgFAWQANgBAJgDIADALIgaAEQgIAwgMAcgAAgA5QgVAAgRgKIAFgJQANAHAUAAIAYAAIAAAMgAABgBQAXgKAbAAIADALQggABgSAIg");
	this.shape_595.setTransform(140.425,265.125);

	this.shape_596 = new cjs.Shape();
	this.shape_596.graphics.f("#FF66CC").s().p("AgkAuQgGgIgBgTIAAhJIAMAAQAFABgEAEIAABEQAAANAFAFQAGAGAMAAQAUAAAWgYIAIAKQgXAagbAAQgTAAgKgJg");
	this.shape_596.setTransform(141.55,250.65);

	this.shape_597 = new cjs.Shape();
	this.shape_597.graphics.f("#FF66CC").s().p("AAIAvIAAhIIgbAAIAAgIQAXABAHgOIAJAAIAABdg");
	this.shape_597.setTransform(140,222.15);

	this.shape_598 = new cjs.Shape();
	this.shape_598.graphics.f("#FF66CC").s().p("AgzAjQgEgKAAgdQAAgWACgXIALADQAHACgGAEQgCATAAARQAAAVACAJQADAKAGAAQAGAAAFgJIAFgNIAKAIQgEANgGAGQgHAJgIAAQgOAAgGgPgAAPgjIALgGQAYAZAGAkIgOAEQgIgmgTgVg");
	this.shape_598.setTransform(104.9,319.65);

	this.shape_599 = new cjs.Shape();
	this.shape_599.graphics.f("#FF66CC").s().p("AgSA3QgFgFAAgJQAAgHAFgFQAHgIANAAQAJAAAFACIAAggIAKAAQAGABgEADIAAAfQANAEAPAIIgHAKQgMgHgJgDQgCALgGAGQgGAGgMAAQgOAAgGgGgAgKAjQgCACAAAEQAAAEACACQADADAIAAQAHAAAEgDQAEgFAAgIQgGgDgIAAQgIAAgEAEgAg4AfQARgeAHgXIgVABIgCgMIAbgBIAHgaIAKADQAFACgFADIgFARIASgEIADAMQgOADgLABQgIAagRAhgAAQgcIAEgLIAlANIgFAMQgXgKgNgEg");
	this.shape_599.setTransform(104.5,306.825);

	this.shape_600 = new cjs.Shape();
	this.shape_600.graphics.f("#FF66CC").s().p("AgMA/QgWAAgJgIQgGgGAAgLQAAgJAGgFQAJgJAdAAQAJAAAJABIgNgQQgZADgfAAIgBgKQAcABAYgDIgGgOQgUACgWAAIgBgLQAXAAASgCQgDgJgCgMIAMAAQAGABgFACIADARQANgCAPgEIADAMIgdAEIAGAOQASgDARgEIAFALQgOADgUADQAJAKANAKIgKAJQgTgFgLABQgWAAgGAGQgEAEAAAEQAAAGADADQAFAEAUABIAgAAIgCALgAAWgrIAGgHIAXAPIgGAIQgMgKgLgGgAAeg3IAGgIQAMAIAKAJIgFAHQgMgKgLgGg");
	this.shape_600.setTransform(105.275,292.55);

	this.shape_601 = new cjs.Shape();
	this.shape_601.graphics.f("#FF66CC").s().p("AgZA3QAagQABgRQgGADgIAAQgIAAgFgEQgHgHAAgIQAAgIAHgHQAGgGAKAAQAHAAAEACIAAgMIg7ADIgCgLIA9gDIAAgaIAKAAQAHACgGADIAAAVIAvgEIAAAMIgvACIAAAVQACAJABAMQgBAcgeATgAgSgCQgDACAAAGQAAAFADACQACADAHAAQAFAAAEgEQACgDAAgFQAAgEgCgDQgCgDgGAAQgGAAgEAEg");
	this.shape_601.setTransform(104.25,278.975);

	this.shape_602 = new cjs.Shape();
	this.shape_602.graphics.f("#FF66CC").s().p("AgCA0QASgVAAgdIAAgPIgmACIAAgMQASABAUgCIAAgiIAKAAQAFACgEADIAAAcQAOgBAMgCIACALIgcADIAAASQAAAggSAWgAg1ACQgBgfAGgXIAKADQAHABgGAEQgFAXAAAXQAAAUAEAWIgLACQgEgUAAgYg");
	this.shape_602.setTransform(104.95,264.55);

	this.shape_603 = new cjs.Shape();
	this.shape_603.graphics.f("#FF66CC").s().p("AgVAtQAoAAANgOQAIgIAAgMQAAgLgJgJQgGgHgQAAQgOAAgSAHQgOAFgRAHIgGgOIAfgIQAbgIAMAAQAWAAALAKQAJALABAQQAAATgKAKQgSASgrABgAAVgqIAGgHQAMAIAHAIIgHAHQgGgIgMgIgAAkgyIAHgHQAJAHAJAKIgHAGIgSgQg");
	this.shape_603.setTransform(104.8,249.825);

	this.shape_604 = new cjs.Shape();
	this.shape_604.graphics.f("#FF66CC").s().p("Ag8A1QAQgZAMgnIgYAEIgBgNIAbgCQAFgRAEgRIALAEQAHADgHACIgGAYIANAAQAGgBAEAEQAHAHAAAWQAAAggKAJQgEAFgHABQgKgBgLgLIAHgLQAJAJAFAAQADAAABgCQAGgGAAgcQAAgOgDgDQgCgBgEgBIgOABQgMAogQAdgAAVgbIAKgHQAWAXAIAgIgMAEQgKgjgSgRg");
	this.shape_604.setTransform(104.4,236.45);

	this.shape_605 = new cjs.Shape();
	this.shape_605.graphics.f("#FF66CC").s().p("AgIA7IgEgMQAlABAJgJQAFgFAAgIQAAgGgFgGQgFgFgLAAQgOAAgKAGQgHADgPANIgKgIIAGgHQAGgSAEgTIgbABIgBgLIAegBQADgMABgOIAKADQAGABgFADIgDASIAhgFIACALIgmAEIgHAgQASgJAQAAQATAAAJAIQAHAHAAANQAAAMgHAIQgMALglAAIgDAAg");
	this.shape_605.setTransform(104.225,222.626);

	this.shape_606 = new cjs.Shape();
	this.shape_606.graphics.f("#FF66CC").s().p("AgHA+QgRAAgHgHQgFgGgBgIQAAgIAIgIQALgLATgIQAAgGgBgCQgCgCgIAAQgLAAgWASIgJgJQAagPAJgTIgeACIgDgLIAmgBIAGgWIAKADQAFACgFACIgFAOQATgBASgDIACALIgqAEQgGALgFAGQAHgCAGAAQAGAAAEAEQADAEABAHIAmgLIADAMQgVADgTAHIAAAYIgLAAIAAgTQgPAHgFAFQgGAGAAAGQAAAEADADQAEAEALAAIAtAAIAAAKg");
	this.shape_606.setTransform(104.65,194.925);

	this.shape_607 = new cjs.Shape();
	this.shape_607.graphics.f("#FF66CC").s().p("AgSAtQAoABAKgLQAGgFAAgKQAAgKgFgGQgGgFgOAAQghAAgTAcIgKgJQAkgiAPgbIgjAFIgEgMQAUAAAbgEIADgBIAHAGQAFAEgHABIgcAlQAPgEAKABQARgBAKAJQAIAIAAAOQAAAOgJAJQgNANgoABg");
	this.shape_607.setTransform(104.525,180.7);

	this.shape_608 = new cjs.Shape();
	this.shape_608.graphics.f("#FF66CC").s().p("AgOAuQgRAAgHgGQgGgHAAgLQAAgGACgIIANACQgDAJAAADQAAAFADAEQAEADALAAIA7AAIAAAMgAgkghIAAgMIBGAAIAAAMg");
	this.shape_608.setTransform(104.525,165.975);

	this.shape_609 = new cjs.Shape();
	this.shape_609.graphics.f("#FF66CC").s().p("AgLA5QgSAAgHgHQgHgHAAgKQAAgMAIgIQAHgHAPgIQgDgIAAgKIgDgkIAMAAQAGABgFADIABAaQABAMADAHQAOgGAagHIAFAOQgzAIgRARQgGAGAAAIQAAAEAEAEQAEAEAMAAIAzAAIAAAMg");
	this.shape_609.setTransform(104.325,152.35);

	this.shape_610 = new cjs.Shape();
	this.shape_610.graphics.f("#FF66CC").s().p("AgyA3QAOgjAGglIgXABIgCgLIAbgBIAEgdIALACQAGACgFACIgFAWQANgBAJgDIADALIgaAEQgIAwgMAcgAAgA5QgVAAgRgKIAFgJQANAHAUAAIAYAAIAAAMgAABgBQAXgKAbAAIADALQggABgSAIg");
	this.shape_610.setTransform(104.275,138.475);

	this.shape_611 = new cjs.Shape();
	this.shape_611.graphics.f("#FF66CC").s().p("AgPAYQAiAAALgLQAGgGAAgKQAAgKgIgHQgEgEgLgBQgLABgMAEIgfALIgFgLIAfgKQAQgFAOAAQAOAAAIAIQAKAKAAAOQAAAPgIAJQgPAOgiABg");
	this.shape_611.setTransform(105.7,122.65);

	this.shape_612 = new cjs.Shape();
	this.shape_612.graphics.f("#FF66CC").s().p("AgGA8QgWAAgJgIQgGgHAAgKQAAgJAGgGQAJgJAcAAQAKAAAJACIgNgPQgYACgfAAIgCgKQAcAAAXgDIgEgNQgUABgWAAIgBgLQAWABASgCQgDgJgBgNIALAAQAFABgFADIADARQAOgCAPgEIADALIgdAFIAHAOQARgDARgFIAFAMIgiAGQAJAKANAJIgJAKQgUgFgLAAQgVAAgHAHQgEAEAAAEQAAAGADADQAFAEAUAAIAgAAIgCAMg");
	this.shape_612.setTransform(104.65,110.775);

	this.shape_613 = new cjs.Shape();
	this.shape_613.graphics.f("#FF66CC").s().p("AgjAvIAAgLQADgHAIgJQAJgJAZgRQAKgHAAgHQAAgGgEgEQgEgEgKgBQgKAAgFAGQgGAFgBANIgOAAQABgRAJgIQAKgLAQABQAQgBAJAKQAHAGAAAKQAAAOgOAIIgZASQgHAGgJAKIA6AAIAAAMg");
	this.shape_613.setTransform(104.5,81.5);

	this.shape_614 = new cjs.Shape();
	this.shape_614.graphics.f("#FF66CC").s().p("AgXAOQgJgHAAgFQAAgGAGgFQAjgiAKgQIAKAHQAFAGgHgCQgJANgiAgQAAABgBAAQAAABAAABQgBAAAAAAQAAAAAAABQAAAAAAABQAAABABAAQAAABAAAAQABABAAAAQAeAYATAVIgKAKQgTgWgbgYg");
	this.shape_614.setTransform(413.625,358.3);

	this.shape_615 = new cjs.Shape();
	this.shape_615.graphics.f("#FF66CC").s().p("AgyA2QgFgGAAgHQAAgQAJgKQAIgHAMgHIAAgWIgaABIgBgLQALAAAQgBIAAgbIAKAAQAFABgFADIAAAVQAMgBAJgFIADAMIgYAGIAAAUQAPgDAIAAQAXAAALALQAKAJAAANQAAANgHAHQgIAHgMAAQgMAAgGgFQgGgGgCgGIAJgGQACAEAFAFQADAEAHAAQAGAAAFgFQAEgEAAgIQAAgJgHgHQgIgIgPABQgLAAgOADIAAAdQAAALgGAGQgGAGgJAAQgHAAgGgGgAgmAXQgHAGAAALQAAAFACACQADACAEABQAKgBAAgPIAAgVQgIAFgEAFgAAUglIAIgJQASAMAKAMIgJAIQgNgNgOgKg");
	this.shape_615.setTransform(414.325,344.5);

	this.shape_616 = new cjs.Shape();
	this.shape_616.graphics.f("#FF66CC").s().p("AgGAmQgMgNAAgSQAAgZATgPIg0AIIgDgMQA2gEA1gKIACANQgTAAgLAEQgMAEgLALQgJAKAAAPQAAAOAHAIQALALAgABIgFAMQghgCgLgMg");
	this.shape_616.setTransform(413.85,330.125);

	this.shape_617 = new cjs.Shape();
	this.shape_617.graphics.f("#FF66CC").s().p("AgjAuQgIgIABgTIAAhJIALAAQAFABgEADIAABFQAAANAFAFQAGAGAMAAQAUAAAWgYIAIAKQgXAagaAAQgUAAgJgJg");
	this.shape_617.setTransform(415,315.65);

	this.shape_618 = new cjs.Shape();
	this.shape_618.graphics.f("#FF66CC").s().p("AgOAuQgRAAgHgGQgGgHAAgLQAAgGACgIIANACQgDAJAAADQAAAFADAEQAEADALAAIA7AAIAAAMgAgkghIAAgMIBGAAIAAAMg");
	this.shape_618.setTransform(414.125,301.625);

	this.shape_619 = new cjs.Shape();
	this.shape_619.graphics.f("#FF66CC").s().p("AAEApQASgGALgLQALgLAAgOQAAgRgMgMQgLgLgYABIAJAFQAHADgHADQgIA2gNANQgHAHgIAAQgIAAgGgFQgNgNAAgUQABgXARgRQASgSAaAAQAYAAANANQAPAQABAUQgBAWgOAOQgJAJgTAJgAgegaQgOAOAAAUQAAANAIAIQACACADAAQAEAAADgEQAMgNAHg1QgOADgLAKg");
	this.shape_619.setTransform(413.9,288.375);

	this.shape_620 = new cjs.Shape();
	this.shape_620.graphics.f("#FF66CC").s().p("Ag8A0QAQgYAMgnIgYAEIgBgNIAbgBQAFgRAEgSIALAEQAHADgHACIgGAZIANgBQAGAAAEADQAHAHAAAWQAAAfgKAKQgEAGgHAAQgKAAgLgNIAHgKQAJAJAFAAQADAAABgCQAGgGAAgcQAAgOgDgDQgCgBgEgBIgOABQgMAogQAdgAAVgbIAKgHQAWAXAIAgIgMAEQgKgjgSgRg");
	this.shape_620.setTransform(414,260.1);

	this.shape_621 = new cjs.Shape();
	this.shape_621.graphics.f("#FF66CC").s().p("AgRAfQAogBANgOQAIgHAAgLQAAgNgIgJQgHgGgQAAQgNAAgTAGIgfANIgGgPIAfgJQAagHANAAQAWAAALALQAKAKAAASQAAARgKAKQgSASgrABg");
	this.shape_621.setTransform(413.975,245.05);

	this.shape_622 = new cjs.Shape();
	this.shape_622.graphics.f("#FF66CC").s().p("AgXAOQgJgHAAgFQAAgGAGgFQAjghAKgRIAKAHQAFAGgHgCQgJANgiAgQAAABgBAAQAAABAAABQgBAAAAAAQAAAAAAABQAAAAAAABQAAABABAAQAAABAAAAQABABAAAAQAeAYATAVIgKAKQgTgWgbgYg");
	this.shape_622.setTransform(413.625,232.3);

	this.shape_623 = new cjs.Shape();
	this.shape_623.graphics.f("#FF66CC").s().p("AgzAjQgEgKAAgeQAAgVACgXIALADQAHABgGAEQgCAVAAAQQAAAWACAJQADAJAGAAQAGAAAFgJIAFgNIAKAIQgEANgGAGQgHAJgIAAQgOAAgGgPgAAPgjIALgGQAYAaAGAjIgOAEQgIglgTgWg");
	this.shape_623.setTransform(414.5,217.3);

	this.shape_624 = new cjs.Shape();
	this.shape_624.graphics.f("#FF66CC").s().p("AgHA+QgRAAgHgHQgFgGgBgIQAAgIAIgIQALgLATgIQAAgGgBgCQgCgCgIAAQgLAAgWASIgJgJQAagPAJgTIgeACIgDgLIAmgBIAGgWIAKADQAFACgFACIgFAOQATgBASgDIACALIgqAEQgGALgFAGQAHgCAGAAQAGAAAEAEQADAEABAHIAmgLIADAMQgVADgTAHIAAAYIgLAAIAAgTQgPAHgFAFQgGAGAAAGQAAAEADADQAEAEALAAIAtAAIAAAKg");
	this.shape_624.setTransform(414.25,190.575);

	this.shape_625 = new cjs.Shape();
	this.shape_625.graphics.f("#FF66CC").s().p("AgkArQgFgGAAgHQAAgHAFgFQAHgHALAAIAMABQAAgcgDgeIAJAAQAGABgFADIABAXQATgBAPgDIAAAJQgSADgQAAIABAZQAXAHAQAIIgFAKQgTgKgPgFQgBALgFAGQgGAGgMAAQgKAAgFgEgAgdAYQgDADAAADQAAAIAMAAQAGAAAEgDQAEgEAAgJIgMgBQgIAAgDADg");
	this.shape_625.setTransform(415.275,174.975);

	this.shape_626 = new cjs.Shape();
	this.shape_626.graphics.f("#FF66CC").s().p("AgjAuQgIgIABgTIAAhJIALAAQAFABgEADIAABFQAAANAFAFQAGAGAMAAQAUAAAWgYIAIAKQgXAagaAAQgUAAgJgJg");
	this.shape_626.setTransform(415,161.65);

	this.shape_627 = new cjs.Shape();
	this.shape_627.graphics.f("#FF66CC").s().p("AgTA4QgGgGAAgJQAAgHAFgFQAGgGANAAQAHAAAHABQABgTgBgSIgoADIAAgLIAngCQgBgQgCgMIAMAAQAGABgFADIABAXIAegCIAAAMIgdABQABAUgBAVQARAGAPAKIgHALQgLgJgOgGQAAAJgGAHQgGAGgMAAQgNAAgGgGgAgLAjQgDADAAADQAAAFACACQAEADAHAAQAHAAADgDQAEgFAAgIQgKgCgEgBQgHAAgDADgAg8AXQAAgqAHgcIAMACQAEADgFACQgGASAAAtQAAAWADAMIgMACQgDgPAAgVgAAbgrIAGgHQALAGAJAHIgGAHQgLgJgJgEgAAkg2IAFgHQAMAHAIAGIgGAHQgKgIgJgFg");
	this.shape_627.setTransform(414.625,148.05);

	this.shape_628 = new cjs.Shape();
	this.shape_628.graphics.f("#FF66CC").s().p("AgSA3QgFgFAAgJQAAgHAFgFQAHgIANAAQAJAAAFACIAAggIAKAAQAGABgEADIAAAfQANAEAPAIIgHAKQgMgHgJgDQgCALgGAGQgGAGgMAAQgOAAgGgGgAgKAjQgCACAAAEQAAAEACACQADADAIAAQAHAAAEgDQAEgFAAgIQgGgDgIAAQgIAAgEAEgAg4AfQARgeAIgXIgWABIgCgMIAbgBIAHgaIAKADQAFACgFADIgFARIASgEIADAMQgOADgLABQgIAagRAhgAAQgcIAEgLIAlANIgFAMQgXgKgNgEg");
	this.shape_628.setTransform(414.1,134.475);

	this.shape_629 = new cjs.Shape();
	this.shape_629.graphics.f("#FF66CC").s().p("AgQA6IgEgMIANAAQAbAAAGgHQAHgGAAgIQgBgGgFgGQgFgFgLAAQgXAAgUAYIgLgBIAGg6IALADQAGACgGACIgEAiQATgPAZAAQAOAAAJAIQAHAHAAALQAAANgKAJQgLALgdAAgAgfgvIAEgKIApANIgGALQgTgIgUgGg");
	this.shape_629.setTransform(414.35,120.525);

	this.shape_630 = new cjs.Shape();
	this.shape_630.graphics.f("#FF66CC").s().p("AgzAiQgEgJAAgdQAAgXACgWIALADQAHACgGAEQgCATAAARQAAAWACAIQADAKAGAAQAGAAAFgJIAFgNIAKAIQgEAMgGAHQgHAJgIAAQgOAAgGgQgAAPgiIALgHQAYAaAGAjIgOAEQgIgmgTgUg");
	this.shape_630.setTransform(414.5,105.3);

	this.shape_631 = new cjs.Shape();
	this.shape_631.graphics.f("#FF66CC").s().p("AgyA3QAOgjAGglIgXABIgCgLIAbgBIAEgdIALACQAGACgFACIgFAWQANgBAJgDIADALIgaAEQgIAwgMAcgAAgA5QgVAAgRgKIAFgJQANAHAUAAIAYAAIAAAMgAABgBQAXgKAbAAIADALQggABgSAIg");
	this.shape_631.setTransform(413.875,92.125);

	this.shape_632 = new cjs.Shape();
	this.shape_632.graphics.f("#FF66CC").s().p("AgSAzQgHgHAAgKQAAgGAFgFQAGgGAHAAQAJAAAGAHQAIAHACARQAJgBAGgGQAHgHgBgLQAAgMgGgHQgIgGgPAAQgRAAgKAGQgJAHgPARIgJgJQAngmAUgaIgjAEIgFgNQAcAAATgDIAFgCIAGAGQAGAGgIABIggAlQAKgDAHAAQAWAAAKAKQAJAJAAAPQAAAQgIAJQgNANgVAAQgSAAgJgJgAgNAdQgCACAAAEQAAAFAFAEQAFAFAHAAIAGAAQgCgOgFgFQgDgDgEAAQgEAAgDACg");
	this.shape_632.setTransform(431.95,232.575);

	this.shape_633 = new cjs.Shape();
	this.shape_633.graphics.f("#FF66CC").s().p("AAMAvQASgGAIgHQAIgIAAgOQAAgOgIgJQgLgKgQgBQgGAWgLAYIAJAMIgHAGIgIgIQgEAHgFAFQgHAHgIAAQgHAAgHgHQgHgHAAgNQAAgUAVgUQgDgRgCgPIAKAAQAFABgEAEIAEAUQAOgJAOgCIAEgZIALADQAGACgGADIgEARQAUABANAMQAMAMAAATQAAATgLALQgKAKgSAGgAguAbQAAAIAEAEQADADADAAQADAAAEgEIAJgNQgHgLgFgQQgOAPAAAOgAgXgKQAFARAFAIQAJgRAEgTQgNACgKAJg");
	this.shape_633.setTransform(432.025,218.125);

	this.shape_634 = new cjs.Shape();
	this.shape_634.graphics.f("#FF66CC").s().p("AgLA5QgSAAgHgHQgHgHAAgJQAAgNAIgIQAHgHAPgHQgDgJAAgKIgDgkIAMAAQAGABgFADIABAaQABAMADAHQAOgGAagHIAFAOQgzAIgRARQgGAHAAAHQAAAEAEAEQAEAEAMAAIAzAAIAAAMg");
	this.shape_634.setTransform(431.925,204);

	this.shape_635 = new cjs.Shape();
	this.shape_635.graphics.f("#FF66CC").s().p("AgHA+QgRAAgHgHQgFgGgBgIQAAgIAIgIQALgLATgIQAAgGgBgCQgCgCgIAAQgLAAgWASIgJgJQAagPAJgTIgeACIgDgLIAmgBIAGgWIAKADQAFACgFACIgFAOQATgBASgDIACALIgqAEQgGALgFAGQAHgCAGAAQAGAAAEAEQADAEABAHIAmgLIADAMQgVADgTAHIAAAYIgLAAIAAgTQgPAHgFAFQgGAGAAAGQAAAEADADQAEAEALAAIAtAAIAAAKg");
	this.shape_635.setTransform(432.25,190.575);

	this.shape_636 = new cjs.Shape();
	this.shape_636.graphics.f("#FF66CC").s().p("AguAxQBEgQADg3IhRAAIAAgMIBQAAIAPAKQgDBBhHAUgAAegiQgEgEAAgHQAAgGAEgFQAEgEAHAAQAHAAAEAEQAEAFABAGQgBAHgEAEQgEAEgHAAQgHAAgEgEgAAig0QgCADgBAEQABAFACACQADADAEAAQAFAAADgDQACgCAAgFQAAgEgCgDQgDgDgFAAQgEAAgDADg");
	this.shape_636.setTransform(433,175.825);

	this.shape_637 = new cjs.Shape();
	this.shape_637.graphics.f("#FF66CC").s().p("AgGA+IAAh7IALAAQAFABgFADIAAB3g");
	this.shape_637.setTransform(432.144,162.55);

	this.shape_638 = new cjs.Shape();
	this.shape_638.graphics.f("#FF66CC").s().p("AgYAuQAYgRAAgeIAAgIIg3AAIAAgLIBvAAIAAALIgtAAIAAAIQAAAhgYAWgAgjgqIAAgMIBIAAIAAAMg");
	this.shape_638.setTransform(431.95,148.55);

	this.shape_639 = new cjs.Shape();
	this.shape_639.graphics.f("#FF66CC").s().p("Ag2AFQAAgYAGgiIALADQAGABgGAEQgEAgAAASQAAAVABAaIgMABQgCgcAAgUgAAZArQgZAAgQgRIAGgJQAPAOAUAAIAeAAIAAAMgAgMgjQAmgEAWABIAAALQgYAAgkAEg");
	this.shape_639.setTransform(432.1,119.85);

	this.shape_640 = new cjs.Shape();
	this.shape_640.graphics.f("#FF66CC").s().p("AgjAwQgIgHABgUIAAhJIALAAQAFABgEAEIAABEQAAANAFAFQAGAGAMAAQAUAAAWgYIAIAKQgXAagaAAQgUAAgJgJgAgHglIAFgHIAVAOIgGAHIgUgOgAADgxIAGgHIAVAOIgGAHIgVgOg");
	this.shape_640.setTransform(433,105.425);

	this.shape_641 = new cjs.Shape();
	this.shape_641.graphics.f("#FF66CC").s().p("AgRAyQgFgFAAgJQAAgHAEgFQAHgHAMABQAHAAAHABQABgTgBgRIgnACIAAgLIAmgDQAAgPgCgMIALAAQAGABgEAEIABAWIAdgCIAAAMIgcABQABAUgBAUQAQAHAPAKIgGALQgMgJgNgGQAAAJgGAGQgHAHgMAAQgMAAgHgHgAgJAeQgDADAAADQAAAFADABQADAFAHAAQAIAAADgFQAEgEgBgIQgJgDgFABQgHAAgDACgAg5ATQAAgrAGgbIANABQADACgEADQgGASAAAuQAAAUADANIgNACQgCgPAAgUg");
	this.shape_641.setTransform(432.375,92);

	this.shape_642 = new cjs.Shape();
	this.shape_642.graphics.f("#FF66CC").s().p("AgZAnQgJgIgCgQIAPAAQAAALAGAFQAGAHAMAAQALAAAFgGQAFgFAAgGQAAgJgFgFQgFgFgSABIAAgLQARAAAFgFQAEgFAAgFQAAgFgEgEQgEgFgLAAQgKAAgHAHQgEAEgBAIIgOAAQABgMAJgIQAJgKARAAQARAAAHAIQAHAHAAAKQAAAJgGAGQgDAEgGACQAHABAEADQAHAHAAALQAAAMgJAIQgIAJgRAAQgTAAgJgKg");
	this.shape_642.setTransform(431.925,63.175);

	this.shape_643 = new cjs.Shape();
	this.shape_643.graphics.f("#FFFF00").s().p("AhEBOQgKgKABgNQgBgMAKgKQANgMAVAAQALAAAKACQgBg2gDg4IASAAQAKACgIAGIABAqQAjgBAbgFIAAAQQggAGgeAAIABAvQAsAMAdAPIgJASQgkgSgcgIQAAATgKAMQgNAMgWAAQgTAAgJgKgAg4AsQgEAFAAAGQgBAQAXgBQAMABAGgHQAHgGAAgRQgMgDgJAAQgPAAgHAGg");
	this.shape_643.setTransform(378.55,20.95);

	this.shape_644 = new cjs.Shape();
	this.shape_644.graphics.f("#FFFF00").s().p("AhDBVQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAJQALAMAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRg");
	this.shape_644.setTransform(359.675,18.8);

	this.shape_645 = new cjs.Shape();
	this.shape_645.graphics.f("#FFFF00").s().p("AhDBVQgNgOAAglIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAJQALAMAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRg");
	this.shape_645.setTransform(316.625,18.8);

	this.shape_646 = new cjs.Shape();
	this.shape_646.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAGASQAEAQALABQAKgBAJgPIAKgZIAUAOQgJAXgKANQgPARgNAAQgaAAgMgegAAbhCIAVgLQAuAvAKBDIgbAHQgMhGgmgog");
	this.shape_646.setTransform(293.75,18.8);

	this.shape_647 = new cjs.Shape();
	this.shape_647.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgOQALgLAAgOQAAgMgKgKQgJgJgVAAQgsAAglAsIgUgDIALhrIAWAEQAKAEgKAEIgHBBQAjgdAtAAQAbAAAQAOQAOAOAAAVQAAAYgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwASIgKAUQgkgPgogMg");
	this.shape_647.setTransform(270.925,18.4);

	this.shape_648 = new cjs.Shape();
	this.shape_648.graphics.f("#FFFF00").s().p("AAMBwQg0AAgVgVQgPgQAAgTQAAgTALgLQATgTAmAAQAmAAAFAEQgYgdgJgVQgoADgpAAIgGgVQAxAAAfgCQgKgcgFgYIAWAAQAJACgHAGQAEATAIAXQAkgDAZgGIAFAXQgdAEgdACQAUAmArAcIgQASQgmgRgjAAQghAAgNANQgHAGAAALQAAAKAJAJQAPAPA0AAIAjAAIgFAWg");
	this.shape_648.setTransform(250.45,18.425);

	this.shape_649 = new cjs.Shape();
	this.shape_649.graphics.f("#FFFF00").s().p("AhdBkQgKgKAAgPQgBgcATgTQAOgOAVgLIAAgrQgZADgWAAIgDgVQAWABAcgDIAAgzIAVAAQAHACgHAGIAAAoQAWgEARgIIAFAWQgSAGgaAEIAAAoQAagHAQAAQArAAAVAUQASARAAAaQAAAXgNAMQgPAPgXAAQgVAAgMgLQgKgKgFgLIARgMQAEAJAIAIQAIAHALAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgOgNgdAAQgVAAgYAIIAAA2QgBATgKALQgMAMgRAAQgNAAgLgMgAhHApQgNAOAAASQAAAKADAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAlhEIAQgSQAiAWASAVIgRAQQgYgYgbgRg");
	this.shape_649.setTransform(228.4,18.575);

	this.shape_650 = new cjs.Shape();
	this.shape_650.graphics.f("#FFFF00").s().p("AgNBzQggAAgOgNQgKgKAAgQQAAgQAOgNQATgUAngRQgBgLgDgEQgEgEgNAAQgUAAgqAkIgSgSQAxgcAQgkIg4AFIgEgVIBFgDQAFgMAHgcIATAFQAKAEgKAEIgJAaQAkgDAhgFIAEAVIhPAGQgKAVgKAMQAMgEALAAQAMAAAJAIQAFAGACAPIBEgWIAHAXQgnAGgiAOIAAAsIgUAAIAAgkQgeAOgKAJQgLALABALQgBAHAHAGQAHAHAUAAIBUAAIAAATg");
	this.shape_650.setTransform(187.25,18.525);

	this.shape_651 = new cjs.Shape();
	this.shape_651.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAFASQAFAQALABQAKgBAJgPIAKgZIAUAOQgJAXgKANQgPARgNAAQgaAAgMgegAAbhCIAVgLQAuAvAKBDIgcAHQgLhGgmgog");
	this.shape_651.setTransform(164.25,18.8);

	this.shape_652 = new cjs.Shape();
	this.shape_652.graphics.f("#FFFF00").s().p("AgUBWQANgRAHgTQgVgKgNgZIAPgNQALAYAMAGQADgOAAgLIAAgYIgCgcQgTAHgQAQQghAgAAAkQAAAJADAJIgTAGQgPhDARhJIAUAFQAJADgLACQgIAkAAAWQAOgWAMgMQAUgUAYgHIgCggIATAAQAJACgHAGIACAXQAdgDASATQAQAPAAAeQAAAagQAPQgQAQgjAAQgJAagOAQgAAaguIACAbIAAAbIgEAcQAWABAKgKQAKgLAAgTQAAgXgKgKQgKgLgRAAIgDABg");
	this.shape_652.setTransform(121.761,20.85);

	this.shape_653 = new cjs.Shape();
	this.shape_653.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAFASQAGAQAKABQALgBAIgPIAKgZIAUAOQgJAXgKANQgOARgPAAQgZAAgMgegAAbhCIAVgLQAuAvAKBDIgcAHQgMhGglgog");
	this.shape_653.setTransform(467.3,18.8);

	this.shape_654 = new cjs.Shape();
	this.shape_654.graphics.f("#FFFF00").s().p("AhwBhQAdgtAWhIIgrAFIgCgWQASAAAggDQAKggAGghIAVAHQAMAGgNADIgMAuQAMgCANAAQANAAAHAIQANAMAAApQAAA7gSARQgJALgNAAQgTgBgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgGQgDgEgJAAIgZADQgWBKgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_654.setTransform(441.825,18.15);

	this.shape_655 = new cjs.Shape();
	this.shape_655.graphics.f("#FFFF00").s().p("AhEBOQgKgKAAgNQAAgMAKgKQANgMAVAAQALAAAKACQAAg2gEg4IASAAQALACgKAGIACAqQAjgBAbgFIAAAQQggAGgeAAIABAvQAsAMAeAPIgJASQglgSgcgIQgBATgKAMQgMAMgWAAQgTAAgJgKgAg3AsQgGAFABAGQgBAQAXgBQAMABAGgHQAIgGgBgRQgMgDgJAAQgQAAgFAGg");
	this.shape_655.setTransform(401.25,20.95);

	this.shape_656 = new cjs.Shape();
	this.shape_656.graphics.f("#FFFF00").s().p("AgNBzQggAAgNgNQgLgKAAgQQAAgQAOgNQATgUAngRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgSgSQAwgcASgkIg5AFIgEgVIBFgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAkgDAhgFIADAVIhOAGQgKAVgLAMQANgEALAAQAMAAAIAIQAGAGACAPIBEgWIAHAXQgnAGgjAOIAAAsIgTAAIAAgkQgeAOgKAJQgKALgBALQAAAHAHAGQAGAHAVAAIBUAAIAAATg");
	this.shape_656.setTransform(360.25,18.525);

	this.shape_657 = new cjs.Shape();
	this.shape_657.graphics.f("#FFFF00").s().p("AgjBUQBMABATgUQALgKAAgSQAAgTgKgKQgLgLgaABQg+AAgkA1IgRgSQBChAAcgxIhCAJIgHgXQAkAAAzgHIAIgDIALALQAKAKgMABIg1BGQAdgJARAAQAhAAASASQAOAOAAAaQAAAagPARQgZAYhMABg");
	this.shape_657.setTransform(338.1,18.6);

	this.shape_658 = new cjs.Shape();
	this.shape_658.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAFASQAGAQAJABQAMgBAIgPIAKgZIAVAOQgKAXgKANQgPARgOAAQgZAAgMgegAAbhCIAVgLQAuAvAKBDIgcAHQgMhGglgog");
	this.shape_658.setTransform(315.3,18.8);

	this.shape_659 = new cjs.Shape();
	this.shape_659.graphics.f("#FFFF00").s().p("AgjBUQBMABATgUQAMgKAAgSQAAgTgLgKQgLgLgaABQg9AAglA1IgRgSQBChAAcgxIhCAJIgHgXQAkAAA0gHIAHgDIALALQAKAKgMABIg1BGQAcgJASAAQAhAAASASQAPAOgBAaQABAagRARQgYAYhMABg");
	this.shape_659.setTransform(291.55,18.6);

	this.shape_660 = new cjs.Shape();
	this.shape_660.graphics.f("#FFFF00").s().p("AhgA/QgHgRAAg4QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAFASQAFAQALABQALgBAIgPIAKgZIAUAOQgJAXgKANQgOARgPAAQgZAAgMgegAAbhCIAVgLQAuAvAKBDIgcAHQgMhGglgog");
	this.shape_660.setTransform(268.75,18.8);

	this.shape_661 = new cjs.Shape();
	this.shape_661.graphics.f("#FFFF00").s().p("AAGBMQAkgMAUgTQAUgUgBgbQABgggWgVQgVgWgsACIARAJQAMAGgMAGQgRBlgYAYQgNANgOAAQgRAAgJgJQgYgZAAgkQAAgsAfgfQAjgjAwAAQAuAAAYAaQAdAcAAAmQAAApgbAbQgQARgkAQgAg4gwQgbAbAAAlQAAAYAQAPQACACAHAAQAFABAIgIQAXgXALhlQgaAGgTAUg");
	this.shape_661.setTransform(225.8,19.1);

	this.shape_662 = new cjs.Shape();
	this.shape_662.graphics.f("#FFFF00").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdgBAWgBIAHg3IAVAEQALADgJAFIgIApQAXgEASgEIAEAUIgwAIQgQBZgWA1gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgEQAsgRAzAAIAEAVQg7ACgiAOg");
	this.shape_662.setTransform(200.775,18.2);

	this.shape_663 = new cjs.Shape();
	this.shape_663.graphics.f("#FFFF00").s().p("AhwBhQAdgtAWhIIgrAFIgCgWQASAAAggDQAKggAGghIAVAHQAMAGgNADIgMAuQAMgCANAAQANAAAHAIQANAMAAApQAAA7gSARQgJALgNAAQgTgBgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgGQgDgEgJAAIgZADQgWBKgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_663.setTransform(176.075,18.15);

	this.shape_664 = new cjs.Shape();
	this.shape_664.graphics.f("#FFFF00").s().p("AgMBwQgoAAgRgQQgMgNAAgTQAAgPALgMQASgQA0AAQATAAASADQgPgQgLgNQguAFg5AAIgEgUQA1ABAsgGQgGgNgEgMQgmADgoAAIgCgUQApABAigDQgFgSgDgXIAWAAQAKABgKAHIAFAeQAagDAcgIIAHAVIg3AJQAEANAIAMQAhgFAggIIAJAVQgbAGgjAFQAPATAYASIgRARQgkgHgVgBQgoAAgMANQgIAHAAAIQAAAKAHAGQAIAJAlgBIA9AAIgEAXg");
	this.shape_664.setTransform(132.6,18.25);

	this.shape_665 = new cjs.Shape();
	this.shape_665.graphics.f("#FFFF00").s().p("AhlAJQAAgtALg+IAUAEQAMACgLAIQgKA7AAAiQAAAoAFAxIgYACQgDg1AAgmgAAuBRQgvAAgfgfIANgSQAaAbAngBIA4AAIAAAXgAgYhBQBIgHApABIAAAVQgsgBhFAIg");
	this.shape_665.setTransform(92.65,18.65);

	this.shape_666 = new cjs.Shape();
	this.shape_666.graphics.f("#FFFF00").s().p("AgYB2QgoAAgRgRQgMgLAAgUQAAgPALgLQASgSA1ABQASAAASACQgOgPgLgOQgvAGg5AAIgDgVQA0ABAtgEQgHgNgEgMQglACgpAAIgCgUQAqABAhgDQgFgSgDgYIAWAAQALADgKAFIAGAfQAZgDAbgHIAHAUIg2AJQAEAMAIANQAggFAggIIAJAUQgaAHgkAFQAPATAZATIgSARQgkgJgVABQgoAAgMAMQgHAHAAAIQAAAKAGAHQAIAHAlAAIA9AAIgEAXgAAphRIALgOQAVAOAVAPIgKAOQgWgRgVgMgAA4hoIALgNQAWAOATAQIgKANQgWgSgUgMg");
	this.shape_666.setTransform(68.575,17.85);

	this.shape_667 = new cjs.Shape();
	this.shape_667.graphics.f("#FFFF00").s().p("AgQBGQgXgYAAghQAAgvAmgbIhiAOIgGgXQBkgIBjgRIAEAYQgjgBgVAIQgWAIgTATQgTATAAAeQAAAYAQAQQATAUA6ACIgIAWQg8gDgXgXgAAlgRIAKgNIAnAZIgKAMQgXgQgQgIgAA6gqIAKgMQAOAIAYARIgKANQgYgSgOgIg");
	this.shape_667.setTransform(378.025,19.2);

	this.shape_668 = new cjs.Shape();
	this.shape_668.graphics.f("#FFFF00").s().p("AhwBhQAdgtAWhIIgrAFIgCgWQASAAAggDQAKggAGghIAVAHQAMAGgNADIgMAuQAMgCANAAQANAAAHAIQANAMAAApQAAA7gSARQgJALgNAAQgTgBgUgWIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgGQgDgEgJAAQgJAAgQADQgWBKgdA2gAAmgzIASgNQAqArAPA6IgWAJQgThBgiggg");
	this.shape_668.setTransform(329.025,18.15);

	this.shape_669 = new cjs.Shape();
	this.shape_669.graphics.f("#FFFF00").s().p("AgMBwQgpAAgQgQQgMgNAAgTQAAgPALgMQARgQA1AAQATAAASADQgPgQgKgNQgvAFg5AAIgDgUQAzABAtgGQgGgNgEgMQgmADgoAAIgCgUQAqABAhgDQgFgSgDgXIAWAAQAJABgJAHIAGAeQAZgDAcgIIAHAVIg2AJQADANAJAMQAggFAfgIIAJAVQgZAGglAFQAQATAZASIgSARQglgHgUgBQgoAAgNANQgGAHAAAIQAAAKAFAGQAJAJAlgBIA9AAIgEAXg");
	this.shape_669.setTransform(285.55,18.25);

	this.shape_670 = new cjs.Shape();
	this.shape_670.graphics.f("#FFFF00").s().p("AAABHIgHgsQgCgMgNAAQgZAAgSAeQgMATgLAdIgXgNQAqhBA5h2IAWALQAHAIgKABQgVAfgdA2QARgGANAAQANAAAGAGQAHAHACAWIAGAmQACANAOAAQANABAKgKQATgTALg4IAWAKQgNA6gSATQgUATgaABQgfgBgEghg");
	this.shape_670.setTransform(221.325,18.25);

	this.shape_671 = new cjs.Shape();
	this.shape_671.graphics.f("#FFFF00").s().p("AheBlQAbhAALhFQgYACgTAAIgFgUQAdgBAWgBIAHg3IAVAEQALADgJAFIgIApQAXgEASgEIAEAUIgwAIQgQBZgWA1gAA8BqQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAABgEQAsgRAzAAIAEAVQg7ACgiAOg");
	this.shape_671.setTransform(196.725,18.2);

	this.shape_672 = new cjs.Shape();
	this.shape_672.graphics.f("#FFFF00").s().p("AAABHIgHgsQgCgMgNAAQgZAAgSAeQgMATgLAdIgXgNQAqhBA5h2IAWALQAHAIgKABQgVAfgdA2QARgGANAAQANAAAGAGQAHAHACAWIAGAmQACANAOAAQANABAKgKQATgTALg4IAWAKQgNA6gSATQgUATgaABQgfgBgEghg");
	this.shape_672.setTransform(172.375,18.25);

	this.shape_673 = new cjs.Shape();
	this.shape_673.graphics.f("#FFFF00").s().p("AhDBZQgNgNAAgmIAAiHIAWAAQAJACgHAGIAAB/QAAAZAJAKQALALAWAAQAnAAAogtIAQATQgsAwgyAAQgkAAgSgRgAgOhFIAKgOQAUAMATANIgKAOIgngZgAAGhcIAKgNIAnAaIgKAMIgngZg");
	this.shape_673.setTransform(377.725,14.85);

	this.shape_674 = new cjs.Shape();
	this.shape_674.graphics.f("#FFFF00").s().p("AAABHIgHgrQgCgMgNAAQgZAAgSAeQgMASgLAcIgXgLQAqhCA5h3IAWANQAHAGgKABQgVAggdA2QARgGANAAQANAAAGAGQAHAHACAVIAGAnQACANAOAAQANAAAKgJQATgTALg4IAWAKQgNA6gSASQgUAVgagBQgfABgEgig");
	this.shape_674.setTransform(354.325,14.7);

	this.shape_675 = new cjs.Shape();
	this.shape_675.graphics.f("#FFFF00").s().p("AhwBiQAdguAWhJIgrAGIgCgXQASAAAggDQAKgfAGghIAVAIQAMAEgNAFIgMAuQAMgCANAAQANAAAHAGQANAMAAArQAAA6gSASQgJAKgNgBQgTABgUgXIAOgSQAQAQAIAAQAFAAAEgEQAKgLAAgzQAAgbgFgHQgDgCgJAAIgZABQgWBLgdA1gAAmgzIASgNQAqAqAPA8IgWAJQgThBgighg");
	this.shape_675.setTransform(328.975,14.6);

	this.shape_676 = new cjs.Shape();
	this.shape_676.graphics.f("#FFFF00").s().p("AAABHIgHgrQgCgMgNAAQgZAAgSAeQgMASgLAcIgXgLQAqhCA5h3IAWANQAHAGgKABQgVAggdA2QARgGANAAQANAAAGAGQAHAHACAVIAGAnQACANAOAAQANAAAKgJQATgTALg4IAWAKQgNA6gSASQgUAVgagBQgfABgEgig");
	this.shape_676.setTransform(279.875,14.7);

	this.shape_677 = new cjs.Shape();
	this.shape_677.graphics.f("#FFFF00").s().p("AgVBpQgiAAgNgMQgNgOAAgRQAAgWAQgRQAMgMAcgPQgGgPgBgTIgEhDIAWAAQALACgJAHIACAwQABAWAGANQAbgNAwgNIAKAbQhfAQghAhQgLALAAAMQAAAJAHAHQAHAHAXAAIBgAAIAAAWg");
	this.shape_677.setTransform(237.225,14.6);

	this.shape_678 = new cjs.Shape();
	this.shape_678.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgLAAgOQAAgNgKgKQgJgJgVAAQgsAAglArIgUgBIALhsIAWAEQAKAEgKAEIgHBBQAjgdAtgBQAbABAQAPQAOANAAAWQAAAWgSASQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAUQgkgPgogLg");
	this.shape_678.setTransform(201.225,14.85);

	this.shape_679 = new cjs.Shape();
	this.shape_679.graphics.f("#FFFF00").s().p("AhHBTQgVgUAAghQAAgsAig3IgtALIgFgZQAwgDAbgOIANAVQgIACgEAFQgmA5AAAnQABAcAPAPQALALAYAAQAWAAAMgMQATgTAAg5QAAgwgHgeIAZgEQABAYAKAaQAMAhAiAlIgSATQgSgWgTgnIAAASQABA3gXAXQgTATgiAAQggAAgSgSg");
	this.shape_679.setTransform(178.15,15.75);

	this.shape_680 = new cjs.Shape();
	this.shape_680.graphics.f("#FFFF00").s().p("AgMBwQgpAAgQgQQgMgNAAgTQAAgPALgMQARgQA1AAQATAAASADQgPgQgKgNQgvAFg5AAIgDgUQAzABAtgGQgGgNgEgMQglADgpAAIgCgUQAqABAhgDQgFgSgDgXIAWAAQAJABgJAHIAGAeQAZgDAcgIIAHAVIg2AJQADANAJAMQAggFAggIIAIAVQgZAGglAFQAQATAZASIgSARQglgHgUgBQgoAAgNANQgGAHAAAIQAAAKAFAGQAJAJAlgBIA9AAIgEAXg");
	this.shape_680.setTransform(334.6,18.25);

	this.shape_681 = new cjs.Shape();
	this.shape_681.graphics.f("#FFFF00").s().p("AgZBhQgPgQACgdIABgeIg0AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQAMADgKAFIgHAuIAnAAIAAAUIgqAAIgEAmIAvAAIAAAUIgyAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdgBAKQABAggPAPQgRAQgkAAQgdAAgSgRg");
	this.shape_681.setTransform(272.5,18.225);

	this.shape_682 = new cjs.Shape();
	this.shape_682.graphics.f("#FFFF00").s().p("AhSBdQgLgLAAgPQAAgPANgNQAMgMAcAAQATAAALACIgIiGIATAAQAJACgHAHIACAxQAcACAxgHIAAAUQgjAFgoACQACAdAAAbQAnAKAuAYIgKAVQgugagdgHQgBAagKAMQgPAOgdAAQgYAAgMgMgAhDA1QgHAHAAAHQAAAHAFAGQAHAGARAAQARAAAHgGQAKgLAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_682.setTransform(232.675,18.65);

	this.shape_683 = new cjs.Shape();
	this.shape_683.graphics.f("#FFFF00").s().p("AgUBkQgnAAAAgnIAAhJIgyAEIgEgWIA2gDIAAgzIATAAQAKACgIAGIAAArIBLgGIAAg7IASAAQAKABgIAHIAAAyIA3gDIACAWIg5ABIAAAlQAAAcgbAAIghAAIgEgXIAiAAQAKAAAAgKIAAgfIhLAFIAABJQAAASATAAIBiAAIgEAXg");
	this.shape_683.setTransform(374.575,18.75);

	this.shape_684 = new cjs.Shape();
	this.shape_684.graphics.f("#FFFF00").s().p("AAMBwQg0AAgVgVQgPgQAAgTQAAgTALgLQATgTAmAAQAlAAAGAEQgYgdgJgVQgoADgpAAIgHgVQAzAAAegCQgKgcgEgYIAVAAQAJACgHAGQAEATAJAXQAjgDAZgGIAFAXQgdAEgcACQATAmArAcIgQASQglgRgkAAQghAAgNANQgHAGAAALQAAAKAKAJQANAPA0AAIAkAAIgFAWg");
	this.shape_684.setTransform(351.95,18.425);

	this.shape_685 = new cjs.Shape();
	this.shape_685.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgtA4IgQgRIApgvQALgPAJgOIAAgYIgtAPIgFgVIAygOIAAg7IASAAQAJACgGAGIAAAtIALAGQAIAFgKAFIgJATIAAAHQAugtAZAAQAeAAgDApIgFBNQgBAQANAAQANAAAHgHQAIgLAGgPIASAOQgKATgKAKQgMANgSAAQgmAAADgnIAEhMQABgTgMAAQgRAAgwAwIAABmg");
	this.shape_685.setTransform(328.9,18.325);

	this.shape_686 = new cjs.Shape();
	this.shape_686.graphics.f("#FFFF00").s().p("AhjBnQAbhAALhFQgZACgSAAIgFgUQAdgBAWgBIAHg3IAVAEQALADgJAFIgIApQAXgEASgEIAEAUIgwAIQgQBZgWA1gAA3BsQgnAAghgSIAJgTQAZAPAmAAIAtAAIAAAWgAgDgCQArgRAzAAIAEAVQg7ACgiAOgAAphLIAJgOIAoAaIgKAPIgngbgAA9hfIAJgOQAQAJAYARIgJAPQgXgRgRgKg");
	this.shape_686.setTransform(252.225,18);

	this.shape_687 = new cjs.Shape();
	this.shape_687.graphics.f("#FFFF00").s().p("AAtBpQgkAAAAggIAAgZQAAgMgPAAQgNAAgNAMQgaAZgXAcIgSgMQAwg5BBg6IhbALIgGgWQBZgGAagEIAHgEIARARQgmAcgaAbQAUgDAGACQALAEAAANIAAAiQAAANANgBIA6AAIgDAWgAg4hRIADgXQAmAIA4AAIgEAWQgsgCgxgFg");
	this.shape_687.setTransform(228.2,18.5);

	this.shape_688 = new cjs.Shape();
	this.shape_688.graphics.f("#FFFF00").s().p("AhlAJQAAgtALg+IAUAEQAMACgLAIQgKA7AAAiQAAAoAEAxIgXACQgDg1AAgmgAAuBRQguAAgggfIANgSQAbAbAmgBIA4AAIAAAXgAgYhBQBIgHApABIAAAVQgsgBhFAIg");
	this.shape_688.setTransform(187.5,18.65);

	this.shape_689 = new cjs.Shape();
	this.shape_689.graphics.f("#FFFF00").s().p("AAMBwQgzAAgWgVQgPgQAAgTQAAgTALgLQASgTAnAAQAmAAAFAEQgYgdgJgVQgpADgoAAIgGgVQAyAAAegCQgKgcgFgYIAWAAQAJACgHAGQAEATAIAXQAkgDAZgGIAGAXQgeAEgdACQAVAmApAcIgPASQgmgRgjAAQgiAAgMANQgHAGAAALQAAAKAJAJQAOAPA1AAIAjAAIgFAWg");
	this.shape_689.setTransform(144,18.425);

	this.shape_690 = new cjs.Shape();
	this.shape_690.graphics.f("#FFFF00").s().p("AgVBqQgigBgNgNQgNgNAAgRQAAgXAQgPQAMgNAcgPQgGgQgBgRIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLALAAANQAAAJAHAHQAHAIAXgBIBgAAIAAAXg");
	this.shape_690.setTransform(446.375,18.15);

	this.shape_691 = new cjs.Shape();
	this.shape_691.graphics.f("#FFFF00").s().p("AgPBtIgHgWQBFACARgRQAJgJAAgOQAAgNgKgKQgJgJgVAAQgaAAgTAKQgMAGgdAYIgSgPIALgNQALgiAIgkQgcADgXAAIgCgUQAXAAAhgDQAFgWADgaIATAFQALADgJAFIgHAhQAngEAYgFIAEAVIhIAIIgOA7QAkgRAeAAQAiAAAQAPQAOAOAAAYQAAAWgOAOQgVAWhCAAIgJgBg");
	this.shape_691.setTransform(355.85,18.4547);

	this.shape_692 = new cjs.Shape();
	this.shape_692.graphics.f("#FFFF00").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKAOAAQAQAAANAMQAOAOAFAfQARgCAKgMQANgMAAgUQAAgWgOgOQgNgMgcAAQggAAgTAMQgRANgcAfIgRgPQBJhIAlgxIhCAHIgHgXQAyAAAlgFIAJgEIALALQAMAKgQADIg8BEQAUgFAOAAQAmAAATASQASASAAAcQAAAdgQARQgYAYgmAAQgjAAgQgQgAgXA1QgGAFAAAGQAAAJAIAJQAKAKAQAAIAJAAQgDgbgJgJQgHgHgHAAQgHAAgEAEg");
	this.shape_692.setTransform(266.95,18.525);

	this.shape_693 = new cjs.Shape();
	this.shape_693.graphics.f("#FFFF00").s().p("AAHBMQAjgMAUgTQAUgUgBgbQAAgggUgVQgWgWgtACIARAJQANAGgNAGQgQBlgYAYQgNANgOAAQgQAAgKgJQgYgZAAgkQAAgsAggfQAigjAwAAQAtAAAaAaQAcAcAAAmQAAApgbAbQgRARgjAQgAg4gwQgbAbAAAlQAAAYAQAPQACACAHAAQAFABAIgIQAXgXAMhlQgbAGgTAUg");
	this.shape_693.setTransform(218.4,19.1);

	this.shape_694 = new cjs.Shape();
	this.shape_694.graphics.f("#FFFF00").s().p("AAHBaQAggdALgsQglgNgjgEQgbA6gJAJQgNANgQAAQgMgBgIgIQgKgJAAgSQABgWAUgUQAXgVAlAAIAXg7Ig5ANIgJgUQAhgEAfgIIALgEIARANQAKAGgLADQgMAYgPAlQAfAEAkAMQADgYgCgkIAUAEQALACgJAHQAAAhgCAUQATAIAaANIgLAUQgVgNgSgHQgKAtgdAhgAhRAOQgQAPAAAPQAAAGAEAEQADADAGAAQAJAAAIgLQAFgKATgkQgYAAgOAOg");
	this.shape_694.setTransform(192.6,19.05);

	this.shape_695 = new cjs.Shape();
	this.shape_695.graphics.f("#FFFF00").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKANAAQASAAAMAMQAOAOAFAfQARgCAKgMQANgMAAgUQAAgWgNgOQgNgMgdAAQghAAgSAMQgRANgbAfIgSgPQBKhIAkgxIhCAHIgHgXQAyAAAlgFIAKgEIALALQAKAKgQADIg8BEQAVgFAOAAQAnAAASASQASASAAAcQAAAdgQARQgYAYgmAAQgjAAgQgQgAgYA1QgFAFAAAGQAAAJAJAJQAKAKAPAAIAJAAQgDgbgKgJQgGgHgGAAQgIAAgFAEg");
	this.shape_695.setTransform(168,18.525);

	this.shape_696 = new cjs.Shape();
	this.shape_696.graphics.f("#FFFF00").s().p("AgiBfQgNgNAAgTQAAgMAJgJQAKgKANAAQASAAAMAMQAOAOAFAfQARgCAKgMQANgMAAgUQAAgWgNgOQgNgMgdAAQghAAgSAMQgRANgbAfIgSgPQBKhIAkgxIhCAHIgHgXQAyAAAlgFIAKgEIALALQAKAKgQADIg8BEQAVgFAOAAQAnAAASASQASASAAAcQAAAdgQARQgYAYgmAAQgjAAgQgQgAgYA1QgFAFAAAGQAAAJAJAJQAJAKAQAAIAJAAQgDgbgKgJQgGgHgGAAQgIAAgFAEg");
	this.shape_696.setTransform(385.8,18.525);

	this.shape_697 = new cjs.Shape();
	this.shape_697.graphics.f("#FFFF00").s().p("AgFBgQAjgoAAg1IAAgcQglAEgjAAIAAgXQAjABAlgDIAAg+IASAAQAKACgIAGIAAA1QAZgCAXgEIADAVIgzAFIAAAiQABA7gjArgAhkAEQAAg6AKgsIAUAFQANADgMAHQgKArABAsQgBAkAJApIgXAEQgHgkAAgtg");
	this.shape_697.setTransform(363.35,18.875);

	this.shape_698 = new cjs.Shape();
	this.shape_698.graphics.f("#FFFF00").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQANgNQAVgUAmgRQgBgLgDgEQgEgEgNAAQgVAAgpAkIgRgSQAvgcASgkIg5AFIgFgVIBGgDQAFgMAHgcIASAFQALAEgLAEIgIAaQAjgDAigFIADAVIhOAGQgKAVgLAMQANgEALAAQANAAAHAIQAHAGAAAPIBGgWIAHAXQgoAGgjAOIAAAsIgUAAIAAgkQgdAOgJAJQgMALAAALQABAHAFAGQAIAHAUAAIBVAAIAAATg");
	this.shape_698.setTransform(314.2,18.525);

	this.shape_699 = new cjs.Shape();
	this.shape_699.graphics.f("#FFFF00").s().p("AgNBrQAjgpAAg1IAAgbQgmADgiAAIAAgXQAiABAmgDIAAg+IASAAQAJADgHAFIAAA2QAZgCAXgFIADAWIgzAEIAAAiQAAA7giArgAhsAOQAAg6AKgsIATAGQANADgMAGQgJAsAAArQAAAlAIAoIgWAFQgHglAAgtgAAyhOIAJgOQARAHAVARIgJAOQgYgRgOgHgAA+hoIAKgOQARAJAUAQIgJAOQgVgRgRgIg");
	this.shape_699.setTransform(213.225,18.05);

	this.shape_700 = new cjs.Shape();
	this.shape_700.graphics.f("#FFFF00").s().p("AgVBqQgigBgNgNQgNgNAAgRQAAgXAQgPQAMgNAcgPQgGgQgBgRIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLALAAANQAAAJAHAHQAHAIAXgBIBgAAIAAAXg");
	this.shape_700.setTransform(189.725,18.15);

	this.shape_701 = new cjs.Shape();
	this.shape_701.graphics.f("#FFFF00").s().p("AgNBrQAjgpAAg1IAAgbQgmADgiAAIAAgXQAiABAmgDIAAg+IASAAQAJADgHAFIAAA2QAZgCAXgFIADAWIgzAEIAAAiQAAA7giArgAhsAOQAAg6AKgsIATAGQANADgMAGQgJAsAAArQAAAlAIAoIgWAFQgHglAAgtgAAyhOIAJgOQARAHAVARIgJAOQgYgRgOgHgAA+hoIAKgOQARAJAUAQIgJAOQgVgRgRgIg");
	this.shape_701.setTransform(167.825,18.05);

	this.shape_702 = new cjs.Shape();
	this.shape_702.graphics.f("#FFFF00").s().p("AgVBqQgigBgNgNQgNgNAAgRQAAgXAQgPQAMgNAcgPQgGgQgBgRIgEhEIAWAAQALADgJAFIACAyQABAUAGAOQAbgMAwgNIAKAaQhfAQghAgQgLALAAANQAAAJAHAHQAHAIAXgBIBgAAIAAAXg");
	this.shape_702.setTransform(144.325,18.15);

	this.shape_703 = new cjs.Shape();
	this.shape_703.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgsA4IgRgRIApgvQALgPAJgOIAAgYIgsAPIgGgVIAygOIAAg7IATAAQAIACgGAGIAAAtIAKAGQAKAFgLAFIgJATIAAAHQAugtAZAAQAeAAgDApIgFBNQgBAQANAAQANAAAHgHQAJgLAGgPIARAOQgLATgJAKQgMANgSAAQglAAABgnIAGhMQABgTgNAAQgRAAgwAwIAABmg");
	this.shape_703.setTransform(320.55,18.325);

	this.shape_704 = new cjs.Shape();
	this.shape_704.graphics.f("#FFFF00").s().p("AgMBwQgpAAgQgQQgMgNAAgTQAAgPALgMQARgQA1AAQASAAATADQgOgQgLgNQgwAFg4AAIgDgUQA0ABAsgGQgGgNgEgMQgmADgoAAIgCgUQAqABAhgDQgFgSgDgXIAWAAQAKABgKAHIAFAeQAbgDAbgIIAHAVIg2AJQAEANAHAMQAhgFAfgIIAJAVQgaAGgkAFQAQATAZASIgSARQglgHgUgBQgpAAgLANQgIAHABAIQAAAKAFAGQAIAJAmgBIA9AAIgEAXg");
	this.shape_704.setTransform(296.55,18.25);

	this.shape_705 = new cjs.Shape();
	this.shape_705.graphics.f("#FFFF00").s().p("AgZBhQgPgQACgdIACgeIg1AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQALADgJAFIgHAuIAnAAIAAAUIgqAAIgEAmIAvAAIAAAUIgyAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdAAAKQgBAggPAPQgQAQglAAQgcAAgSgRg");
	this.shape_705.setTransform(257.9,18.225);

	this.shape_706 = new cjs.Shape();
	this.shape_706.graphics.f("#FFFF00").s().p("AhlAJQAAgtALg+IAVAEQAKACgJAIQgLA7AAAiQAAAoAEAxIgXACQgDg1AAgmgAAuBRQguAAgggfIANgSQAbAbAmgBIA4AAIAAAXgAgYhBQBIgHApABIAAAVQgsgBhFAIg");
	this.shape_706.setTransform(235.7,18.65);

	this.shape_707 = new cjs.Shape();
	this.shape_707.graphics.f("#FFFF00").s().p("AgMBwQgpAAgQgQQgMgNAAgTQAAgPALgMQARgQA1AAQASAAATADQgOgQgLgNQgwAFg4AAIgDgUQA0ABAsgGQgGgNgEgMQgmADgoAAIgCgUQAqABAhgDQgFgSgDgXIAWAAQAKABgKAHIAFAeQAbgDAbgIIAHAVIg2AJQAEANAHAMQAhgFAfgIIAJAVQgaAGgkAFQAQATAZASIgSARQglgHgUgBQgpAAgLANQgIAHABAIQAAAKAFAGQAIAJAmgBIA9AAIgEAXg");
	this.shape_707.setTransform(211.95,18.25);

	this.shape_708 = new cjs.Shape();
	this.shape_708.graphics.f("#FFFF00").s().p("Ag3BqQA0gdAAghQgNAIgNAAQgRAAgJgJQgMgNAAgPQAAgPAMgMQAMgNASAAQANAAALAEIAAgXIhxAHIgEgVIB1gFIAAgvIASAAQAKABgJAHIAAAmIBWgGIAAAVIhWAEIAAAnQAEAPAAAZQAAA1g5AigAgpAAQgGAFAAAKQAAAKAFAEQAFAGALAAQAMAAAGgIQAHgFAAgKQAAgJgHgFQgEgFgLAAQgLAAgHAHgAAshiIAKgLQARAKARAOIgLALQgPgNgSgLgABKhsIALgMQARALAQANIgLAMQgOgLgTgNg");
	this.shape_708.setTransform(165.3,18.15);

	this.shape_709 = new cjs.Shape();
	this.shape_709.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgsA4IgRgRIApgvQALgPAJgOIAAgYIgsAPIgHgVIAzgOIAAg7IATAAQAIACgGAGIAAAtIAKAGQAKAFgLAFIgJATIAAAHQAugtAZAAQAeAAgDApIgFBNQgBAQANAAQANAAAHgHQAJgLAGgPIARAOQgLATgJAKQgMANgSAAQglAAACgnIAFhMQABgTgNAAQgRAAgwAwIAABmg");
	this.shape_709.setTransform(299.4,18.325);

	this.shape_710 = new cjs.Shape();
	this.shape_710.graphics.f("#FFFF00").s().p("AgZBhQgPgQACgdIACgeIg1AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQALADgJAFIgHAuIAnAAIAAAUIgqAAIgEAmIAwAAIAAAUIgzAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdgBAKQAAAggPAPQgQAQglAAQgcAAgSgRg");
	this.shape_710.setTransform(236.75,18.225);

	this.shape_711 = new cjs.Shape();
	this.shape_711.graphics.f("#FFFF00").s().p("Ag9BlIAAjKIAVAAQAMACgKAGIAABAQAxAPAzAXIgNAXQg0gbgjgIIAABog");
	this.shape_711.setTransform(194.4,18.65);

	this.shape_712 = new cjs.Shape();
	this.shape_712.graphics.f("#FFFF00").s().p("Ah0A7QAtg1APhDIAZALQAHAFgKAEQgSA/goA1gAAYg5IAUgRQAzBAAWBGIgcAKQgZhQgogvg");
	this.shape_712.setTransform(146.95,19.525);

	this.shape_713 = new cjs.Shape();
	this.shape_713.graphics.f("#FFFF00").s().p("AgjBUQBMABATgUQAMgKAAgSQAAgTgLgKQgLgLgaABQg9AAglA1IgRgSQBChAAcgxIhCAJIgHgXQAkAAA0gHIAHgDIALALQAKAKgMABIg1BGQAcgJATAAQAgAAASASQAPAOgBAaQABAagRARQgYAYhMABg");
	this.shape_713.setTransform(401.35,18.6);

	this.shape_714 = new cjs.Shape();
	this.shape_714.graphics.f("#FFFF00").s().p("AheBkQgJgKgBgPQABgcARgTQAPgOAVgLIAAgrQgZADgWAAIgCgVQAUABAdgDIAAgzIAUAAQAJACgJAGIAAAoQAXgEARgIIAFAWQgSAGgbAEIAAAoQAbgHAQAAQArAAAVAUQARARAAAaQAAAXgMAMQgPAPgWAAQgXAAgLgLQgKgKgFgLIARgMQAEAJAJAIQAGAHANAAQAMAAAJgJQAHgHAAgPQAAgRgOgOQgOgNgdAAQgVAAgZAIIAAA2QAAATgLALQgLAMgRAAQgNAAgMgMgAhHApQgOAOAAASQAAAKAFAEQAFAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAlhEIAQgSQAiAWARAVIgPAQQgZgYgbgRg");
	this.shape_714.setTransform(337.8,18.575);

	this.shape_715 = new cjs.Shape();
	this.shape_715.graphics.f("#FFFF00").s().p("AgZBhQgQgQADgdIACgeIg1AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQALADgJAFIgHAuIAnAAIAAAUIgqAAIgEAmIAvAAIAAAUIgyAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdgBAKQAAAggPAPQgQAQglAAQgcAAgSgRg");
	this.shape_715.setTransform(297.5,18.225);

	this.shape_716 = new cjs.Shape();
	this.shape_716.graphics.f("#FFFF00").s().p("AgZBhQgQgQADgdIACgeIg0AAIAAgUIA2AAIAFgmIgwAAIAAgUIAzAAIAFg5IAVADQALADgJAFIgHAuIAnAAIAAAUIgqAAIgEAmIAwAAIAAAUIgzAAIgCAZQgCAWALAMQAKALAUAAQAbAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdAAAKQgBAggPAPQgQAQglAAQgcAAgSgRg");
	this.shape_716.setTransform(235.75,18.225);

	this.shape_717 = new cjs.Shape();
	this.shape_717.graphics.f("#FFFF00").s().p("AhSBdQgLgLAAgPQAAgPANgNQAMgMAcAAQATAAALACIgIiGIATAAQAJACgHAHIACAxQAcACAxgHIAAAUQgjAFgoACQACAdAAAbQAnAKAuAYIgKAVQgugagdgHQgBAagKAMQgPAOgdAAQgYAAgMgMgAhDA1QgHAHAAAHQAAAHAFAGQAHAGARAAQARAAAHgGQAKgLAAgVQgPgDgNAAQgUAAgIAIg");
	this.shape_717.setTransform(155.225,18.65);

	this.shape_718 = new cjs.Shape();
	this.shape_718.graphics.f("#FFFF00").s().p("AAGBMQAkgMAVgTQATgUAAgbQAAgggWgVQgVgWgsACIARAJQAMAGgMAGQgQBlgZAYQgNANgPAAQgPAAgKgJQgYgZAAgkQAAgsAfgfQAjgjAxAAQAsAAAZAaQAdAcAAAmQAAApgaAbQgSARgjAQgAg5gwQgaAbAAAlQAAAYAPAPQAEACAGAAQAFABAIgIQAXgXALhlQgaAGgUAUg");
	this.shape_718.setTransform(130.6,19.1);

	this.shape_719 = new cjs.Shape();
	this.shape_719.graphics.f("#FFFF00").s().p("AheBkQgKgKABgPQAAgcASgTQAOgOAVgLIAAgrQgZADgVAAIgEgVQAWABAcgDIAAgzIAUAAQAJACgJAGIAAAoQAXgEARgIIAFAWQgSAGgbAEIAAAoQAbgHAQAAQArAAAVAUQARARAAAaQABAXgNAMQgPAPgXAAQgVAAgMgLQgKgKgFgLIARgMQAEAJAIAIQAIAHALAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgNgNgeAAQgVAAgZAIIAAA2QABATgLALQgMAMgRAAQgNAAgMgMgAhHApQgNAOgBASQAAAKAEAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAmhEIAPgSQAhAWASAVIgQAQQgYgYgagRg");
	this.shape_719.setTransform(105.75,18.575);

	this.shape_720 = new cjs.Shape();
	this.shape_720.graphics.f("#FFFF00").s().p("AgQBGQgXgYAAghQAAgvAmgbIhiAOIgGgYQBkgHBjgRIAEAYQgjgBgVAIQgWAIgTATQgTAUAAAdQAAAYAQAQQATAUA6ACIgIAWQg8gDgXgXgAAlgRIAKgNIAnAZIgKAMQgXgPgQgJgAA6gqIAKgMQAOAIAYARIgKANQgYgSgOgIg");
	this.shape_720.setTransform(308.625,47.2);

	this.shape_721 = new cjs.Shape();
	this.shape_721.graphics.f("#FFFF00").s().p("AgMBwQgogBgRgQQgMgMAAgTQAAgPALgLQASgSA0ABQATAAASACQgOgPgMgNQgvAFg4AAIgDgVQA0ABAsgEQgGgNgEgNQgmADgoAAIgCgUQApABAigDQgFgSgDgYIAWAAQAKACgKAHIAFAeQAbgDAbgIIAHAVIg3AJQAFAMAHANQAhgFAfgIIAJAUQgaAHgjAFQAPATAYATIgRAQQgkgHgVAAQgoAAgMAMQgIAHAAAIQAAAKAHAGQAHAIAmAAIA9AAIgEAXg");
	this.shape_721.setTransform(285.5,46.25);

	this.shape_722 = new cjs.Shape();
	this.shape_722.graphics.f("#FFFF00").s().p("AgMBGQgXgYAAghQAAgvAlgbIhhAOIgGgYQBkgHBjgRIAEAYQgjgBgVAIQgWAIgTATQgTAUAAAdQAAAYAPAQQAUAUA6ACIgIAWQg8gDgXgXg");
	this.shape_722.setTransform(262.825,47.2);

	this.shape_723 = new cjs.Shape();
	this.shape_723.graphics.f("#FFFF00").s().p("AgMBGQgXgYAAghQAAgvAlgbIhhAOIgGgYQBkgHBjgRIAEAYQgjgBgVAIQgWAIgTATQgTAUAAAdQAAAYAPAQQAUAUA6ACIgIAWQg8gDgXgXg");
	this.shape_723.setTransform(176.225,47.2);

	this.shape_724 = new cjs.Shape();
	this.shape_724.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgtA4IgQgRIApgvQALgPAJgOIAAgYIgtAPIgFgVIAygOIAAg7IASAAQAJACgGAGIAAAtIALAGQAIAFgKAFIgJATIAAAHQAugtAZAAQAeAAgDApIgFBNQgBAQANAAQANAAAHgHQAIgLAGgPIASAOQgKATgJAKQgOANgRAAQglAAACgnIAEhMQABgTgMAAQgRAAgwAwIAABmg");
	this.shape_724.setTransform(151.5,46.325);

	this.shape_725 = new cjs.Shape();
	this.shape_725.graphics.f("#FFFF00").s().p("AhgBAQgHgRAAg5QAAgoAEgqIAVAGQAMACgLAIQgEAlAAAeQAAApAFASQAFAQALABQAKgBAJgQIAKgYIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgdgAAbhCIAVgLQAuAvAKBDIgcAHQgLhGgmgog");
	this.shape_725.setTransform(126.45,46.8);

	this.shape_726 = new cjs.Shape();
	this.shape_726.graphics.f("#FFFF00").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQAOgNQATgUAngRQgBgLgDgEQgEgEgNAAQgUAAgqAkIgSgSQAxgcAQgkIg4AFIgFgVIBGgDQAFgMAHgcIATAFQAJAEgJAEIgJAaQAjgDAigFIAEAVIhPAGQgKAVgKAMQAMgEALAAQAMAAAJAIQAFAGABAPIBFgWIAIAXQgoAGgiAOIAAAsIgVAAIAAgkQgdAOgKAJQgLALABALQAAAHAFAGQAHAHAVAAIBVAAIAAATg");
	this.shape_726.setTransform(448.6,18.525);

	this.shape_727 = new cjs.Shape();
	this.shape_727.graphics.f("#FFFF00").s().p("AgZBhQgPgQACgdIABgeIg0AAIAAgUIA3AAIAFgmIgwAAIAAgUIAyAAIAGg5IAVADQAMADgKAFIgHAuIAmAAIAAAUIgpAAIgEAmIAvAAIAAAUIgyAAIgCAZQgCAWALAMQAKALAVAAQAaAAAJgJQAJgKAAgVQAAgPgGgVIAVgEQAIAdgBAKQABAggPAPQgRAQgkAAQgdAAgSgRg");
	this.shape_727.setTransform(386.35,18.225);

	this.shape_728 = new cjs.Shape();
	this.shape_728.graphics.f("#FFFF00").s().p("AAHBMQAjgMAVgTQASgUAAgbQAAgggUgVQgWgWgtACIARAJQANAGgNAGQgPBlgZAYQgNANgOAAQgRAAgJgJQgYgZAAgkQAAgsAggfQAigjAxAAQAsAAAaAaQAcAcAAAmQAAApgbAbQgRARgjAQgAg4gwQgbAbAAAlQAAAYAPAPQAEACAFAAQAHABAHgIQAXgXAMhlQgbAGgTAUg");
	this.shape_728.setTransform(362.75,19.1);

	this.shape_729 = new cjs.Shape();
	this.shape_729.graphics.f("#FFFF00").s().p("AAXBYQAigLANgOQAQgQAAgZQAAgbgQgQQgTgTgegCQgMAqgVAsIASAWIgPAMIgOgPQgIANgJAJQgOANgMAAQgPAAgMgMQgNgNAAgZQAAglAognQgIgegDgcIAUAAQAJACgIAGQACAXAFAPQAagRAbgDQADgPAFgfIAUAFQAKAEgKAEIgHAhQAlABAXAXQAWAXAAAkQAAAigUAUQgTATggALgAhWAyQAAAOAIAJQAFAEAHAAQAFAAAGgGQAHgGALgTQgOgVgJgfQgaAeAAAagAgtgUQALAhAJAOQASghAHgiQgYAEgVAQg");
	this.shape_729.setTransform(336.95,18.2);

	this.shape_730 = new cjs.Shape();
	this.shape_730.graphics.f("#FFFF00").s().p("AgMBwQgoAAgRgQQgMgNAAgTQAAgPALgMQASgQA0AAQATAAASADQgOgQgMgNQgvAFg4AAIgDgUQA0ABAsgGQgGgNgEgMQgmADgoAAIgCgUQApABAigDQgFgSgDgXIAWAAQAKABgKAHIAFAeQAbgDAbgIIAHAVIg3AJQAFANAHAMQAhgFAfgIIAJAVQgaAGgjAFQAPATAZASIgSARQgkgHgVgBQgoAAgMANQgIAHABAIQgBAKAHAGQAHAJAmgBIA9AAIgEAXg");
	this.shape_730.setTransform(313.4,18.25);

	this.shape_731 = new cjs.Shape();
	this.shape_731.graphics.f("#FFFF00").s().p("AheBkQgKgKAAgPQABgcARgTQAPgOAVgLIAAgrQgZADgVAAIgDgVQAUABAdgDIAAgzIAUAAQAJACgJAGIAAAoQAXgEARgIIAFAWQgSAGgbAEIAAAoQAbgHAQAAQArAAAVAUQARARAAAaQAAAXgMAMQgPAPgWAAQgXAAgLgLQgKgKgFgLIARgMQAEAJAJAIQAGAHANAAQAMAAAJgJQAHgHAAgPQAAgRgOgOQgOgNgdAAQgVAAgZAIIAAA2QAAATgLALQgLAMgRAAQgOAAgLgMgAhHApQgOAOAAASQAAAKAFAEQAFAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAmhEIAPgSQAiAWARAVIgPAQQgZgYgagRg");
	this.shape_731.setTransform(290.45,18.575);

	this.shape_732 = new cjs.Shape();
	this.shape_732.graphics.f("#FFFF00").s().p("AhlAJQAAgtALg+IAUAEQALACgKAIQgKA7AAAiQAAAoAFAxIgYACQgDg1AAgmgAAuBRQgvAAgfgfIANgSQAaAbAngBIA4AAIAAAXgAgYhBQBIgHApABIAAAVQgsgBhFAIg");
	this.shape_732.setTransform(224.25,18.65);

	this.shape_733 = new cjs.Shape();
	this.shape_733.graphics.f("#FFFF00").s().p("AgdBSQAkgIAUgVQARgRAAgXQAAgQgJgJQgIgIgMABQgYADgvAPIgKgXQAigGAegIQAOgDAIAAQAUAAANAMQAOAPAAAaQAAAjgYAYQgWAWgkAJgAgqhPIAGgWQAxALAkAEIgFAVQgjgDgzgLg");
	this.shape_733.setTransform(489.725,18.875);

	this.shape_734 = new cjs.Shape();
	this.shape_734.graphics.f("#FFFF00").s().p("Ag8BGQgJgJAAgMQAAgLAJgJQALgKATAAQAKAAAJABIgEhhIAPAAQAKACgIAGIACAlQAfgBAYgFIAAAPQgdAFgaAAIABApQAnALAaANIgJARQgggRgYgHQgBARgJAKQgLALgTAAQgRAAgIgIgAgxAnQgEAFAAAFQAAAOATAAQALAAAGgGQAGgGAAgOQgLgDgIAAQgOAAgFAFg");
	this.shape_734.setTransform(473.925,20.875);

	this.shape_735 = new cjs.Shape();
	this.shape_735.graphics.f("#FFFF00").s().p("Ag7BLQgLgMAAghIAAh3IASAAQAIABgGAGIAABwQAAAWAIAIQAKAKAUAAQAiAAAkgnIANARQgmAqgsAAQghAAgPgPg");
	this.shape_735.setTransform(457.225,19.025);

	this.shape_736 = new cjs.Shape();
	this.shape_736.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgNAJgJQALgLAZAAIAWABIAAgcIhEACIAAgRIBEgCIAAgfIhUACIAAgSIBUgCIAAgjIAQAAQAKACgJAFIAAAaIBKgDIAAASIhKADIAAAgIA7gBIAAARIg7ABIAAAhQAlAHAjARIgJAVQgigWgdgGQABAXgMALQgKAMgYAAQgTAAgMgNgAgwA3QgFAEAAAHQAAAFAFAFQAGAGANAAQALAAAHgHQAJgIgBgSQgLgCgJAAQgSAAgHAIg");
	this.shape_736.setTransform(437.3,18.65);

	this.shape_737 = new cjs.Shape();
	this.shape_737.graphics.f("#FFFF00").s().p("AgUBTQA7gdAAg5QAAg9gEghIASAAQAKABgIAGQADAcAAA8QAABCg/AjgAgzAbQgGgHAAguQAAglADgdIAUAAQAHADgHADQgEAWAAAmQAAAlADAAQADAAAEgDQAHgGAOgRIAMANQgOARgMALQgIAGgKAAQgHAAgFgFg");
	this.shape_737.setTransform(418.5329,19.1);

	this.shape_738 = new cjs.Shape();
	this.shape_738.graphics.f("#FFFF00").s().p("AgnAXQgNgMAAgJQAAgJAJgJQA6g3ARgbIAQAMQAIAJgMgCQgOAUg4A2QgEAEAAABQAAAGAEACQAxAoAeAjIgQAQQgfglgtgng");
	this.shape_738.setTransform(403.325,18.575);

	this.shape_739 = new cjs.Shape();
	this.shape_739.graphics.f("#FFFF00").s().p("AgcAyQBCgBAWgVQANgOAAgSQAAgWgPgNQgKgMgcABQgVgBgfAMQgWAIgcAMIgKgXIAygPQArgMAXAAQAjgBARASQASARgBAdQAAAdgPARQggAehFAAg");
	this.shape_739.setTransform(385.15,19.35);

	this.shape_740 = new cjs.Shape();
	this.shape_740.graphics.f("#FFFF00").s().p("AgLBmQgdAAgMgMQgJgJAAgOQAAgOALgMQATgRAhgOQAAgLgDgDQgDgDgMAAQgSAAglAeIgPgOQAqgaAQgfIgzAEIgDgSIA9gDQAEgLAHgZIAQAEQAIAEgIAEIgHAXQAegDAfgEIACATIhFAFQgJASgJALQALgEAJAAQALAAAIAIQAFAFABANIA9gTIAGAUQgjAFgfAMIAAAnIgSAAIAAgfQgaAMgHAIQgLAKAAAJQAAAGAGAGQAGAGATAAIBKAAIAAARg");
	this.shape_740.setTransform(364.55,18.75);

	this.shape_741 = new cjs.Shape();
	this.shape_741.graphics.f("#FFFF00").s().p("AgdBSQAkgIAUgVQARgRAAgXQAAgQgJgJQgIgIgMABQgYADgvAPIgKgXQAigGAegIQAOgDAIAAQAUAAANAMQAOAPAAAaQAAAjgYAYQgWAWgkAJgAgqhPIAGgWQAxALAkAEIgFAVQgjgDgzgLg");
	this.shape_741.setTransform(346.375,18.875);

	this.shape_742 = new cjs.Shape();
	this.shape_742.graphics.f("#FFFF00").s().p("AhIBTQgKgKAAgOQAAgNALgMQALgLAZAAQARAAAJACIgHh1IARAAQAIABgHAGIACAsQAZABAsgHIAAATQggAFgiABIABAyQAjAIAoAVIgJATQgpgXgZgGQgBAXgIAKQgOANgaAAQgVAAgKgKgAg7AvQgHAGABAGQgBAHAFAEQAGAGAPAAQAPAAAHgGQAIgJAAgTQgNgCgLAAQgSAAgHAHg");
	this.shape_742.setTransform(328.9,18.875);

	this.shape_743 = new cjs.Shape();
	this.shape_743.graphics.f("#FFFF00").s().p("AgVBWQgPgPACgZIACgbIguAAIAAgRIAwAAIAEgiIgqAAIAAgRIAtAAIAEgzIATADQAKACgIAFIgGApIAiAAIAAARIglAAIgEAiIArAAIAAARIgtAAIgCAXQgCATAKAKQAJAKASAAQAXAAAIgIQAJgIgBgTQAAgNgFgTIATgDQAGAZAAAJQAAAcgNAOQgPAOggAAQgZAAgPgPg");
	this.shape_743.setTransform(309.5,18.475);

	this.shape_744 = new cjs.Shape();
	this.shape_744.graphics.f("#FFFF00").s().p("AgeBbQgJgJAAgOQAAgMAJgJQALgMAVAAQAQAAAJADIAAg2IAQAAQAKACgJAFIAAA0QAXAGAYANIgLARQgTgLgRgGQgCATgJAJQgLAKgTAAQgXAAgKgJgAgQA4QgFAFABAHQgBAFAEAFQAFAEAMAAQAOAAAEgEQAJgJAAgOQgLgDgOAAQgNAAgFAEgAhcAzQAbgyANgmQgPABgVAAIgDgSQAXgBAWgBIALgrIAQAFQAJAEgJADIgIAdQAPgCAPgEIAFASQgYAFgRACQgOAsgbA3gAAaguIAHgSQAZAHAjAOIgIATQgmgRgVgFg");
	this.shape_744.setTransform(289.85,18.6);

	this.shape_745 = new cjs.Shape();
	this.shape_745.graphics.f("#FFFF00").s().p("AgLBjQgkAAgOgPQgLgKAAgRQAAgOAKgKQAPgPAvAAQAQAAARADIgXgZQgpAEgzAAIgCgSQAtABAogFQgGgLgDgLQghADgkAAIgCgSQAlABAegDQgFgQgDgVIAUAAQAIACgIAFIAFAbQAXgCAYgHIAHASIgxAIQADALAIAMQAdgFAcgIIAIATQgYAFgfAFQANARAWAQIgPAPQghgHgSAAQgkAAgLALQgGAGAAAHQAAAJAGAGQAGAHAiAAIA2AAIgEAUg");
	this.shape_745.setTransform(269.8,18.525);

	this.shape_746 = new cjs.Shape();
	this.shape_746.graphics.f("#FFFF00").s().p("AgKA9QgVgUAAgeQAAgpAggYIhVAMIgFgUQBYgHBYgPIADAVQgfAAgSAGQgUAHgRARQgQARAAAaQAAAWAMANQASASA0ACIgIAUQg1gDgTgVg");
	this.shape_746.setTransform(249.725,19.375);

	this.shape_747 = new cjs.Shape();
	this.shape_747.graphics.f("#FFFF00").s().p("AgqBaQAsgaAAgcQgKAGgLAAQgPAAgJgIQgKgLAAgOQAAgNAKgLQALgKAQAAQALAAAJACIAAgUIhiAHIgDgTIBlgFIAAgqIAQAAQAKACgIAFIAAAjIBMgGIAAATIhMAEIAAAiQAEAPAAAUQgBAtgyAggAgegEQgFAEAAAJQAAAJAEAEQAFAFAJAAQAKAAAHgHQAEgFAAgIQAAgHgEgGQgFgEgJAAQgKAAgGAGg");
	this.shape_747.setTransform(228.075,18.825);

	this.shape_748 = new cjs.Shape();
	this.shape_748.graphics.f("#FFFF00").s().p("AgKA9QgVgUAAgeQAAgpAggYIhVAMIgFgUQBYgHBYgPIADAVQgfAAgSAGQgUAHgRARQgQARAAAaQAAAWAMANQASASA0ACIgIAUQg1gDgTgVg");
	this.shape_748.setTransform(191.625,19.375);

	this.shape_749 = new cjs.Shape();
	this.shape_749.graphics.f("#FFFF00").s().p("Ag7BLQgLgMAAghIAAh3IASAAQAIABgGAGIAABwQAAAWAIAIQAKAKAUAAQAiAAAkgnIANARQgmAqgsAAQghAAgPgPg");
	this.shape_749.setTransform(173.225,19.025);

	this.shape_750 = new cjs.Shape();
	this.shape_750.graphics.f("#FFFF00").s().p("AAUBOQAegKANgNQANgNAAgXQAAgYgNgNQgRgRgbgCQgKAlgTAnIAQAUIgNALIgNgPQgHAMgIAIQgMAMgMAAQgMAAgLgLQgMgMAAgVQAAghAjgjQgGgbgDgYIASAAQAIACgHAFQACAUAEAOQAXgPAXgDQAEgOAEgbIASAFQAIADgIAEIgHAdQAhABAUAUQAUAUAAAgQAAAfgSASQgQAQgdAKgAhMAsQAAANAIAHQAEAFAFAAQAFAAAGgHQAGgFAKgQQgMgTgJgbQgXAaAAAXgAgngRQAJAdAIAMQAQgdAGgeQgVADgSAPg");
	this.shape_750.setTransform(152.175,18.475);

	this.shape_751 = new cjs.Shape();
	this.shape_751.graphics.f("#FFFF00").s().p("AhTBZQAYg4AKg9QgWACgRAAIgEgSQAaAAATgCIAHgxIASAEQAJADgIAEIgHAkQAVgDAQgEIAEASIgrAHQgOBPgUAvgAA1BeQgiAAgegQIAIgRQAXANAhAAIAoAAIAAAUgAABgDQAngPAsAAIAEASQg0ABgeANg");
	this.shape_751.setTransform(130.325,18.475);

	this.shape_752 = new cjs.Shape();
	this.shape_752.graphics.f("#FFFF00").s().p("AgeBKQBCABARgSQAKgJAAgPQAAgSgJgIQgKgJgXAAQg2gBggAwIgQgQQA7g5AZgrIg7AJIgGgVQAgAAAtgGIAHgDIAKAKQAIAIgKACIgvA9QAZgIAQABQAdAAAPAPQAOAMAAAYQAAAXgPAPQgVAVhDABg");
	this.shape_752.setTransform(110.025,18.85);

	this.shape_753 = new cjs.Shape();
	this.shape_753.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkAEgkIASAEQALADgKAGQgEAhABAbQgBAkAFAPQAEAQAKAAQAKAAAHgPIAJgVIASAMQgJAVgIALQgNAPgNAAQgWAAgLgagAAYg6IATgLQAoAqAJA8IgYAGQgLg+ghgjg");
	this.shape_753.setTransform(89.85,19.025);

	this.shape_754 = new cjs.Shape();
	this.shape_754.graphics.f("#FFFF00").s().p("AgeBKQBCABARgSQAKgJAAgPQAAgSgJgIQgKgJgXAAQg2gBggAwIgQgQQA7g5AZgrIg7AJIgGgVQAgAAAtgGIAHgDIAKAKQAIAIgKACIgvA9QAZgIAQABQAdAAAPAPQAOAMAAAYQAAAXgPAPQgVAVhDABg");
	this.shape_754.setTransform(68.875,18.85);

	this.shape_755 = new cjs.Shape();
	this.shape_755.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkAEgkIATAEQAKADgKAGQgDAhAAAbQgBAkAFAPQAEAQAKAAQAJAAAHgPIAJgVIASAMQgIAVgIALQgNAPgMAAQgXAAgLgagAAYg6IASgLQApAqAJA8IgYAGQgLg+ghgjg");
	this.shape_755.setTransform(48.7,19.025);

	this.shape_756 = new cjs.Shape();
	this.shape_756.graphics.f("#FFFF00").s().p("Ag+BXQgIgJAAgOQAAgNAJgIQALgMAZAAIAWABIAAgcIhEACIAAgRIBEgCIAAggIhUADIAAgSIBUgDIAAgjIAQAAQAJACgIAGIAAAaIBKgDIAAASIhKADIAAAgIA7gCIAAARIg7ACIAAAgQAlAJAjARIgJATQgigVgdgGQABAXgMAMQgKALgYgBQgTABgMgMgAgwA2QgFAFAAAHQAAAGAFAEQAGAGANAAQALAAAHgHQAJgIgBgSQgLgCgJAAQgSAAgHAHg");
	this.shape_756.setTransform(278,93.65);

	this.shape_757 = new cjs.Shape();
	this.shape_757.graphics.f("#FFFF00").s().p("AApBdQghAAAAgcIAAgWQAAgLgNAAQgLAAgMALQgXAVgVAZIgQgKQArgzA5gzIhQAKIgFgUQBOgFAWgEIAIgEIAPAQQgiAYgXAYQASgCAFABQAKAEAAAMIAAAeQAAALAKgBIA1AAIgEAUgAgyhIIADgUQAjAHAwAAIgDATQgngBgsgFg");
	this.shape_757.setTransform(257.45,93.75);

	this.shape_758 = new cjs.Shape();
	this.shape_758.graphics.f("#FFFF00").s().p("AhoBcQAagpAUg/IgnAEIgBgUQAQAAAdgCQAHgcAGgdIATAGQALAFgMADIgLApQALgCAMAAQALAAAHAGQAKALABAlQAAA0gQAPQgIAJgLAAQgSAAgRgUIAMgQQAOAPAIAAQAEAAAEgEQAJgKAAgtQAAgYgFgFQgDgDgIAAIgWACQgTBBgaAwgAAdgnIARgMQAkAmANA0IgTAIQgQg6gfgcgAAohCIAKgLQARAJATAQIgLAMQgVgRgOgJgAA6hXIAKgLQARAJATAQIgKALQgUgPgQgKg");
	this.shape_758.setTransform(236.1,92.875);

	this.shape_759 = new cjs.Shape();
	this.shape_759.graphics.f("#FFFF00").s().p("AgBA/IgGgnQgCgLgKABQgXAAgQAbQgKAQgKAZIgUgLQAkg5A0hqIASALQAHAHgJAAQgSAdgaAvQAPgFAMAAQAKAAAGAFQAGAGACATIAFAiQACAMANAAQALAAAIgIQARgRAKgyIAUAJQgMAzgQARQgSASgWAAQgcAAgEgeg");
	this.shape_759.setTransform(213.025,93.5);

	this.shape_760 = new cjs.Shape();
	this.shape_760.graphics.f("#FFFF00").s().p("AhjBWQAagoAUhAIgnAFIgCgUQARAAAcgDQAIgcAGgcIATAGQAKAEgLAEIgLAoQALgBALAAQAMAAAGAGQALALAAAkQAAA0gPAQQgIAJgMAAQgRAAgRgUIAMgQQAOAOAHAAQAEAAAEgDQAJgKAAgtQAAgYgEgGQgDgCgIAAIgWABQgUBCgZAvgAAhgtIARgLQAkAlAOA0IgTAIQgRg5gfgdg");
	this.shape_760.setTransform(190.55,93.425);

	this.shape_761 = new cjs.Shape();
	this.shape_761.graphics.f("#FFFF00").s().p("AhjBWQAagoAThAIgmAFIgCgUQAQAAAdgDQAIgcAFgcIATAGQALAEgMAEIgKAoQAKgBAMAAQAMAAAGAGQALALAAAkQAAA0gQAQQgIAJgLAAQgRAAgRgUIALgQQAPAOAHAAQAFAAADgDQAJgKAAgtQAAgYgFgGQgCgCgIAAIgXABQgTBCgaAvgAAhgtIARgLQAlAlANA0IgUAIQgQg5gfgdg");
	this.shape_761.setTransform(137.05,93.425);

	this.shape_762 = new cjs.Shape();
	this.shape_762.graphics.f("#FFFF00").s().p("AAKBUQAlgEAMgNQAKgJAAgSQAAgUgKgKQgLgLgVgBQgOAtgRATIAEAMIgQAMIgFgKQgXAUgQAAQgLAAgJgJQgKgKAAgRQAAgeAVgVQAMgLAOgIIACgiIgmACIgEgUIArgBIACgnIARAAQAJACgHAFIgCAfQAqgCAegGIAEAUQgmAFgnABIgCAdQAMgEAWgBIADgPIARADQAIACgHAFIAAAHQAbACAQAQQARAQAAAbQAAAZgQAPQgQAQglAGgAg5AVQgQAQAAAaQAAAHAGAGQABABAGAAQANAAARgRQgJgbgBgZQgIAEgJAJgAgWAAQABAXAIAVQANgUAGgcQgPAAgNAEg");
	this.shape_762.setTransform(98.475,93.775);

	this.shape_763 = new cjs.Shape();
	this.shape_763.graphics.f("#FFFF00").s().p("AhnBcQAZgpAUg/IgmAEIgCgUQAQAAAdgCQAHgcAGgdIATAGQAKAFgLADIgKApQAKgCALAAQAMAAAGAGQAMALAAAlQAAA0gQAPQgIAJgLAAQgSAAgQgUIALgQQAOAPAIAAQAEAAADgEQAKgKAAgtQAAgYgFgFQgDgDgHAAIgXACQgTBBgaAwgAAdgnIARgMQAkAmANA0IgTAIQgQg6gfgcgAAohCIAKgLQARAJATAQIgLAMQgUgRgPgJgAA6hXIAKgLQARAJATAQIgKALQgUgPgQgKg");
	this.shape_763.setTransform(430.3,67.875);

	this.shape_764 = new cjs.Shape();
	this.shape_764.graphics.f("#FFFF00").s().p("AgdBSQAkgIAUgVQARgRAAgXQAAgQgJgJQgIgIgMABQgYADgvAPIgKgXQAigGAegIQAOgDAIAAQAUAAANAMQAOAPAAAaQAAAjgYAYQgWAWgkAJgAgqhPIAGgWQAxALAkAEIgFAVQgjgDgzgLg");
	this.shape_764.setTransform(392.225,68.875);

	this.shape_765 = new cjs.Shape();
	this.shape_765.graphics.f("#FFFF00").s().p("AhJBTQgKgKAAgOQAAgNAMgMQALgLAZAAQAQAAAKACIgHh1IARAAQAIABgGAGIACAsQAYABAsgHIAAATQgfAFgkABIACAyQAiAIAqAVIgJATQgpgXgagGQgBAXgJAKQgNANgZAAQgWAAgLgKgAg7AvQgGAGAAAGQAAAHAEAEQAGAGAQAAQAOAAAGgGQAJgJAAgTQgNgCgLAAQgSAAgHAHg");
	this.shape_765.setTransform(374.75,68.875);

	this.shape_766 = new cjs.Shape();
	this.shape_766.graphics.f("#FFFF00").s().p("AhnBcQAagpATg/IgmAEIgDgUQARAAAcgCQAJgcAFgdIATAGQAKAFgLADIgKApQAKgCALAAQANAAAFAGQALALAAAlQAAA0gPAPQgIAJgMAAQgRAAgQgUIALgQQAPAPAGAAQAFAAADgEQAKgKAAgtQAAgYgFgFQgDgDgHAAIgXACQgTBBgaAwgAAdgnIAQgMQAlAmANA0IgTAIQgRg6gegcgAAohCIAKgLQARAJATAQIgLAMQgUgRgPgJgAA6hXIAKgLQARAJATAQIgKALQgUgPgQgKg");
	this.shape_766.setTransform(353.6,67.875);

	this.shape_767 = new cjs.Shape();
	this.shape_767.graphics.f("#FFFF00").s().p("AgeBKQBCABARgRQAKgKAAgQQAAgQgJgKQgKgJgXAAQg2ABggAuIgQgPQA7g4AZgrIg7AHIgGgUQAgAAAtgHIAHgCIAKAJQAIAJgKABIgvA9QAZgGAQgBQAdAAAPAQQAOAMAAAXQAAAYgPAOQgVAWhDABg");
	this.shape_767.setTransform(331.725,68.85);

	this.shape_768 = new cjs.Shape();
	this.shape_768.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkADgkIATAEQALADgKAGQgDAhgBAbQABAkAEAPQAEAQAJAAQAKAAAHgPIAJgVIASAMQgIAVgJALQgMAPgNAAQgWAAgLgagAAYg6IATgLQAoAqAJA8IgYAGQgLg+ghgjg");
	this.shape_768.setTransform(311.55,69.025);

	this.shape_769 = new cjs.Shape();
	this.shape_769.graphics.f("#FFFF00").s().p("AAGBDQAfgKASgSQARgRAAgXQAAgdgTgTQgTgTgnACIAPAIQALAFgLAFQgOBZgWAVQgLAMgNAAQgOAAgIgIQgWgVAAghQAAgmAcgcQAfgfArAAQAnAAAXAXQAZAZAAAiQAAAkgYAXQgPAPgfAPgAgygrQgXAYAAAhQAAAVANANQADADAFAAQAGAAAGgGQAVgVAKhZQgYAFgRARg");
	this.shape_769.setTransform(273.575,69.275);

	this.shape_770 = new cjs.Shape();
	this.shape_770.graphics.f("#FFFF00").s().p("AgeBKQBCABARgRQAKgKAAgQQAAgQgJgKQgKgJgXAAQg2ABggAuIgQgPQA7g4AZgrIg7AHIgGgUQAgAAAtgHIAHgCIAKAJQAIAJgKABIgvA9QAZgGAQgBQAdAAAPAQQAOAMAAAXQAAAYgPAOQgVAWhDABg");
	this.shape_770.setTransform(252.325,68.85);

	this.shape_771 = new cjs.Shape();
	this.shape_771.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkADgkIATAEQALADgKAGQgDAhAAAbQAAAkAEAPQAEAQAKAAQAKAAAHgPIAJgVIASAMQgIAVgJALQgNAPgNAAQgWAAgLgagAAYg6IATgLQAoAqAJA8IgYAGQgLg+ghgjg");
	this.shape_771.setTransform(232.15,69.025);

	this.shape_772 = new cjs.Shape();
	this.shape_772.graphics.f("#FFFF00").s().p("AAGBDQAfgKASgSQARgRAAgXQAAgdgTgTQgTgTgnACIAPAIQALAFgLAFQgOBZgWAVQgLAMgNAAQgOAAgIgIQgWgVAAghQAAgmAcgcQAfgfArAAQAnAAAXAXQAZAZAAAiQAAAkgYAXQgPAPgfAPgAgygrQgXAYAAAhQAAAVANANQADADAFAAQAGAAAGgGQAVgVAKhZQgYAFgRARg");
	this.shape_772.setTransform(209.425,69.275);

	this.shape_773 = new cjs.Shape();
	this.shape_773.graphics.f("#FFFF00").s().p("AgjBhQgdAAgMgMQgMgMAAgPQABgTAOgPQAKgLAagNQgGgOAAgQIgEg7IATAAQAJACgHAFIABArQABATAGALQAYgKAqgMIAJAXQhVAPgcAcQgKALAAAKQAAAJAGAGQAHAGATAAIBWAAIAAAUgAAZhCIAJgMIAjAXIgJALIgjgWgAAthUIAJgMIAjAXIgJALIgjgWg");
	this.shape_773.setTransform(188.5,68.1);

	this.shape_774 = new cjs.Shape();
	this.shape_774.graphics.f("#FFFF00").s().p("AhZAIQAAgnAKg4IASAEQAJACgJAHQgJA0AAAeQAAAjAEArIgVACQgCgvAAghgAApBHQgpAAgcgbIALgPQAYAXAigBIAxAAIAAAUgAgVg5QBAgHAkABIAAATQgngBg9AGg");
	this.shape_774.setTransform(152.125,68.875);

	this.shape_775 = new cjs.Shape();
	this.shape_775.graphics.f("#FFFF00").s().p("AgeBKQBCABARgRQAKgKAAgQQAAgQgJgKQgKgJgXAAQg2ABggAuIgQgPQA7g4AZgrIg7AHIgGgUQAgAAAtgHIAHgCIAKAJQAIAJgKABIgvA9QAZgGAQgBQAdAAAPAQQAOAMAAAXQAAAYgPAOQgVAWhDABg");
	this.shape_775.setTransform(130.975,68.85);

	this.shape_776 = new cjs.Shape();
	this.shape_776.graphics.f("#FFFF00").s().p("Ag7BLQgLgMAAghIAAh3IASAAQAIABgGAGIAABwQAAAWAIAIQAKAKAUAAQAiAAAkgnIANARQgmAqgsAAQghAAgPgPg");
	this.shape_776.setTransform(113.425,69.025);

	this.shape_777 = new cjs.Shape();
	this.shape_777.graphics.f("#FFFF00").s().p("AgdBSQAkgIAUgVQARgRAAgXQAAgQgJgJQgIgIgMABQgYADgvAPIgKgXQAigGAegIQAOgDAIAAQAUAAANAMQAOAPAAAaQAAAjgYAYQgWAWgkAJgAgqhPIAGgWQAxALAkAEIgFAVQgjgDgzgLg");
	this.shape_777.setTransform(95.375,68.875);

	this.shape_778 = new cjs.Shape();
	this.shape_778.graphics.f("#FFFF00").s().p("AhDBXQgRgTAAgcQAAgoAegwIgoAKIgFgWQAqgDAZgMIALASQgHACgDAFQgiAyAAAiQAAAZAOANQAKAKAVAAQAUAAAKgLQARgRAAgyQAAgrgGgaIAWgDQABAWAIAWQALAbAeAjIgQAQQgPgTgSgjIABAQQAAAxgUAVQgRARgeAAQgcAAgRgQgAAthIIAJgLQARAIAPANIgJALQgSgOgOgHgAA6haIAJgLQARAIAQANIgJALQgSgOgPgHg");
	this.shape_778.setTransform(389.025,18.15);

	this.shape_779 = new cjs.Shape();
	this.shape_779.graphics.f("#FFFF00").s().p("AgaBfIgHgTIAVAAQAsAAAMgMQAKgJAAgNQAAgLgJgJQgIgIgTAAQgnAAggAnIgSgCIAKhfIATADQAJAEgJAEIgHA5QAggaAnAAQAYAAAPANQALAMAAATQAAAUgPAPQgSATgxgBgAg0hOIAIgRQAZAHAqAPIgJASQgfgNgjgKg");
	this.shape_779.setTransform(368.475,18.65);

	this.shape_780 = new cjs.Shape();
	this.shape_780.graphics.f("#FFFF00").s().p("AAoBdQggAAAAgcIAAgWQAAgLgNAAQgLAAgMALQgYAVgUAaIgQgLQArgzA5gzIhQAKIgFgUQBOgFAWgEIAIgDIAPAPQgiAYgXAZQARgDAGACQAKADAAALIAAAfQAAALALgBIA0AAIgEAUgAgyhHIADgVQAjAHAwAAIgDATQgngBgsgEg");
	this.shape_780.setTransform(348.7,18.75);

	this.shape_781 = new cjs.Shape();
	this.shape_781.graphics.f("#FFFF00").s().p("AgdAyQBDgBAWgVQANgOAAgSQAAgWgOgNQgLgMgbABQgWgBgeAMQgYAIgcAMIgKgXIAzgPQArgMAWAAQAlgBARASQAQARABAdQgBAdgQARQgfAehFAAg");
	this.shape_781.setTransform(327.05,19.35);

	this.shape_782 = new cjs.Shape();
	this.shape_782.graphics.f("#FFFF00").s().p("AAMBOIAAh3IgsAAIAAgOQAnABALgXIAPAAIAACbg");
	this.shape_782.setTransform(307.275,19.025);

	this.shape_783 = new cjs.Shape();
	this.shape_783.graphics.f("#FFFF00").s().p("AgMBmQgdAAgLgMQgJgJAAgOQAAgOALgMQASgRAjgOQgBgLgDgDQgDgDgMAAQgSAAglAeIgPgOQAqgaAPgfIgyAEIgEgSIA9gDQAFgLAGgZIAQAEQAKAEgKAEIgHAXQAggDAdgEIADATIhFAFQgJASgJALQALgEAJAAQAMAAAGAIQAGAFABANIA9gTIAGAUQgjAFgfAMIAAAnIgRAAIAAgfQgaAMgJAIQgKAKABAJQAAAGAFAGQAHAGARAAIBLAAIAAARg");
	this.shape_783.setTransform(275.5,18.75);

	this.shape_784 = new cjs.Shape();
	this.shape_784.graphics.f("#FFFF00").s().p("AgEBoQgvAAgTgTQgOgNAAgRQAAgRAKgKQARgRAiAAQAhAAAFAEQgUgagIgTQglADgkAAIgGgSQAsAAAbgCQgJgZgDgWIAUAAQAIACgHAGQAEARAHAUQAfgCAWgGIAFAUQgaAEgaABQASAiAlAZIgNAQQghgPggAAQgeAAgLALQgFAGgBAKQAAAJAIAIQANAMAuAAIAfAAIgEAUgAAnhGIAIgNQAOAIATAOIgIAMQgTgNgOgIgAAzhbIAJgMQAOAIATANIgIANQgUgOgOgIg");
	this.shape_784.setTransform(238.85,18.175);

	this.shape_785 = new cjs.Shape();
	this.shape_785.graphics.f("#FFFF00").s().p("AhjBWQAagoAThAIgmAFIgCgUQARAAAcgDQAIgcAFgcIAUAGQAKAEgMAEIgKAoQALgBALAAQAMAAAGAGQALALAAAkQAAA0gQAQQgIAJgLAAQgRAAgRgUIAMgQQAOAOAHAAQAFAAADgDQAJgKAAgtQAAgYgFgGQgCgCgIAAIgWABQgUBCgZAvgAAhgtIARgLQAkAlAOA0IgUAIQgQg5gfgdg");
	this.shape_785.setTransform(216.9,18.425);

	this.shape_786 = new cjs.Shape();
	this.shape_786.graphics.f("#FFFF00").s().p("AgYApQA4gBASgSQAJgKAAgSQAAgPgMgNQgHgHgSAAQgRAAgWAHQgVAHgdAMIgJgTIA0gQQAZgIAXAAQAYAAAOAOQAPAQAAAWQAAAagNANQgYAZg5ABg");
	this.shape_786.setTransform(159.275,21.375);

	this.shape_787 = new cjs.Shape();
	this.shape_787.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkADgkIAUAEQAKADgKAGQgDAhgBAbQABAkAEAPQAFAQAIAAQALAAAGgPIAJgVIASAMQgHAVgKALQgMAPgNAAQgWAAgLgagAAYg6IATgLQAoAqAJA8IgYAGQgLg+ghgjg");
	this.shape_787.setTransform(139.75,19.025);

	this.shape_788 = new cjs.Shape();
	this.shape_788.graphics.f("#FFFF00").s().p("AhZAIQAAgnAKg4IASAEQAJACgJAHQgJA0AAAeQAAAjAEArIgVACQgCgvAAghgAApBHQgpAAgcgbIALgPQAYAXAigBIAxAAIAAAUgAgVg5QBAgHAkABIAAATQgngBg9AGg");
	this.shape_788.setTransform(118.275,18.875);

	this.shape_789 = new cjs.Shape();
	this.shape_789.graphics.f("#FFFF00").s().p("AgLBjQgjAAgPgPQgLgKABgRQgBgOAKgKQAQgPAuAAQAQAAAQADIgWgZQgpAEgzAAIgDgSQAvABAngFQgGgLgDgLQghADgkAAIgCgSQAlABAdgDQgEgQgDgVIAUAAQAIACgIAFIAEAbQAYgCAYgHIAGASIgwAIQADALAIAMQAcgFAcgIIAIATQgXAFggAFQAOARAWAQIgQAPQgggHgSAAQgkAAgLALQgGAGAAAHQAAAJAFAGQAIAHAhAAIA2AAIgEAUg");
	this.shape_789.setTransform(97.3,18.525);

	this.shape_790 = new cjs.Shape();
	this.shape_790.graphics.f("#FFFF00").s().p("AhLBiQgVgVABggQAAgtAig3IgtAMIgGgZQAwgEAbgNIAOAUQgJACgDAGQgmA4AAAoQAAAbAPAPQALAMAYAAQAXAAALgNQAUgTAAg5QAAgvgIgfIAZgDQACAYAJAaQAMAfAiAnIgSASQgRgVgUgoIABASQAAA4gWAXQgUATghAAQghAAgSgSgAAzhSIAKgMQATAKARAOIgKAMQgUgQgQgIgABChmIAKgNQAUALAQAOIgKAMQgTgQgRgIg");
	this.shape_790.setTransform(398.8,31.475);

	this.shape_791 = new cjs.Shape();
	this.shape_791.graphics.f("#FFFF00").s().p("AgeBsIgIgWIAYAAQAyAAANgNQALgLAAgOQAAgNgKgKQgJgJgVAAQgsAAglArIgUgCIALhrIAWAEQAKAEgKAEIgHBBQAjgdAtgBQAbABAQAOQAOAOAAAWQAAAXgSARQgUAUg4AAgAg8hZIAKgSQAcAHAwARIgKAVQgkgQgogLg");
	this.shape_791.setTransform(375.625,32.05);

	this.shape_792 = new cjs.Shape();
	this.shape_792.graphics.f("#FFFF00").s().p("AAuBpQglAAAAgfIAAgaQAAgMgOAAQgNAAgNAMQgbAYgYAdIgSgMQAxg5BBg6IhaAMIgIgXQBagGAZgEIAJgEIARARQgnAbgZAcQATgDAGACQAMAEAAANIAAAjQgBAMAMgBIA8AAIgFAWgAg4hQIADgYQAnAIA2AAIgCAVQgugBgwgEg");
	this.shape_792.setTransform(353.25,32.15);

	this.shape_793 = new cjs.Shape();
	this.shape_793.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQANAEgMAGQgEAmAAAeQAAApAFASQAFAQAKAAQALAAAJgPIAKgZIAVAOQgKAYgKAMQgPARgOAAQgZAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgLhGgmgng");
	this.shape_793.setTransform(312.25,32.45);

	this.shape_794 = new cjs.Shape();
	this.shape_794.graphics.f("#FFFF00").s().p("AAOBYIAAiGIgyAAIAAgRQAsABANgZIAQAAIAACvg");
	this.shape_794.setTransform(266.15,32.475);

	this.shape_795 = new cjs.Shape();
	this.shape_795.graphics.f("#FFFF00").s().p("AgNBzQghAAgNgNQgKgKAAgQQAAgQAOgNQATgUAngRQgBgLgDgEQgEgEgNAAQgUAAgqAkIgRgSQAvgcARgkIg4AFIgFgVIBGgDQAFgMAHgcIATAFQAJAEgJAEIgJAaQAjgDAigFIAEAVIhPAGQgKAVgKAMQAMgEALAAQANAAAIAIQAFAGABAPIBFgWIAIAXQgoAGgiAOIAAAsIgVAAIAAgkQgdAOgJAJQgLALAAALQAAAHAFAGQAHAHAVAAIBVAAIAAATg");
	this.shape_795.setTransform(230.25,32.175);

	this.shape_796 = new cjs.Shape();
	this.shape_796.graphics.f("#FFFF00").s().p("AgiBUQBLABATgUQAMgKAAgSQAAgTgLgKQgLgLgbAAQg8AAglA1IgRgRQBChAAcgwIhCAJIgHgYQAkAAA0gHIAHgDIAMALQAJAKgMACIg1BEQAdgIASAAQAgAAARARQAQAOgBAbQABAagRARQgYAYhMABg");
	this.shape_796.setTransform(121.35,32.25);

	this.shape_797 = new cjs.Shape();
	this.shape_797.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQAMAEgLAGQgEAmAAAeQAAApAGASQAEAQALAAQAKAAAJgPIAKgZIAUAOQgJAYgKAMQgPARgNAAQgaAAgMgegAAbhBIAVgNQAuAwAKBDIgcAHQgLhGgmgng");
	this.shape_797.setTransform(98.55,32.45);

	this.shape_798 = new cjs.Shape();
	this.shape_798.graphics.f("#FFFF00").s().p("AhdBkQgKgKAAgPQgBgcATgTQAOgOAVgLIAAgrQgZADgWAAIgDgVQAWABAcgDIAAgzIAVAAQAHACgHAGIAAAoQAWgEARgIIAFAWQgSAGgaAEIAAAoQAagHAQAAQArAAAVAUQARARABAaQAAAXgNAMQgPAPgXAAQgWAAgLgLQgKgKgFgLIARgMQAEAJAJAIQAHAHALAAQANAAAJgJQAHgHAAgPQAAgRgOgOQgNgNgeAAQgVAAgYAIIAAA2QgBATgKALQgMAMgRAAQgOAAgKgMgAhHApQgNAOAAASQAAAKADAEQAGAFAHAAQASAAAAgcIAAgoQgOAKgHAHgAAlhEIAQgSQAhAWATAVIgRAQQgYgYgbgRg");
	this.shape_798.setTransform(415.05,32.225);

	this.shape_799 = new cjs.Shape();
	this.shape_799.graphics.f("#FFFF00").s().p("AhlAJQAAgsALhAIAVAGQALACgKAHQgLA7AAAiQAAAoAEAwIgXACQgDg0AAgmgAAuBQQguABgggfIANgSQAaAbAngBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgBhFAGg");
	this.shape_799.setTransform(390.7,32.3);

	this.shape_800 = new cjs.Shape();
	this.shape_800.graphics.f("#FFFF00").s().p("AhgA/QgHgQAAg4QAAgpAEgqIAVAFQANAEgMAGQgEAmAAAeQAAApAGASQAEAQAKAAQALAAAJgPIAKgZIAVAOQgKAYgKAMQgPARgOAAQgZAAgMgegAAbhBIAVgNQAuAwAKBDIgbAHQgNhGglgng");
	this.shape_800.setTransform(365.9,32.45);

	this.shape_801 = new cjs.Shape();
	this.shape_801.graphics.f("#FFFF00").s().p("Ag6BwIAAhTIgsA4IgRgRIApgvQALgPAJgOIAAgYIgsAPIgHgVIAzgOIAAg7IATAAQAIACgGAGIAAAtIAKAGQAKAFgLAFIgJATIAAAHQAugtAZAAQAeAAgDApIgFBNQgBAQANAAQANAAAHgHQAJgLAGgPIARAOQgLATgJAKQgMANgSAAQglAAABgnIAGhMQABgTgNAAQgRAAgwAwIAABmg");
	this.shape_801.setTransform(340.35,31.975);

	this.shape_802 = new cjs.Shape();
	this.shape_802.graphics.f("#FFFF00").s().p("AgMBvQgpAAgQgPQgMgMAAgUQAAgPALgMQARgQA1gBQASAAATAEQgOgQgLgNQgwAFg4AAIgDgUQA0AAAsgFQgGgMgEgNQgmAEgoAAIgCgVQAqABAhgDQgFgTgDgWIAWAAQAKACgKAFIAFAfQAagDAcgHIAHAUIg2AJQADAMAIAOQAhgGAfgJIAJAWQgaAGgkAFQAQATAZASIgSASQglgJgUAAQgpAAgLANQgIAHABAIQAAAKAFAGQAIAJAmAAIA9AAIgEAVg");
	this.shape_802.setTransform(316.35,31.9);

	this.shape_803 = new cjs.Shape();
	this.shape_803.graphics.f("#FFFF00").s().p("AhlAJQAAgsALhAIAVAGQALACgKAHQgLA7AAAiQAAAoAEAwIgXACQgDg0AAgmgAAuBQQguABgggfIANgSQAaAbAngBIA4AAIAAAWgAgYhBQBIgHApABIAAAWQgsgBhFAGg");
	this.shape_803.setTransform(276.4,32.3);

	this.shape_804 = new cjs.Shape();
	this.shape_804.graphics.f("#FFFF00").s().p("Ag2BiIAIgZQAZANAOAAQALAAAFgFQAGgHABgPQAAgQgKgJQgLgMgPgHQgYgMgGgEQgFgFAAgJQAAgJAKgRIAZAKQgJALABAEQAAADALAFQAeANAMAMQAQAQAAAaQAAAbgOANQgMAMgWAAQgVAAgagNgAh2BJQAcgaAegZIATAPQgmAfgVAXgAAxAKIASgMQAgAeAUAhIgUAOQgcgrgWgWgAgwhSIAMgUQAgARAiAKIgLAWQgvgRgUgMgAAuhOIAKgMQAVALAPANIgKAMQgUgQgQgIgAA9hiIAKgMQAWALAOANIgJAMQgVgQgQgIg");
	this.shape_804.setTransform(225.95,32.175);

	this.shape_805 = new cjs.Shape();
	this.shape_805.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgNAJgJQAMgLAYAAIAXABIAAgcIhFACIAAgRIBFgCIAAgfIhVACIAAgSIBVgCIAAgjIAPAAQAJACgHAFIAAAaIBJgDIAAASIhJADIAAAgIA6gBIAAARIg6ABIAAAhQAkAHAkARIgKAVQgigWgcgGQgBAXgLALQgKAMgYAAQgTAAgMgNgAgwA3QgFAEAAAHQAAAFAFAFQAGAGANAAQALAAAIgHQAIgIgBgSQgKgCgKAAQgSAAgHAIg");
	this.shape_805.setTransform(356.65,18.65);

	this.shape_806 = new cjs.Shape();
	this.shape_806.graphics.f("#FFFF00").s().p("Ag4BjIAAhKIgiAqIgOgMQAfggARggIAAgOIgrAKIgDgTIAugIIAAg5IAQAAQAKABgIAGIAAAnIAOAKIgOATIAAAIQApgkAlAAQAWAAALAMQAMAMAAAmQAAAUgDAPQAMAGAMAGIgNAUQgIgIgJgFQgMAagfAAQgWAAgJgJQgIgJAAgMQAAgMAHgJQAKgJAQAAQATAAARAHQACgLAAgRQAAgdgIgHQgGgHgNAAQgiAAgqAnIAABcgAAOA1QgFAEAAAGQAAAEAEAFQAGAEAKAAQAWAAAKgUQgVgJgIAAQgMAAgGAGg");
	this.shape_806.setTransform(335.05,18.75);

	this.shape_807 = new cjs.Shape();
	this.shape_807.graphics.f("#FFFF00").s().p("AAKBkQgtgBgTgSQgNgOAAgRQAAgRAKgKQAPgQAjgBQAhABAGAEQgWgbgJgSQgjACgkAAIgFgSQAsAAAbgBQgKgagDgVIASAAQAJACgGAFQADARAIAVQAfgDAWgFIAEATQgZAEgZACQARAiAmAYIgOAQQgigPgfAAQgdAAgMAMQgGAFABAKQgBAJAJAIQAMANAuAAIAgAAIgFAUg");
	this.shape_807.setTransform(314.8,18.65);

	this.shape_808 = new cjs.Shape();
	this.shape_808.graphics.f("#FFFF00").s().p("AhjBWQAagoAThAIgmAFIgCgUQAQAAAdgDQAIgcAFgcIATAGQALAEgMAEIgKAoQAKgBAMAAQAMAAAGAGQALALAAAkQAAA0gQAQQgIAJgLAAQgRAAgRgUIALgQQAPAOAHAAQAEAAAEgDQAJgKAAgtQAAgYgFgGQgCgCgIAAIgXABQgSBCgbAvgAAigtIAQgLQAlAlANA0IgUAIQgQg5gegdg");
	this.shape_808.setTransform(294.45,18.425);

	this.shape_809 = new cjs.Shape();
	this.shape_809.graphics.f("#FFFF00").s().p("AhJBTQgJgKgBgOQAAgNAMgMQALgLAZAAQAQAAAKACIgHh1IARAAQAIABgGAGIABAsQAZABAsgHIAAATQgfAFgkABIACAyQAiAIAqAVIgJATQgpgXgagGQgBAXgJAKQgNANgZAAQgWAAgLgKgAg7AvQgGAGgBAGQABAHAEAEQAHAGAOAAQAPAAAGgGQAJgJAAgTQgNgCgLAAQgSAAgHAHg");
	this.shape_809.setTransform(220.05,18.875);

	this.shape_810 = new cjs.Shape();
	this.shape_810.graphics.f("#FFFF00").s().p("AgeBUQgLgMAAgQQAAgKAIgJQAIgJAMAAQAQAAAKALQANANAEAbQAPgDAJgJQALgLAAgSQAAgUgMgLQgLgLgaAAQgcAAgQALQgPAKgYAdIgQgOQBBhAAggrIg7AGIgFgUQAsgBAggEIAIgDIAKAJQAKAKgOACIg1A9QASgFAMAAQAjAAAQAQQAQAPAAAaQAAAZgPAOQgVAXghAAQgeAAgPgPgAgVAvQgFAEAAAGQAAAIAIAHQAJAJANAAIAIAAQgDgXgHgIQgGgHgGABQgHgBgEAEg");
	this.shape_810.setTransform(199.7,18.75);

	this.shape_811 = new cjs.Shape();
	this.shape_811.graphics.f("#FFFF00").s().p("AgfBbQgJgJAAgOQAAgMAJgJQAMgMAWAAQAPAAAJADIAAg2IAQAAQAKACgIAFIAAA0QAWAGAZANIgLARQgUgLgQgGQgDATgJAJQgLAKgTAAQgXAAgLgJgAgQA4QgEAFgBAHQABAFADAFQAFAEANAAQAMAAAGgEQAIgJAAgOQgLgDgNAAQgOAAgFAEgAhdAzQAcgyANgmQgOABgWAAIgDgSQAXgBAWgBIALgrIAQAFQAJAEgJADIgIAdQAPgCAPgEIAFASQgYAFgQACQgPAsgcA3gAAaguIAHgSQAZAHAjAOIgIATQglgRgWgFg");
	this.shape_811.setTransform(179.65,18.6);

	this.shape_812 = new cjs.Shape();
	this.shape_812.graphics.f("#FFFF00").s().p("AgdAyQBDgBAVgVQAOgOAAgSQAAgWgPgNQgLgMgaABQgWgBgeAMQgYAIgcAMIgKgXIAzgPQArgMAWAAQAlgBARASQAQARABAdQgBAdgQARQgeAehGAAg");
	this.shape_812.setTransform(136.35,19.35);

	this.shape_813 = new cjs.Shape();
	this.shape_813.graphics.f("#FFFF00").s().p("AgcAyQBCgBAWgVQANgOAAgSQAAgWgOgNQgMgMgbABQgVgBgeAMQgYAIgbAMIgKgXIAygPQArgMAXAAQAjgBASASQARARAAAdQAAAdgQARQggAehFAAg");
	this.shape_813.setTransform(114.45,19.35);

	this.shape_814 = new cjs.Shape();
	this.shape_814.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgMAJgKQAMgLAYAAIAWABIAAgcIhEACIAAgRIBEgCIAAggIhUAEIAAgSIBUgEIAAgiIAPAAQALABgJAGIAAAaIBKgDIAAASIhKADIAAAgIA7gBIAAARIg7ABIAAAgQAlAJAjAQIgKAUQghgUgdgIQAAAYgMALQgJALgZAAQgSAAgMgMgAgxA3QgEAEAAAHQAAAGAEAEQAHAGAOAAQAKAAAIgHQAHgIgBgSQgJgCgKAAQgSAAgIAIg");
	this.shape_814.setTransform(416.1,43.65);

	this.shape_815 = new cjs.Shape();
	this.shape_815.graphics.f("#FFFF00").s().p("AgUBTQA7gdAAg5QAAg9gEghIASAAQAKAAgIAHQADAcAAA8QAABCg/AigAgzAaQgGgGAAgvQAAgjADgeIAUAAQAHADgHAEQgEAVAAAlQAAAmADAAQADAAAEgEQAHgFAOgRIAMANQgOASgMAJQgIAHgKAAQgHAAgFgGg");
	this.shape_815.setTransform(397.3329,44.1);

	this.shape_816 = new cjs.Shape();
	this.shape_816.graphics.f("#FFFF00").s().p("AgugLIgrARIgKgRIAxgTQgFgUgDgjIATAAQAJACgIAFQAAAPAGAbIAsgQIACgqIARAAQAJACgIAFIgCAfIAQgCQAaAAANAOQAPAOAAAXQAAAUgLALQgNANgWAAQgdAAgRgPIAIgRQAUANAQAAQAPAAAJgJQAFgFAAgLQAAgPgJgJQgKgKgQAAQgSAAgSAHIgmAQQAQA5AWAwIgUAIQgUgxgQg5g");
	this.shape_816.setTransform(377.475,43.825);

	this.shape_817 = new cjs.Shape();
	this.shape_817.graphics.f("#FFFF00").s().p("AgaBfIgHgTIAVAAQAsAAAMgMQAKgKAAgMQAAgLgJgJQgIgIgTAAQgnAAggAmIgSgBIAKhgIATAEQAJAEgJAEIgHA5QAggaAnAAQAYAAAPANQALAMAAATQAAAUgPAPQgSASgxAAgAg0hOIAIgQQAZAFAqAQIgJASQgfgOgjgJg");
	this.shape_817.setTransform(356.675,43.65);

	this.shape_818 = new cjs.Shape();
	this.shape_818.graphics.f("#FFFF00").s().p("AhjBWQAagoAThAIgmAFIgCgUQAQAAAdgDQAIgcAFgcIATAGQALAEgMAEIgKAoQAKgBAMAAQAMAAAGAGQALALAAAkQAAA0gPAQQgJAJgLAAQgRAAgRgUIALgQQAPAOAHAAQAEAAAEgDQAJgKAAgtQAAgYgFgGQgCgCgIAAIgXABQgSBCgbAvgAAigtIAQgLQAlAlANA0IgUAIQgQg5gegdg");
	this.shape_818.setTransform(335.85,43.425);

	this.shape_819 = new cjs.Shape();
	this.shape_819.graphics.f("#FFFF00").s().p("AAHBQQAcgaAJgnQgggLgfgEQgYAzgIAIQgLALgPAAQgKAAgHgHQgJgIAAgQQAAgTASgSQAUgTAhAAIAUg0IgyAMIgIgSQAdgEAbgGIALgFIAOAMQAJAFgJADQgLAVgOAhQAcAEAgAKQACgVgBggIARAEQAKACgIAFQAAAegCASQASAGAWAMIgJASQgTgLgPgHQgJAogaAdgAhHAMQgOAOAAANQAAAFADAEQADACAFAAQAIAAAHgJIAVgpQgVAAgMAMg");
	this.shape_819.setTransform(292.075,44.225);

	this.shape_820 = new cjs.Shape();
	this.shape_820.graphics.f("#FFFF00").s().p("AgOA9QgUgUAAgeQAAgpAggYIhVAMIgGgUQBYgHBYgPIADAVQgfAAgSAGQgTAHgRARQgRARAAAaQAAAWANANQASASAzACIgIAUQg0gDgUgVgAAggQIAJgKIAjAWIgJAKQgUgOgPgIgAAyglIAJgLIAjAWIgJALQgWgPgNgHg");
	this.shape_820.setTransform(270.55,44.375);

	this.shape_821 = new cjs.Shape();
	this.shape_821.graphics.f("#FFFF00").s().p("AgeBUQgMgMABgQQAAgKAHgJQAJgJAMAAQAPAAALALQANAMAEAbQAPgCAJgJQALgLAAgSQAAgTgMgNQgLgKgaAAQgcAAgQAKQgQAMgXAcIgQgOQBBhAAggrIg7AHIgFgVQAsAAAggFIAIgDIAKAKQAKAIgOADIg1A9QASgFAMAAQAjAAAQAQQAQAPAAAaQAAAagOANQgWAXghAAQgfAAgOgPgAgVAvQgFAFAAAFQAAAIAIAHQAJAJANAAIAIAAQgCgXgJgIQgFgHgGAAQgHAAgEAEg");
	this.shape_821.setTransform(226.6,43.75);

	this.shape_822 = new cjs.Shape();
	this.shape_822.graphics.f("#FFFF00").s().p("AhnBcQAagpATg/IgnAEIgCgUQARAAAcgCQAJgcAFgdIATAGQAKAFgLADIgKApQAKgCALAAQANAAAFAGQALALAAAlQAAA0gPAPQgIAJgMAAQgQAAgRgUIALgQQAPAPAGAAQAFAAADgEQAKgKAAgtQAAgYgFgFQgCgDgJAAIgWACQgTBBgaAwgAAdgnIAQgMQAlAmAOA0IgUAIQgRg6gegcgAAohCIALgLQAQAJAUAQIgMAMQgUgRgPgJgAA6hXIALgLQAQAJAUAQIgLALQgUgPgQgKg");
	this.shape_822.setTransform(184.3,42.875);

	this.shape_823 = new cjs.Shape();
	this.shape_823.graphics.f("#FFFF00").s().p("AhTBZQAYg4AKg9QgWACgRAAIgEgSQAaAAATgCIAHgxIASAEQAJADgIAEIgHAkQAVgDAQgEIAEASQgXAEgUADQgOBPgUAvgAA1BeQgiAAgegQIAIgRQAXANAhAAIAoAAIAAAUgAABgDQAngPAsAAIAEASQg0ABgeANg");
	this.shape_823.setTransform(161.525,43.475);

	this.shape_824 = new cjs.Shape();
	this.shape_824.graphics.f("#FFFF00").s().p("AgUBTQA7gdAAg5QAAg9gEghIASAAQAKAAgIAHQADAcAAA8QAABCg/AigAgzAaQgGgGAAgvQAAgjADgeIAUAAQAHADgHAEQgEAVAAAlQAAAmADAAQADAAAEgEQAHgFAOgRIAMANQgOASgMAJQgIAHgKAAQgHAAgFgGg");
	this.shape_824.setTransform(119.4829,44.1);

	this.shape_825 = new cjs.Shape();
	this.shape_825.graphics.f("#FFFF00").s().p("AgugLIgrARIgKgRIAxgTQgFgUgDgjIATAAQAJACgIAFQAAAPAGAbIAsgQIACgqIARAAQAJACgIAFIgCAfIAQgCQAaAAANAOQAPAOAAAXQAAAUgLALQgNANgWAAQgdAAgRgPIAIgRQAUANAQAAQAPAAAJgJQAFgFAAgLQAAgPgJgJQgKgKgQAAQgSAAgSAHIgmAQQAQA5AWAwIgUAIQgUgxgQg5g");
	this.shape_825.setTransform(99.625,43.825);

	this.shape_826 = new cjs.Shape();
	this.shape_826.graphics.f("#FFFF00").s().p("AgdAyQBDgBAVgWQAOgNAAgSQAAgWgPgNQgLgLgaAAQgWAAgfALQgXAHgcANIgKgYIAzgOQArgNAWAAQAlAAAQARQARASABAcQgBAegQARQgeAehGAAg");
	this.shape_826.setTransform(53.65,44.35);

	this.shape_827 = new cjs.Shape();
	this.shape_827.graphics.f("#FFFF00").s().p("Ag7BOIAAgTQAFgMANgNQARgRAogbQARgMAAgNQAAgJgGgGQgHgHgRAAQgRAAgIAIQgKAKAAAUIgZAAQACgbAOgPQARgQAbAAQAaAAAPAPQAMALAAAPQAAAYgYAOQgaARgPANQgMAJgNARIBeAAIAAAUg");
	this.shape_827.setTransform(35.275,44.025);

	this.shape_828 = new cjs.Shape();
	this.shape_828.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgNAJgJQAMgLAYAAIAXABIAAgcIhFACIAAgRIBFgCIAAgfIhVACIAAgSIBVgCIAAgjIAOAAQAKACgHAFIAAAaIBJgDIAAASIhJADIAAAgIA6gBIAAARIg6ABIAAAhQAkAHAkARIgKAVQgigWgcgGQAAAXgNALQgJAMgZAAQgSAAgMgNgAgwA3QgFAEAAAHQAAAFAFAFQAGAGAOAAQAKAAAIgHQAHgIAAgSQgKgCgKAAQgSAAgHAIg");
	this.shape_828.setTransform(212,18.65);

	this.shape_829 = new cjs.Shape();
	this.shape_829.graphics.f("#FFFF00").s().p("AgEBWQAegkABgwIAAgXQgiACgeABIAAgUQAeABAigDIAAg3IAQAAQAHABgFAGIAAAvQAWgCAUgDIADASIgtAFIAAAeQgBA0geAlgAhZAEQAAgzAJgnIASAFQAMACgMAGQgIAmAAAnQAAAgAIAkIgUAEQgGghgBgng");
	this.shape_829.setTransform(191.65,19.05);

	this.shape_830 = new cjs.Shape();
	this.shape_830.graphics.f("#FFFF00").s().p("AgcAyQBCgBAWgVQANgOAAgSQAAgWgOgNQgMgMgbABQgVgBgfAMQgWAIgcAMIgKgXIAygPQArgMAXAAQAjgBASASQAQARAAAdQAAAdgPARQggAehFAAg");
	this.shape_830.setTransform(168.8,19.35);

	this.shape_831 = new cjs.Shape();
	this.shape_831.graphics.f("#FFFF00").s().p("AgOA9QgUgUAAgeQAAgpAggYIhVAMIgGgUQBYgHBYgPIADAVQgfAAgSAGQgTAHgRARQgRARAAAaQAAAWANANQASASAzACIgIAUQg0gDgUgVgAAggQIAJgKIAjAWIgJAKQgUgOgPgIgAAyglIAJgLIAjAWIgJALQgWgPgNgHg");
	this.shape_831.setTransform(100.9,19.375);

	this.shape_832 = new cjs.Shape();
	this.shape_832.graphics.f("#FFFF00").s().p("AhLBRQBvgaAGhdIiGAAIAAgTICEAAIAYARQgFBrh2AigAAyg4QgHgIAAgKQAAgLAHgHQAHgIALAAQALAAAHAIQAHAHAAALQAAAKgHAIQgHAHgLAAQgLAAgHgHgAA4hWQgEAEAAAIQAAAHAEAEQAFAFAHAAQAHAAAFgFQAEgEAAgHQAAgIgEgEQgFgFgHAAQgHAAgFAFg");
	this.shape_832.setTransform(80.3,17.525);

	this.shape_833 = new cjs.Shape();
	this.shape_833.graphics.f("#FFFF00").s().p("AhjAKIAAgTIDHAAIAAATg");
	this.shape_833.setTransform(58.85,18.7);

	this.shape_834 = new cjs.Shape();
	this.shape_834.graphics.f("#FFFF00").s().p("AgnBNQAmgeAAgxIAAgMIhaAAIAAgUIC3AAIAAAUIhJAAIAAAMQAAA3goAlgAg7hFIAAgUIB2AAIAAAUg");
	this.shape_834.setTransform(37.2,19.6);

	this.shape_835 = new cjs.Shape();
	this.shape_835.graphics.f("#00FFFF").s().p("AhMBSQAWg0AJg4IgjACIgDgRQAWAAASgBIAHgsIAQADQAJACgHAEIgHAhQATgCAPgEIACAQIgmAHQgNBIgSAqgAAwBWQgeAAgbgPIAHgPQAUAMAeAAIAkAAIAAASgAABgDQAjgOAqAAIADARQgwABgbAMg");
	this.shape_835.setTransform(418,19.525);

	this.shape_836 = new cjs.Shape();
	this.shape_836.graphics.f("#00FFFF").s().p("AhbBPQAYglATg6IgkAEIgBgSQAOAAAagDQAIgZAFgaIARAFQAKAFgLADIgKAlQAKgCALAAQAKAAAGAGQAKAKAAAhQAAAwgOAOQgIAIgKAAQgQAAgPgSIALgPQANANAGAAQAEAAAEgDQAHgJABgpQgBgWgEgFQgCgDgHAAIgUACQgSA8gYArgAAfgpIAOgKQAiAiAMAvIgSAIQgPg1gbgag");
	this.shape_836.setTransform(398.05,19.475);

	this.shape_837 = new cjs.Shape();
	this.shape_837.graphics.f("#00FFFF").s().p("AgTBMQA2gaAAg1QAAg3gDgfIARAAQAJABgIAGQADAaAAA2QAAA9g6AfgAguAYQgGgFAAgrQAAghADgbIASAAQAHADgHADQgEAUAAAiQAAAiADAAQADAAAEgDQAGgFANgQIALAMQgNARgLAJQgIAFgJAAQgFAAgFgFg");
	this.shape_837.setTransform(379.6455,20.075);

	this.shape_838 = new cjs.Shape();
	this.shape_838.graphics.f("#00FFFF").s().p("AgqgKIgnAQIgJgQIAtgRQgEgSgEghIARAAQAIACgGAFQAAAOAFAYIAogPIACgmIAPAAQAJACgIAFIgCAcQAHgCAIAAQAYAAAMAMQANANAAAVQAAATgKAJQgMANgTAAQgbAAgPgOIAHgPQASAMAOAAQAOAAAIgJQAFgEAAgLQAAgNgIgIQgKgJgOAAQgRAAgQAHIgiANQAOA0AUAsIgSAIQgTgtgOg0g");
	this.shape_838.setTransform(361.5,19.85);

	this.shape_839 = new cjs.Shape();
	this.shape_839.graphics.f("#00FFFF").s().p("AgbBNQgLgLAAgPQAAgKAHgHQAJgIAKAAQAOAAAKAKQALALAEAZQAOgCAJgJQAJgKAAgQQAAgSgKgLQgLgKgXAAQgaAAgPAKQgOAKgWAZIgOgMQA7g6AegnIg1AFIgGgTQAoAAAegEIAIgDIAJAJQAJAIgOADIgwA3QAQgEAMAAQAfAAAPAOQAPAOAAAXQAAAYgNANQgUAUgfAAQgbAAgNgNgAgTArQgEAEAAAFQAAAHAGAHQAJAIAMAAIAHAAQgCgVgIgIQgFgFgFAAQgHAAgDADg");
	this.shape_839.setTransform(327.575,19.775);

	this.shape_840 = new cjs.Shape();
	this.shape_840.graphics.f("#00FFFF").s().p("AgaBLQgIgIAAgNQAAgLAHgHQAJgKATAAQALAAAKADQACgcgCgcIg7AEIAAgRIA6gDQgBgXgCgSIARAAQAJABgIAFIACAiIAsgDIAAASIgqABQABAegBAgQAYAJAXAQIgKAQQgRgOgUgJQAAAOgJAJQgKAKgTAAQgSAAgKgKgAgOAuQgEAEAAAEQAAAHADADQAGAGAKAAQAMAAAFgGQAFgHgBgMQgNgEgIAAQgKAAgFAFgAhWAcQAAhCAJgoIASADQAGADgGADQgJAdAABEQAAAfAEATIgTADQgDgXAAgeg");
	this.shape_840.setTransform(308.875,19.725);

	this.shape_841 = new cjs.Shape();
	this.shape_841.graphics.f("#00FFFF").s().p("AhRAHQAAgjAJgzIAQAEQAJABgIAGQgJAwABAbQgBAgAEAoIgTABQgCgqAAgfgAAmBBQgmAAgZgZIAKgOQAVAWAggBIAtAAIAAASgAgTg0QA6gGAhABIAAARQgkgBg3AGg");
	this.shape_841.setTransform(274.35,19.875);

	this.shape_842 = new cjs.Shape();
	this.shape_842.graphics.f("#00FFFF").s().p("AgRBVQgbAAgLgKQgLgLABgOQAAgSANgNQAKgKAWgMQgEgMgBgPIgDg2IARAAQAJABgIAFIACAoQABARAFALQAWgKAngLIAIAVQhOANgaAbQgJAJAAAJQABAIAFAGQAGAFASAAIBNAAIAAASg");
	this.shape_842.setTransform(256.3,19.475);

	this.shape_843 = new cjs.Shape();
	this.shape_843.graphics.f("#00FFFF").s().p("AgOBGQgMgMAAgRQAAgVAMgMIAPgMQgqAFgmAGIgDgRIAhgFQAWgPAmgmQgbAFgdACIgDgRQA3gCAPgGIAJgDIAOAPQAFAEgIACIhCA0QAygHA5gFIAAARIgfADQgfACgUASQgIAKAAAPQAAALAHAIQALAMAoABIgHAVQgrgDgPgRg");
	this.shape_843.setTransform(238.2,20.225);

	this.shape_844 = new cjs.Shape();
	this.shape_844.graphics.f("#00FFFF").s().p("AgLBdQgZAAgMgLQgIgHAAgNQAAgNALgLQAQgQAggNQgCgJgCgEQgDgDgKAAQgRABgiAcIgNgOQAmgXAOgcIguACIgDgPIA3gDQAEgKAGgXIAPAEQAIAEgIADIgHAVQAdgDAbgEIADARIg/AGQgJAQgHAKQAJgEAJAAQAKAAAHAHQAEAFABAMIA4gSIAFATQgfAFgcALIAAAjIgQAAIAAgdQgYAMgIAHQgIAJgBAJQAAAFAGAFQAFAGAQAAIBFAAIAAAPg");
	this.shape_844.setTransform(205.55,19.75);

	this.shape_845 = new cjs.Shape();
	this.shape_845.graphics.f("#00FFFF").s().p("AhEBKQBlgYAFhUIh6AAIAAgSIB4AAIAWAQQgEBhhrAfgAAtgzQgGgHAAgKQAAgJAGgIQAHgGAKAAQAKAAAHAGQAGAIAAAJQAAAKgGAHQgHAGgKAAQgKAAgHgGgAA0hOQgFADAAAHQAAAGAFAFQAEAEAGAAQAHAAADgEQAFgFAAgGQAAgHgFgDQgDgEgHgBQgGABgEAEg");
	this.shape_845.setTransform(187.7,18.65);

	this.shape_846 = new cjs.Shape();
	this.shape_846.graphics.f("#00FFFF").s().p("AhbAJIAAgRIC2AAIAAARg");
	this.shape_846.setTransform(168.1,19.7);

	this.shape_847 = new cjs.Shape();
	this.shape_847.graphics.f("#00FFFF").s().p("AgjBGQAigbAAguIAAgKIhSAAIAAgSICnAAIAAASIhDAAIAAAKQAAA0gkAhgAg1g/IAAgSIBsAAIAAASg");
	this.shape_847.setTransform(148.325,20.55);

	this.shape_848 = new cjs.Shape();
	this.shape_848.graphics.f("#00FFFF").s().p("AhGBHQgegdAAgqQAAgpAegdQAdgeApAAQAqAAAdAeQAeAdAAApQAAAqgeAdQgdAegqAAQgpAAgdgegAhBhBQgbAbAAAmQAAAnAbAbQAcAbAlAAQAnAAAbgbQAbgbAAgnQAAgmgbgbQgbgbgnAAQglAAgcAbgAgFBFIAAhtIggAAIAAgNQAeABAHgSIAMAAIAACLg");
	this.shape_848.setTransform(114.975,19.8);

	this.shape_849 = new cjs.Shape();
	this.shape_849.graphics.f("#00FFFF").s().p("AhMBSQAWg0AJg4IgjACIgDgRQAWAAASgBIAHgsIAQADQAJACgHAEIgHAhQATgCAOgEIADAQIgmAHQgNBIgSAqgAAwBWQgfAAgagPIAHgPQAUAMAeAAIAkAAIAAASgAABgDQAjgOAqAAIACARQgvABgbAMg");
	this.shape_849.setTransform(458.6,17.525);

	this.shape_850 = new cjs.Shape();
	this.shape_850.graphics.f("#00FFFF").s().p("AhbBPQAYglATg6IgkAEIgBgSQAOAAAagDQAIgZAFgaIARAFQAKAFgLADIgKAlQAKgCALAAQAKAAAGAGQAKAKAAAhQAAAwgOAOQgIAIgKAAQgQAAgPgSIALgPQANANAGAAQAFAAADgDQAHgJABgpQAAgWgFgFQgCgDgHAAIgUACQgSA8gYArgAAfgpIAOgKQAiAiANAvIgSAIQgQg1gbgag");
	this.shape_850.setTransform(438.65,17.475);

	this.shape_851 = new cjs.Shape();
	this.shape_851.graphics.f("#00FFFF").s().p("AgpgKIgoAPIgJgPIAsgRQgDgTgEggIARAAQAIACgGAFQAAANAFAZIAogPIACgmIAPAAQAJACgHAFIgDAcQAHgCAIAAQAYAAAMAMQANAOAAAUQAAATgKAJQgMANgTAAQgbAAgQgOIAIgQQASANAPAAQANAAAIgIQAFgGAAgKQAAgNgIgIQgJgJgPAAQgRAAgQAGIgiAPQAOA0AUArIgSAHQgSgsgOg0g");
	this.shape_851.setTransform(402.1,17.85);

	this.shape_852 = new cjs.Shape();
	this.shape_852.graphics.f("#00FFFF").s().p("AhRAHQgBgjAKgzIAQAEQAJABgIAGQgIAwAAAbQgBAgAEAoIgTABQgDgqABgfgAAlBBQgmAAgYgZIAKgOQAVAWAfgBIAtAAIAAASgAgTg0QA6gGAhABIAAARQgkgBg3AGg");
	this.shape_852.setTransform(328.9,17.875);

	this.shape_853 = new cjs.Shape();
	this.shape_853.graphics.f("#00FFFF").s().p("AgYBXIgHgSIAUAAQAoAAALgKQAJgJAAgMQAAgKgIgIQgIgHgRAAQgjAAgeAjIgQgCIAJhWIARADQAIADgIADIgGA1QAdgYAkAAQAWAAANAMQALALAAARQAAATgOAOQgQAQgtAAgAgwhIIAIgOQAXAFAmAOIgIARQgdgNgggJg");
	this.shape_853.setTransform(310.275,17.675);

	this.shape_854 = new cjs.Shape();
	this.shape_854.graphics.f("#00FFFF").s().p("AgaBLQAggIATgSQAPgRAAgUQABgOgJgJQgHgHgMABQgWADgqANIgJgVIA6gNQANgDAIAAQASAAALAMQANANAAAYQAAAfgWAXQgUATghAKgAgmhIIAFgUQAtAKAhAEIgFATQgggEgugJg");
	this.shape_854.setTransform(293.95,17.9);

	this.shape_855 = new cjs.Shape();
	this.shape_855.graphics.f("#00FFFF").s().p("AgLBdQgaAAgLgKQgHgJgBgMQAAgNALgKQARgRAfgNQgBgJgDgEQgDgCgKAAQgRgBgiAdIgNgOQAmgXAOgcIguACIgDgQIA3gCQAFgKAFgXIAPAEQAIAEgIADIgHAVQAdgCAbgFIADARIg/AGQgIAQgJAKQAKgDAJgBQAKABAHAGQAEAFABAMIA4gRIAFASQggAFgbALIAAAkIgQAAIAAgeQgYAMgIAHQgIAJgBAJQABAFAEAFQAGAGAQgBIBEAAIAAAQg");
	this.shape_855.setTransform(277.75,17.75);

	this.shape_856 = new cjs.Shape();
	this.shape_856.graphics.f("#00FFFF").s().p("AhEBKQBmgYAEhUIh6AAIAAgSIB4AAIAWAPQgEBjhsAegAAtgzQgGgHAAgKQAAgJAGgIQAHgGAKAAQAKAAAHAGQAGAIAAAJQAAAKgGAHQgHAGgKAAQgKAAgHgGgAAzhOQgEAEAAAGQAAAGAEAFQAEAEAHAAQAGAAAEgEQAFgFAAgGQAAgGgFgEQgEgFgGAAQgHAAgEAFg");
	this.shape_856.setTransform(259.9,16.65);

	this.shape_857 = new cjs.Shape();
	this.shape_857.graphics.f("#00FFFF").s().p("AhbAJIAAgRIC3AAIAAARg");
	this.shape_857.setTransform(240.3,17.7);

	this.shape_858 = new cjs.Shape();
	this.shape_858.graphics.f("#00FFFF").s().p("AgjBFQAigaAAguIAAgKIhSAAIAAgSICnAAIAAASIhDAAIAAAKQAAA0gkAhgAg1g/IAAgSIBsAAIAAASg");
	this.shape_858.setTransform(220.525,18.55);

	this.shape_859 = new cjs.Shape();
	this.shape_859.graphics.f("#00FFFF").s().p("AgJA4QgTgTAAgbQAAgmAdgVIhOALIgEgTQBQgFBQgOIADASQgcAAgRAGQgSAGgPAQQgPAQAAAXQAAAUALAMQARAQAvACIgHATQgwgDgSgTg");
	this.shape_859.setTransform(188.125,18.35);

	this.shape_860 = new cjs.Shape();
	this.shape_860.graphics.f("#00FFFF").s().p("Ag1BEQgLgKAAgeIAAhuIARAAQAIACgGAFIAABnQAAAUAHAIQAJAIASABQAfgBAhgjIAMAPQgjAngoAAQgdAAgOgPg");
	this.shape_860.setTransform(171.275,18);

	this.shape_861 = new cjs.Shape();
	this.shape_861.graphics.f("#00FFFF").s().p("AAlBVQgeAAAAgaIAAgUQAAgKgLAAQgKAAgLAKQgVAUgTAXIgPgKQAnguA1gvIhJAJIgGgSQBIgFAVgDIAGgDIAOAOQgfAWgUAWQAPgCAFABQAJADAAALIAAAcQAAAKAKgBIAvAAIgDASgAgthBIADgTQAfAHAsAAIgDARQgjgBgogEg");
	this.shape_861.setTransform(153.025,17.75);

	this.shape_862 = new cjs.Shape();
	this.shape_862.graphics.f("#00FFFF").s().p("AheBUQAXglASg6IgjAEIgCgSQAPAAAbgDQAHgZAEgaIASAFQAKAFgLADIgKAlQAKgCALAAQAKAAAGAGQAKAKAAAhQAAAwgOAOQgHAIgLAAQgPAAgQgSIAKgPQAOANAGAAQAEAAADgDQAJgJAAgpQAAgWgEgFQgDgDgHAAIgVACQgRA8gXArgAAagkIAPgKQAiAiAMAvIgSAIQgPg1gcgagAAkg8IALgKQAOAIASAPIgLAKQgSgPgOgIgAA1hPIAKgKQAPAIARAPIgJAKQgSgOgPgJg");
	this.shape_862.setTransform(133.55,16.975);

	this.shape_863 = new cjs.Shape();
	this.shape_863.graphics.f("#00FFFF").s().p("AgYBXIgHgSIAUAAQAoAAALgKQAJgJAAgMQAAgKgIgIQgIgHgRAAQgjAAgeAjIgQgCIAJhWIARADQAIADgIADIgGA1QAdgYAkAAQAWAAANAMQALALAAARQAAATgOAOQgQAQgtAAgAgwhIIAIgOQAXAFAmAOIgIARQgdgNgggJg");
	this.shape_863.setTransform(114.275,17.675);

	this.shape_864 = new cjs.Shape();
	this.shape_864.graphics.f("#00FFFF").s().p("AgaBLQAggIATgSQAPgRAAgUQAAgOgIgJQgHgHgMABQgVADgrANIgJgVIA6gNQANgDAIAAQARAAAMAMQANANAAAYQAAAfgWAXQgUATghAKgAgmhIIAFgUQAtAKAhAEIgFATQgggEgugJg");
	this.shape_864.setTransform(97.95,17.9);

	this.shape_865 = new cjs.Shape();
	this.shape_865.graphics.f("#00FFFF").s().p("AhGBHQgegdAAgqQAAgpAegeQAdgdApAAQAqAAAdAdQAeAeAAApQAAAqgeAdQgdAegqAAQgpAAgdgegAhBhBQgbAcAAAlQAAAnAbAbQAcAbAlAAQAnAAAbgbQAbgbAAgnQAAglgbgcQgbgbgnABQglgBgcAbgAgvBFIAAgRQAJgTAVgRQAWgRAJgKQAJgIAAgMQAAgLgHgHQgFgFgLAAQgLAAgFAFQgIAIACAMIgUAAQgBgTALgLQANgNATAAQATAAALALQANANAAARQAAAQgMANQgKAJgPALQgbAVgEAMIBIAAIAAASg");
	this.shape_865.setTransform(80.425,17.8);

	this.shape_866 = new cjs.Shape();
	this.shape_866.graphics.f("#FFFF00").s().p("AgMBNIAAgaIAZAAIAAAagAgJAVIgEhhIAcAAIgFBhg");
	this.shape_866.setTransform(373.4,44.1);

	this.shape_867 = new cjs.Shape();
	this.shape_867.graphics.f("#FFFF00").s().p("AgOA9QgVgUABgeQgBgpAigYIhXAMIgFgUQBYgHBYgPIAEAVQggAAgSAGQgUAHgQARQgRARAAAaQAAAWAOANQAQASA0ACIgIAUQg0gDgUgVgAAhgQIAJgKIAiAWIgJAKQgUgOgOgIgAAzglIAJgLIAiAWIgJALQgWgPgMgHg");
	this.shape_867.setTransform(329.8,44.375);

	this.shape_868 = new cjs.Shape();
	this.shape_868.graphics.f("#FFFF00").s().p("AhVA4QgGgPAAgyQAAgkADgkIATAEQALADgKAGQgDAhgBAbQABAkAEAPQAEAQAJAAQAKAAAHgPIAJgVIATAMQgJAVgJALQgMAPgNAAQgWAAgLgagAAYg6IATgLQAoAqAJA8IgYAGQgLg+ghgjg");
	this.shape_868.setTransform(308.4,44.025);

	this.shape_869 = new cjs.Shape();
	this.shape_869.graphics.f("#FFFF00").s().p("AgSBYQgiAAAAgiIAAhAIgtADIgDgTIAwgCIAAgvIAQAAQAJADgHAFIAAAlIBCgEIAAg1IAQAAQAJACgHAGIAAAsIAxgCIACATIgzABIAAAfQAAAZgYAAIgdAAIgDgTIAdAAQAJAAAAgJIAAgcIhCAEIAABCQAAAPARAAIBXAAIgEAUg");
	this.shape_869.setTransform(285.625,43.95);

	this.shape_870 = new cjs.Shape();
	this.shape_870.graphics.f("#FFFF00").s().p("AgBA/IgGgmQgCgMgKAAQgXAAgQAbQgKARgKAZIgUgLQAkg6A0hoIASALQAHAFgJACQgSAcgaAvQAPgGAMAAQAKAAAGAGQAGAGACATIAFAiQACAMANAAQALAAAIgIQARgRAKgxIAUAJQgMAygQAQQgSASgWAAQgcABgEgeg");
	this.shape_870.setTransform(263.225,43.5);

	this.shape_871 = new cjs.Shape();
	this.shape_871.graphics.f("#FFFF00").s().p("AgzBjIAAhKIgoAyIgOgPIAkgqQAKgMAIgNIAAgVIgoANIgFgTIAtgLIAAg1IAQAAQAIABgGAGIAAAoIAKAGQAIADgKAFIgIARIAAAGQApgoAWAAQAbAAgDAkIgEBFQgBAOALAAQAMAAAFgGQAJgKAEgOIAQANQgJARgIAIQgLAMgQAAQghAAACgiIAEhEQABgRgLAAQgPAAgrArIAABag");
	this.shape_871.setTransform(181.7,43.575);

	this.shape_872 = new cjs.Shape();
	this.shape_872.graphics.f("#FFFF00").s().p("AgYBMQgbAAgLgLQgLgKAAgTQAAgJADgOIAVADQgEAOgBAGQABAJAFAFQAHAGASAAIBhAAIAAAUgAg8g3IAAgUIB0AAIAAAUg");
	this.shape_872.setTransform(161.15,44);

	this.shape_873 = new cjs.Shape();
	this.shape_873.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgNAJgJQAMgLAYAAIAWABIAAgcIhEACIAAgRIBEgCIAAgfIhUACIAAgSIBUgCIAAgjIAPAAQALACgJAFIAAAaIBKgDIAAASIhKADIAAAgIA7gBIAAARIg7ABIAAAhQAlAHAjARIgKAVQghgWgdgGQAAAXgMALQgJAMgZAAQgSAAgMgNgAgxA3QgEAEAAAHQAAAFAEAFQAHAGAOAAQAKAAAIgHQAHgIgBgSQgJgCgKAAQgSAAgIAIg");
	this.shape_873.setTransform(319.8,18.65);

	this.shape_874 = new cjs.Shape();
	this.shape_874.graphics.f("#FFFF00").s().p("AgcBSQgJgIAAgPQAAgNAHgGQALgMAUAAQAMABAMADQABgfgBgeIhCAEIAAgTIBAgDQgBgagDgTIATAAQAKABgIAGIACAlIAwgDIAAATIguACQABAggBAjQAbAKAZARIgLARQgTgOgWgKQAAAQgKAJQgLAMgVAAQgTAAgLgMgAgQAzQgEAEAAAEQAAAHADAEQAHAGALABQANgBAFgGQAHgHgBgNQgQgFgIAAQgLAAgGAGgAhfAfQAAhJALgrIAUADQAGADgHAEQgKAfAABLQAAAhAFAWIgVADQgEgaAAggg");
	this.shape_874.setTransform(281.675,18.7);

	this.shape_875 = new cjs.Shape();
	this.shape_875.graphics.f("#FFFF00").s().p("AgOA9QgUgUgBgeQABgpAggYIhVAMIgGgUQBYgHBYgPIADAVQgfAAgSAGQgTAHgSARQgQARAAAaQAAAWANANQARASA0ACIgHAUQg1gDgUgVgAAhgQIAIgKIAjAWIgJAKQgUgOgOgIgAAzglIAIgLIAjAWIgJALQgWgPgMgHg");
	this.shape_875.setTransform(244.25,19.375);

	this.shape_876 = new cjs.Shape();
	this.shape_876.graphics.f("#FFFF00").s().p("AgNBhIgHgUQA9ACAQgQQAHgIAAgMQAAgLgJgJQgHgIgSAAQgYAAgRAJQgKAFgaAVIgQgNQAFgFAFgGQAKgfAGgfQgYADgUAAIgCgSQAUAAAdgDQAFgUACgWIARAEQAKADgIAEIgGAdQAigDAVgFIAEATIg/AHIgMA0QAegPAbAAQAeAAAOANQAOANAAAVQAAATgOANQgSATg8AAIgGAAg");
	this.shape_876.setTransform(181.15,18.7024);

	this.shape_877 = new cjs.Shape();
	this.shape_877.graphics.f("#FFFF00").s().p("AgjBgQgdAAgMgLQgMgLAAgQQAAgUAPgOQALgLAZgNQgFgNgCgRIgDg7IATAAQAKABgJAGIACArQABATAFAMQAZgLAqgMIAJAYQhVAOgcAdQgKAJAAAMQAAAHAGAGQAGAHAUAAIBWAAIAAATgAAZhCIAJgLIAjAWIgJAMIgjgXgAAshUIAJgLIAjAWIgIAMIgkgXg");
	this.shape_877.setTransform(162.6,18.1);

	this.shape_878 = new cjs.Shape();
	this.shape_878.graphics.f("#FFFFFF").s().p("AgUBFQARgSAGgQQAIgRAAgSQAAgXgIgQQgGgOgRgQIAIgHQAQAQAJAQQAIAUABAYQgBAVgIATQgJASgQATg");
	this.shape_878.setTransform(528.45,45.8);

	this.shape_879 = new cjs.Shape();
	this.shape_879.graphics.f("#FFFFFF").s().p("AggBHQAigVAAgWQgIAFgIAAQgMAAgHgHQgJgIABgLQgBgKAJgIQAJgIAMAAQAIAAAIABIAAgPIhNAFIgDgPIBQgDIAAgiIAMAAQAIACgHAFIAAAaIA8gEIAAAOIg8ADIAAAbQAEAMAAAPQgBAkgnAYgAgXgCQgEACAAAHQAAAHAEADQADAEAIAAQAHAAAFgFQADgEABgGQgBgGgDgEQgDgDgIgBQgHAAgFAGg");
	this.shape_879.setTransform(516.05,45.6);

	this.shape_880 = new cjs.Shape();
	this.shape_880.graphics.f("#FFFFFF").s().p("AgxBEQgFgHgBgLQABgKAGgHQAKgJASAAIASABIAAgWIg2ACIAAgOIA2gBIAAgZIhCACIAAgNIBCgDIAAgbIAMAAQAIABgHAEIAAAVIA6gDIAAAPIg6ACIAAAZIAugBIAAANIguABIAAAZQAdAHAcANIgJAQQgZgQgXgGQAAASgJAKQgHAIgTAAQgPAAgKgJgAgmArQgDADAAAGQAAAEADADQAFAFALAAQAIAAAGgFQAGgHgBgOIgPgCQgOAAgGAHg");
	this.shape_880.setTransform(499.5,45.5);

	this.shape_881 = new cjs.Shape();
	this.shape_881.graphics.f("#FFFFFF").s().p("AgIBNQgcAAgLgLQgJgIAAgOQAAgKAIgIQAMgMAkAAQANAAANACIgSgTQggADgnAAIgDgOQAkABAfgEQgEgJgDgIQgaACgcAAIgBgOQAcABAYgDQgEgMgCgQIAPAAQAHABgHAEIAEAVQASgCATgFIAFAOIgmAHQADAIAFAJQAXgDAWgHIAGAPQgSAEgZAEQALANARANIgMAMQgagGgOAAQgcAAgIAIQgFAFAAAGQAAAHAEAEQAGAGAaAAIAqAAIgDAPg");
	this.shape_881.setTransform(483.925,45.375);

	this.shape_882 = new cjs.Shape();
	this.shape_882.graphics.f("#FFFFFF").s().p("AhABGQgHgHAAgLQAAgUAMgMQAKgKAPgIIAAgdQgSACgPAAIgCgPQAPABAUgCIAAgjIAOAAQAFABgFAEIAAAcQAPgDAMgGIADAQQgMAEgSADIAAAbQASgFALAAQAeAAAOAOQAMAMAAASQAAAQgIAIQgLALgPAAQgQAAgHgIQgHgHgEgIIAMgIQADAGAGAGQAEAFAJAAQAIAAAHgHQAFgFAAgKQAAgLgKgKQgJgJgVAAQgOAAgRAFIAAAmQAAANgIAIQgIAHgMAAQgJAAgHgHgAgxAdQgJAJAAANQAAAHADADQADADAFAAQANAAAAgUIAAgbQgKAHgFAFgAAagvIALgMQAXAPAMAPIgLALQgRgRgSgMg");
	this.shape_882.setTransform(468.075,45.575);

	this.shape_883 = new cjs.Shape();
	this.shape_883.graphics.f("#FFFFFF").s().p("AgIAwQgQgQAAgYQAAgfAZgUIhCAKIgFgPQBFgGBFgLIADAQQgZAAgOAEQgQAGgNANQgMAOAAAUQAAARAJAKQAOAOAoACIgFAQQgqgDgPgQg");
	this.shape_883.setTransform(451.225,46.05);

	this.shape_884 = new cjs.Shape();
	this.shape_884.graphics.f("#FFFFFF").s().p("AgDBDQAXgcABglIAAgSQgaACgYAAIAAgQQAYABAagCIAAgrIAMAAQAHABgGAFIAAAkQASgBAPgDIADAPIgkADIAAAXQAAApgXAdgAhFADQAAgoAHgeIANADQAJADgIAEQgHAeAAAeQABAZAFAcIgPADQgFgZAAgfg");
	this.shape_884.setTransform(435.15,45.775);

	this.shape_885 = new cjs.Shape();
	this.shape_885.graphics.f("#FFFFFF").s().p("AgWAnQAzgBASgQQAKgLAAgOQAAgRgLgLQgJgIgVAAQgQAAgYAIQgTAGgWAKIgHgSIAngLQAhgKATAAQAbAAANANQAOAOAAAWQAAAXgNANQgXAYg3AAg");
	this.shape_885.setTransform(417.25,46.025);

	this.shape_886 = new cjs.Shape();
	this.shape_886.graphics.f("#FFFFFF").s().p("AgWBBQgHgHAAgMQAAgKAGgFQAIgJAQABQAJAAAJACQACgYgCgYIgzAEIAAgPIAygDQgBgTgCgQIAPAAQAIACgHAEIACAdIAmgCIAAAOIglABQACAagCAbQAVAHAUAPIgJANQgOgLgSgIQAAAMgIAIQgIAIgQAAQgPAAgJgIgAgMAnQgDAEAAADQAAAGACADQAFAFAJAAQAKAAAEgFQAFgGgBgKQgMgDgGgBQgJABgEADgAhKAYQAAg4AJgiIAPADQAFABgGADQgHAZAAA6QAAAbADAQIgQADQgDgUAAgag");
	this.shape_886.setTransform(388.525,45.5);

	this.shape_887 = new cjs.Shape();
	this.shape_887.graphics.f("#FFFFFF").s().p("AgQBBQAugXAAgsQAAgwgDgaIAPAAQAHABgGAFQACAWAAAvQAAAzgxAbgAgoAUQgFgFAAgjQAAgdADgXIAQAAQAFACgFADQgEARAAAeQAAAdADAAQACgBAEgCIAQgSIAJALQgLANgKAIQgGAFgIAAQgFAAgEgFg");
	this.shape_887.setTransform(372.2259,45.85);

	this.shape_888 = new cjs.Shape();
	this.shape_888.graphics.f("#FFFFFF").s().p("AhOBDQAVgfAQgyIgfAEIgCgPQANgBAXgCQAGgVAFgXIAOAFQAIADgJADIgIAgQAIgCAJAAQAJABAGAFQAIAHAAAdQAAApgMAMQgGAHgJAAQgNAAgOgQIAJgMQAMALAFAAQADAAADgCQAHgJAAgiQAAgTgDgFQgDgBgFAAIgSABQgPAzgUAlgAAagjIANgJQAdAeAKAoIgPAGQgNgsgYgXg");
	this.shape_888.setTransform(356.6,45.3);

	this.shape_889 = new cjs.Shape();
	this.shape_889.graphics.f("#FFFFFF").s().p("AAIBBQAdgCAJgKQAIgIAAgOQAAgPgIgIQgIgIgRgCQgLAkgNAPIADAJIgMAKIgEgIQgSAPgMAAQgJAAgHgHQgIgHAAgOQAAgYAQgQQAKgJAKgFIACgbIgeABIgDgPIAigBIACgfIANAAQAHACgFAEIgDAYQAhgCAYgEIADAQQgeADgeACIgCAWQAKgEARAAIACgLIAOACQAFABgFAEIAAAFQAWACAMAMQANANAAAVQAAATgMAMQgNANgdAFgAgsAQQgMANAAAUQAAAGADAEQACACAFAAQAKAAANgOQgHgVgBgUQgGADgHAHgAgRAAQAAASAHARQAKgQAFgWQgLAAgLADg");
	this.shape_889.setTransform(339.1,45.575);

	this.shape_890 = new cjs.Shape();
	this.shape_890.graphics.f("#FFFFFF").s().p("AAEA0QAZgHAOgOQANgOAAgSQAAgWgOgPQgPgPgfACIAMAGQAJADgJAFQgLBFgRARQgJAJgKAAQgLAAgHgGQgQgRAAgaQAAgeAWgVQAXgYAiAAQAfAAASARQATAUAAAbQAAAcgSASQgMAMgYALgAgnghQgSASAAAaQAAAQAKALQADACAEAAQAEAAAFgFQAQgQAIhGQgSAEgOAOg");
	this.shape_890.setTransform(321.5,45.975);

	this.shape_891 = new cjs.Shape();
	this.shape_891.graphics.f("#FFFFFF").s().p("AgkgJIghANIgIgNIAmgOQgDgQgEgbIAQAAQAHABgHAEQABAMAEAVIAigNIACggIANAAQAHABgGAEIgCAYIANgBQAUAAALAKQALAMAAARQAAAQgJAJQgKAKgRAAQgWAAgOgMIAHgNQAPAKAMAAQAMAAAHgHQAEgEAAgJQAAgLgHgHQgHgIgNAAQgPAAgOAGIgdAMQANAtAQAlIgOAGQgRgmgMgtg");
	this.shape_891.setTransform(303.75,45.625);

	this.shape_892 = new cjs.Shape();
	this.shape_892.graphics.f("#FFFFFF").s().p("AgGgRQgEgDgFgBQgEAAgDADIgsAmIgOgOQATgLAfgcQAHgGAHgBQAJABAHAGQA1ArAcAOIgQARQgngegggcg");
	this.shape_892.setTransform(285.625,45.9);

	this.shape_893 = new cjs.Shape();
	this.shape_893.graphics.f("#FFFFFF").s().p("AhFBIQAUgtAHgvIgeABIgDgOQAUAAAQgBIAEgmIAPADQAHACgGADIgGAcQAQgCAMgDIAEAOIgiAFQgKA+gQAkgAAmBLQgbAAgWgNIAGgMQARAKAaAAIAfAAIAAAPgAgBgBQAcgMAjAAIADAOQgpACgXAKgAAcgzIAHgKIAbASIgHAKIgbgSgAArhBIAFgKQAMAGAQAMIgGAKIgbgSg");
	this.shape_893.setTransform(256.55,45.175);

	this.shape_894 = new cjs.Shape();
	this.shape_894.graphics.f("#FFFFFF").s().p("AgxBEQgFgHgBgLQABgKAGgHQAKgJASAAIASABIAAgWIg2ACIAAgOIA2gBIAAgZIhCACIAAgNIBCgDIAAgbIAMAAQAIABgHAEIAAAVIA6gDIAAAPIg6ACIAAAZIAugBIAAANIguABIAAAZQAdAHAbANIgIAQQgagQgWgGQAAASgJAKQgHAIgTAAQgPAAgKgJgAgmArQgDADAAAGQAAAEADADQAFAFALAAQAIAAAGgFQAGgHgBgOIgPgCQgOAAgGAHg");
	this.shape_894.setTransform(239.95,45.5);

	this.shape_895 = new cjs.Shape();
	this.shape_895.graphics.f("#FFFFFF").s().p("AgLAoQgJgTAAgVQAAgYAJgUQAHgQASgQIAHAHQgRAQgGAOQgIAQAAAXQAAASAIARQAGAQARASIgHAIQgRgTgIgSg");
	this.shape_895.setTransform(228.375,45.8);

	this.shape_896 = new cjs.Shape();
	this.shape_896.graphics.f("#FFFF00").s().p("AhTBZQgIgJgBgNQAAgaAQgQQANgMATgKIAAgmQgWADgUAAIgCgTQATABAZgDIAAgtIASAAQAHACgHAFIAAAjQAUgDAPgHIAEATQgPAGgYADIAAAkQAYgHANAAQAmAAATASQAQAPAAAXQAAAUgLALQgOAOgUAAQgTAAgKgKQgJgJgFgKIAPgLQAEAIAHAHQAHAHAKAAQALAAAIgIQAHgHAAgNQAAgOgNgNQgMgMgaAAQgSAAgWAHIAAAwQAAARgKAKQgKAKgPAAQgMAAgKgKgAg/AlQgMAMAAAQQAAAJAEADQAFAFAGAAQAQAAAAgZIAAgjIgTAPgAAhg8IAOgPQAeATAQASIgPAPQgVgWgYgPg");
	this.shape_896.setTransform(393.5,18.775);

	this.shape_897 = new cjs.Shape();
	this.shape_897.graphics.f("#FFFF00").s().p("AgugLIgrARIgKgRIAxgTQgFgUgDgjIATAAQAJACgIAFQAAAPAGAbIAsgQIACgqIARAAQAJACgIAFIgCAfQAIgCAIAAQAaAAANAOQAPAOAAAXQAAAUgLALQgNANgWAAQgdAAgRgPIAIgRQAUANAQAAQAPAAAJgJQAFgFAAgLQAAgPgJgJQgKgKgQAAQgSAAgSAHIgmAQQAQA5AWAwIgUAIQgUgxgQg5g");
	this.shape_897.setTransform(349.375,18.825);

	this.shape_898 = new cjs.Shape();
	this.shape_898.graphics.f("#FFFF00").s().p("AgIgWQgGgEgFAAQgFAAgEADIg5AxIgSgSQAZgOAngkQAJgJAJAAQAMAAAJAJQBEA3AkASIgVAVQgyglgpglg");
	this.shape_898.setTransform(326.225,19.175);

	this.shape_899 = new cjs.Shape();
	this.shape_899.graphics.f("#FFFF00").s().p("AgLBjQgkAAgOgPQgLgKAAgRQAAgOAKgKQAPgPAvAAQAQAAAQADIgWgZQgpAEgzAAIgCgSQAtABAogFQgFgLgEgLQghADgkAAIgCgSQAlABAegDQgFgQgDgVIAUAAQAIACgIAFIAFAbQAXgCAYgHIAHASIgxAIQADALAIAMQAdgFAbgIIAJATQgYAFgfAFQANARAWAQIgQAPQgggHgSAAQgkAAgLALQgGAGAAAHQAAAJAFAGQAIAHAhAAIA2AAIgEAUg");
	this.shape_899.setTransform(269.9,18.525);

	this.shape_900 = new cjs.Shape();
	this.shape_900.graphics.f("#FFFF00").s().p("Ag+BWQgIgHAAgPQAAgNAJgJQAMgLAYAAIAWABIAAgcIhEACIAAgRIBEgCIAAgfIhUACIAAgSIBUgCIAAgjIAPAAQALACgJAFIAAAaIBKgDIAAASIhKADIAAAgIA7gBIAAARIg7ABIAAAhQAlAHAjARIgKAVQghgWgdgGQAAAXgMALQgJAMgZAAQgSAAgMgNgAgxA3QgEAEAAAHQAAAFAEAFQAHAGAOAAQAKAAAIgHQAHgIgBgSQgJgCgKAAQgSAAgIAIg");
	this.shape_900.setTransform(156.9,18.65);

	this.shape_901 = new cjs.Shape();
	this.shape_901.graphics.f("#FFFF00").s().p("AggBHQAigVAAgWQgIAFgJAAQgLAAgHgGQgJgJAAgLQAAgJAJgJQAJgJAMAAQAJAAAHADIAAgQIhNAFIgDgPIBQgEIAAggIAMAAQAIABgHAEIAAAbIA8gEIAAAOIg8AEIAAAaQADALAAAQQgBAkgmAZgAgXgDQgEAEAAAGQAAAHADAEQAEADAIAAQAHAAAFgFQAEgEAAgHQAAgFgEgEQgEgEgGABQgIAAgFAEg");
	this.shape_901.setTransform(423.6,16.3);

	this.shape_902 = new cjs.Shape();
	this.shape_902.graphics.f("#FFFF00").s().p("AgwBDQgHgGAAgLQAAgKAIgHQAJgJATAAIARAAIAAgVIg2ABIAAgNIA2gBIAAgYIhCACIAAgPIBCgCIAAgbIAMAAQAHABgGAFIAAAUIA6gCIAAANIg6ADIAAAZIAugBIAAANIguABIAAAaQAdAGAcANIgIAPQgagQgXgFQAAASgJAJQgIAJgTAAQgOAAgJgKgAgmAqQgDAEAAAFQAAAFADADQAFAFALAAQAIAAAGgGQAGgGAAgOIgQgBQgOAAgGAFg");
	this.shape_902.setTransform(407.05,16.2);

	this.shape_903 = new cjs.Shape();
	this.shape_903.graphics.f("#FFFF00").s().p("AgOBFQgbAAAAgbIAAgyIgjADIgCgPIAlgCIAAgkIANAAQAHABgGAFIAAAdIA0gDIAAgqIANAAQAHABgGAFIAAAjIAmgCIACAPIgoAAIAAAZQAAAUgTAAIgWAAIgDgQIAXAAQAHAAAAgHIAAgVIg0ADIAAAzQAAAMAOAAIBEAAIgDAQg");
	this.shape_903.setTransform(389.975,16.425);

	this.shape_904 = new cjs.Shape();
	this.shape_904.graphics.f("#FFFF00").s().p("AglBEIAFgRQARAJAKAAQAIAAADgEQAEgFAAgKQAAgLgGgGQgHgJgLgFQgRgHgDgDQgEgDAAgHQAAgGAHgMIARAHQgGAIAAADQAAACAIADQAVAJAIAHQALAMAAASQAAASgJAKQgJAIgPAAQgOAAgSgJgAhRAzQATgSAVgSIANALQgbAVgOAQgAAiAIIAMgJQAXAVANAXIgNAKQgUgfgPgOgAgig4IAJgPQAWANAYAGIgIAQQghgMgOgIgAAgg1IAHgJQAOAIALAJIgHAJQgOgMgLgFgAAqhEIAHgIQAPAIAKAJIgHAIQgOgLgLgGg");
	this.shape_904.setTransform(372.325,16.25);

	this.shape_905 = new cjs.Shape();
	this.shape_905.graphics.f("#FFFF00").s().p("AhNBEQAUggAQgyIgfAEIgCgQQANAAAXgCQAGgWAEgWIAPAFQAJADgJADIgJAgQAIgCAKABQAIAAAGAEQAIAIAAAeQAAAogMAMQgGAHgKAAQgNAAgNgQIAJgMQALALAGAAQAEAAACgDQAHgIAAgjQAAgSgDgEQgCgDgHAAIgRACQgPAzgUAlgAAagjIANgJQAcAeALAoIgPAHQgNgugYgWg");
	this.shape_905.setTransform(354.15,16);

	this.shape_906 = new cjs.Shape();
	this.shape_906.graphics.f("#FFFF00").s().p("AgIAwQgQgQAAgXQAAghAZgSIhCAKIgFgRQBFgEBFgNIADAQQgZAAgOAGQgQAFgNAOQgMANAAAUQAAARAJALQAOAOAoABIgFAPQgqgCgPgQg");
	this.shape_906.setTransform(325.025,16.75);

	this.shape_907 = new cjs.Shape();
	this.shape_907.graphics.f("#FFFF00").s().p("AgoBOIAAg6IgeAnIgMgMIAcghQAIgKAGgJIAAgRIgeALIgFgPIAjgJIAAgqIANAAQAGACgEAEIAAAfIAHAFQAGACgIAEIgFANIAAAFQAfgfARAAQAVAAgCAcIgDA2QgBALAJAAQAKAAADgFQAHgIAEgKIAMAJQgHAOgHAGQgIAJgMAAQgaAAABgaIAEg1QAAgNgIAAQgNAAggAhIAABHg");
	this.shape_907.setTransform(307.9,16.125);

	this.shape_908 = new cjs.Shape();
	this.shape_908.graphics.f("#FFFF00").s().p("AhCAsQgFgMAAgnQAAgcADgdIAOAFQAJACgIAEQgDAaAAAWQAAAbAEAMQADAMAIAAQAHAAAFgLIAIgRIAOAKQgHAQgHAIQgJAMgKAAQgSAAgIgUgAASgtIAPgJQAgAiAHAtIgTAGQgJgwgagcg");
	this.shape_908.setTransform(290.6,16.45);

	this.shape_909 = new cjs.Shape();
	this.shape_909.graphics.f("#FFFF00").s().p("AgJBQQgWAAgJgJQgHgIAAgKQAAgLAJgJQAOgOAagLQAAgIgCgDQgDgDgJAAQgOAAgdAYIgMgLQAhgUAMgYIgnACIgDgNIAwgDQADgIAFgUIAMAEQAHADgHACIgFASQAYgCAYgDIACAOIg2AFQgHAOgHAIQAIgCAIAAQAIgBAGAHQAEADABAKIAvgPIAFAQQgbAFgYAJIAAAeIgOAAIAAgZQgUALgGAFQgIAJAAAHQAAAFAEAEQAFAEAOAAIA6AAIAAAOg");
	this.shape_909.setTransform(274.075,16.25);

	this.shape_910 = new cjs.Shape();
	this.shape_910.graphics.f("#FFFF00").s().p("AgoA7QAogWgBgoIhGAAIAAgPIBGAAIAAgbIgzADIgGgOQBDgBAkgMIAIAPQACAFgIgEQgPAEgSACIAAAdIA6AAIAAAPIg6AAQAAAxgrAYg");
	this.shape_910.setTransform(258.225,16.8);

	this.shape_911 = new cjs.Shape();
	this.shape_911.graphics.f("#FFFF00").s().p("AggArQAggLASgSQAUgTACgvIAPAFQAHACgHADQgFAtgUAVQgVAUggAMgAg5gnIAOgHQAKAOAIATIgOAHQgJgTgJgOgAgUgwIANgHQAJANAIATIgOAHQgIgTgIgNg");
	this.shape_911.setTransform(243.4875,18.425);

	this.shape_912 = new cjs.Shape();
	this.shape_912.graphics.f("#FFFF00").s().p("AAGBKIAAhRQgYATghAOIgMgNQBJgfAmg3IANAKQAGAFgKACQgOASgVASIAABeg");
	this.shape_912.setTransform(229.4591,16.35);

	this.shape_913 = new cjs.Shape();
	this.shape_913.graphics.f("#FFFF00").s().p("AhJAzQBKgwAVgwIhLAFIgDgRIBRgDIAIgCIAMALQAEAFgHABQgOAYgPATQAfAWAeAfIgPAMQgdgfgbgVQgbAdgjAXg");
	this.shape_913.setTransform(213.85,16.625);

	this.shape_914 = new cjs.Shape();
	this.shape_914.graphics.f("#FFFF00").s().p("AAFA0QAYgHAOgOQANgOAAgSQAAgWgOgPQgPgPgeACIALAGQAJADgJAFQgLBFgRARQgJAJgKAAQgLAAgGgGQgRgRAAgaQAAgeAVgVQAZgYAhAAQAfAAARARQAUAUAAAbQAAAcgSASQgMAMgZALgAgnghQgSASAAAaQAAAQALALQACACAEAAQAEAAAFgFQAQgQAIhGQgTAEgNAOg");
	this.shape_914.setTransform(196.7,16.675);

	this.shape_915 = new cjs.Shape();
	this.shape_915.graphics.f("#FFFF00").s().p("AgqBGIAAiMIAOAAQAIACgGAEIAAAtQAiAKAjAQIgJAQQgkgUgYgFIAABIg");
	this.shape_915.setTransform(182.7,16.35);

	this.shape_916 = new cjs.Shape();
	this.shape_916.graphics.f("#FFFF00").s().p("AAGBKIAAhRQgYATghAOIgMgNQBJgfAmg3IANAKQAGAFgKACQgOASgVASIAABeg");
	this.shape_916.setTransform(168.7091,16.35);

	this.shape_917 = new cjs.Shape();
	this.shape_917.graphics.f("#FFFF00").s().p("AghA5QBDgRAJg3IhqAAIAAgQIBqAAIAHgCIAMAIQAEADgFADQgLBFhGAWgAgzg3IAAgQIBgAAIAAAQg");
	this.shape_917.setTransform(154.0092,17.075);

	this.shape_918 = new cjs.Shape();
	this.shape_918.graphics.f("#FFFFFF").s().p("AgkBOQAmgWAAgZQgJAGgJgBQgNAAgIgGQgJgKAAgMQAAgMAJgIQAKgKANAAQAKAAAHADIAAgSIhVAGIgDgRIBYgEIAAglIAPAAQAIACgGAFIAAAdIBBgEIAAAQIhBADIAAAeQACANAAASQAAAngrAbgAgagDQgEADgBAIQAAAIAFADQAEAEAIAAQAJAAAFgGQADgEAAgHQAAgGgDgFQgEgDgIgBQgIAAgGAGg");
	this.shape_918.setTransform(474.85,17.35);

	this.shape_919 = new cjs.Shape();
	this.shape_919.graphics.f("#FFFFFF").s().p("AgMA1QgSgRAAgaQAAgkAdgVIhLALIgFgSQBNgGBMgNIAEASQgcAAgPAGQgSAGgOAPQgOAPAAAWQAAATALALQAPAQAtACIgHARQgugDgRgSgAAdgNIAHgKIAeAUIgIAIQgRgLgMgHgAAsggIAIgKIAeAUIgIAJIgegTg");
	this.shape_919.setTransform(456.725,17.825);

	this.shape_920 = new cjs.Shape();
	this.shape_920.graphics.f("#FFFFFF").s().p("AhJAxQgGgNAAgrQAAggADggIAQAEQAKADgJAFQgDAdAAAXQAAAfAEAOQAEAOAIAAQAIAAAGgNIAIgTIAQALQgHASgIAJQgLANgKABQgUAAgJgXgAAUgyIARgKQAkAlAHAzIgVAGQgKg2gdgeg");
	this.shape_920.setTransform(438.15,17.5);

	this.shape_921 = new cjs.Shape();
	this.shape_921.graphics.f("#FFFFFF").s().p("AgtBWIAAhAIghArIgNgMIAfglQAJgLAGgLIAAgSIghALIgGgQIAngKIAAguIAPAAQAHABgGAFIAAAjIAJAFQAHADgJAEIgHAPIAAAFQAkgiATAAQAXAAgCAfIgEA7QgBANAKAAQALAAAEgGQAHgIAFgMIANALQgHAPgIAHQgKAKgNAAQgdAAABgeIAFg6QAAgPgJAAQgOAAglAlIAABOg");
	this.shape_921.setTransform(418.5,17.125);

	this.shape_922 = new cjs.Shape();
	this.shape_922.graphics.f("#FFFFFF").s().p("AgJBWQgfAAgNgNQgJgJAAgPQAAgLAIgJQAOgNAoAAQAOAAAOACIgTgWQgkAEgsAAIgCgPQAoAAAigDQgFgLgDgJQgdACgfAAIgBgPQAgAAAZgCQgDgOgDgSIARAAQAHACgHAEIAEAYQAUgDAVgFIAGAQIgqAHQADAJAGAKQAZgEAYgHIAHARQgUAEgbAEQALAPATAOIgNANQgcgGgQAAQgfAAgJAJQgGAGAAAGQAAAIAFAFQAGAGAdAAIAvAAIgDARg");
	this.shape_922.setTransform(400.025,17.075);

	this.shape_923 = new cjs.Shape();
	this.shape_923.graphics.f("#FFFFFF").s().p("AhaBPQAXgiARg4IgiAEIgCgRQAPAAAYgDQAHgXAGgZIAQAEQAJAFgKADIgKAjQAKgBAKgBQAKABAFAFQAKAJAAAgQAAAtgNAOQgIAHgKABQgPAAgOgSIAKgOQANANAGAAQAEgBADgDQAIgIAAgnQAAgVgFgEQgBgDgIAAIgTACQgQA4gXAqgAAZgjIAOgKQAhAiALAsIgRAIQgOgzgbgZgAAjg6IAJgJQAOAIARANIgKALQgSgPgMgIgAAyhLIAJgKQAOAIASAOIgJAJQgRgNgPgIg");
	this.shape_923.setTransform(368.75,16.55);

	this.shape_924 = new cjs.Shape();
	this.shape_924.graphics.f("#FFFFFF").s().p("AgZBHQAfgHASgSQAPgPAAgUQAAgNgIgIQgHgHgLABQgVACgpAOIgIgVIA3gMQAMgDAHAAQASAAALALQAMANAAAWQAAAfgVAVQgTATgfAIgAgkhFIAEgTQArAKAfADIgDATQgggDgrgKg");
	this.shape_924.setTransform(350.925,17.4);

	this.shape_925 = new cjs.Shape();
	this.shape_925.graphics.f("#FFFFFF").s().p("AgZBHQgIgIAAgMQAAgLAJgIQAJgJAQAAQAMAAAIACQABgRgBgQIg3ACIAAgQIA2gCIgCgdIgyACIAAgQIBlgFIAAAQIgjACIADAdIApgCIAAAQIgpACQACATgBAUQAYALAUANIgJAPQgbgSgJgEQAAAPgHAHQgKAKgTAAQgRAAgJgIgAgOApQgEAFAAAFQAAAGADADQAFAFAKAAQALAAAFgGQAGgFgBgNQgJgEgLAAQgKAAgFAEgAhRAWQAAgzAIgxIAQAEQAKACgIAEQgKAiAAA2QAAAeAFAWIgSADQgEgVABggg");
	this.shape_925.setTransform(334.65,17.425);

	this.shape_926 = new cjs.Shape();
	this.shape_926.graphics.f("#FFFFFF").s().p("AhIBOQAVgxAJg1IgiABIgDgPQAVAAARgCIAGgqIAQADQAJACgHAEIgHAgQASgDAOgEIADAQIglAGQgMBFgRAogAAuBSQgeAAgZgOIAHgOQATALAdAAIAjAAIAAARgAABgCQAigOAnAAIACAQQgsABgbALg");
	this.shape_926.setTransform(314.75,17.025);

	this.shape_927 = new cjs.Shape();
	this.shape_927.graphics.f("#FFFFFF").s().p("AgHABQgFgDgEAAQgFAAgDACIgxArIgQgPQAVgNAigfQAIgHAIgBQAKABAIAHQA7AwAfAPIgSASQgrgggkgggAARgkIAJgKQAOAHATAOIgKAJQgRgNgPgHgAAhg3IAKgJQANAGASAPIgJAJQgSgOgOgHg");
	this.shape_927.setTransform(295.725,15.6);

	this.shape_928 = new cjs.Shape();
	this.shape_928.graphics.f("#FFFFFF").s().p("AgXBTIgGgRIATAAQAmAAAKgKQAIgJAAgKQAAgKgHgIQgHgHgRAAQghAAgcAiIgQgCIAJhTIAQAEQAIADgIADIgFAyQAbgXAiAAQAVAAANAMQAKAKAAARQAAARgNANQgQAQgrAAgAguhEIAHgOQAWAFAlANIgIAQQgbgLgfgJg");
	this.shape_928.setTransform(277.775,17.2);

	this.shape_929 = new cjs.Shape();
	this.shape_929.graphics.f("#FFFFFF").s().p("AgaBPQgIgIAAgMQAAgLAIgHQAKgLASAAQAOAAAIADIAAgvIAOAAQAIACgHAEIAAAtQAUAGAVALIgKAPQgRgLgOgEQgCARgIAHQgJAKgRAAQgVAAgIgJgAgOAyQgEADAAAGQAAAFADAEQAFAEALAAQALAAAFgEQAHgIAAgNQgKgDgMABQgLgBgFAGgAhQAsQAYgrALgiQgMACgTAAIgDgQQAUAAATgCIAKgmIAOAGQAIACgIAEIgHAYQANgBANgEIAEARQgVAEgOABQgMAngZAvgAAXgpIAGgPQAWAHAeAMIgHAQQgggOgTgGg");
	this.shape_929.setTransform(260.525,17.15);

	this.shape_930 = new cjs.Shape();
	this.shape_930.graphics.f("#FFFFFF").s().p("AAAA3IgGgiQgBgJgKAAQgTgBgOAYQgJAOgIAWIgSgKQAggyAshaIAQAJQAGAFgIABQgPAYgXAqQANgFAKAAQAKAAAEAFQAGAFABAQIAFAeQACAKAKAAQALAAAHgHQAPgPAIgrIARAIQgKAtgOAOQgQAPgTAAQgYAAgDgZg");
	this.shape_930.setTransform(241.925,17.1);

	this.shape_931 = new cjs.Shape();
	this.shape_931.graphics.f("#FFFFFF").s().p("AAJBWQgnAAgRgQQgLgMAAgPQgBgPAJgIQAOgOAeAAQAcAAAFADQgTgXgHgQQgfACgfAAIgEgPQAlAAAYgBQgHgXgEgSIAQAAQAIABgGAFQADAOAHASQAbgCATgEIAEARIgtAEQAQAeAhAVIgNAOQgdgNgaAAQgaAAgLAKQgEAFAAAIQAAAIAHAHQALALAnAAIAcAAIgEARg");
	this.shape_931.setTransform(224.8,17.2);

	this.shape_932 = new cjs.Shape();
	this.shape_932.graphics.f("#FFFFFF").s().p("AgiAUQgMgKAAgIQAAgIAJgIQAxgvAPgYIAPALQAGAHgLgBQgLARgxAvQgDADAAABQAAAFADACQAqAjAbAeIgOAOQgbgggngig");
	this.shape_932.setTransform(211.3,17.125);

	this.shape_933 = new cjs.Shape();
	this.shape_933.graphics.f("#FFFFFF").s().p("AhIBOQAVgxAIg1IghABIgEgPQAWAAASgCIAFgqIAQADQAJACgIAEIgGAgQASgDAOgEIADAQIglAGQgMBFgRAogAAuBSQgdAAgagOIAHgOQAUALAcAAIAiAAIAAARgAABgCQAhgOAnAAIAEAQQguABgZALg");
	this.shape_933.setTransform(195.9,17.025);

	this.shape_934 = new cjs.Shape();
	this.shape_934.graphics.f("#FFFFFF").s().p("AgYBIQgIgIAAgMQAAgLAGgHQAKgJARAAQAKAAALACQABgagBgaIg5ADIAAgQIA3gDQgBgWgCgRIAQAAQAJABgHAFIABAgIArgCIAAAQIgpACQACAcgCAeQAXAJAWAPIgJAPQgQgMgUgKQAAAOgJAJQgJAJgSAAQgRAAgJgJgAgNAsQgEAEAAAEQAAAGADADQAFAGAKAAQALAAAFgGQAFgGAAgMQgOgEgHAAQgKAAgEAFgAhSAbQAAg/AJgmIARADQAGADgGADQgJAbAABBQAAAdAEASIgSADQgDgVAAgdg");
	this.shape_934.setTransform(164.125,17.225);

	this.shape_935 = new cjs.Shape();
	this.shape_935.graphics.f("#FFFFFF").s().p("AAAA3IgGgiQgBgJgKAAQgTgBgOAYQgJAOgIAWIgSgKQAggyAshaIAQAJQAGAFgIABQgPAYgXAqQANgFAKAAQAKAAAEAFQAGAFABAQIAFAeQACAKAKAAQALAAAHgHQAPgPAIgrIARAIQgKAtgOAOQgQAPgTAAQgYAAgDgZg");
	this.shape_935.setTransform(143.925,17.1);

	this.shape_936 = new cjs.Shape();
	this.shape_936.graphics.f("#FFFFFF").s().p("Ag3A/QgQgPAAgZQABgiAagrIgjAJIgEgTQAkgCAWgKIAKAPQgGABgEAFQgdArAAAeQABAWALALQAJAJATAAQAQAAAJgKQAPgPAAgqQAAgmgGgXIAUgDQABAUAHATQAKAZAaAdIgOANQgOgQgPgeIABAOQAAArgRARQgPAPgagBQgZAAgOgOg");
	this.shape_936.setTransform(124.8,17.9);

	this.shape_937 = new cjs.Shape();
	this.shape_937.graphics.f("#FFFFFF").s().p("AgiAUQgLgKAAgIQAAgIAIgIQAygvAOgYIAPALQAGAHgLgBQgLARgxAvQgDADAAABQAAAFADACQAqAjAbAeIgOAOQgbgggngig");
	this.shape_937.setTransform(109.4,17.125);

	this.shape_938 = new cjs.Shape();
	this.shape_938.graphics.f("#FFFFFF").s().p("AAJBWQgoAAgQgQQgLgMAAgPQAAgPAIgIQAOgOAeAAQAcAAAFADQgSgXgHgQQggACgfAAIgFgPQAnAAAXgBQgIgXgDgSIARAAQAHABgGAFQADAOAHASQAagCAUgEIAEARIgsAEQAPAeAhAVIgMAOQgegNgbAAQgaAAgKAKQgEAFAAAIQAAAIAHAHQALALAnAAIAcAAIgEARg");
	this.shape_938.setTransform(95.85,17.2);

	this.shape_939 = new cjs.Shape();
	this.shape_939.graphics.f("#000000").s().p("AgkBPQAmgXAAgZQgIAGgLgBQgNABgGgIQgKgJAAgMQAAgMAKgIQAIgKAOAAQAKAAAHADIAAgSIhUAGIgEgRIBYgEIAAglIAPAAQAJACgIAFIAAAdIBCgEIAAAQIhCAEIAAAdQADANAAASQgBAngqAbgAgagDQgFADAAAIQABAIAEADQADAEAJAAQAIAAAGgGQAEgEgBgHQABgGgEgFQgEgDgHgBQgJAAgGAGg");
	this.shape_939.setTransform(477.4,19.05);

	this.shape_940 = new cjs.Shape();
	this.shape_940.graphics.f("#000000").s().p("AgMA1QgSgRAAgaQAAgkAdgVIhLALIgFgSQBNgGBMgNIAEASQgcAAgPAGQgSAGgOAPQgOAPAAAWQAAATALALQAPAQAtACIgHARQgugDgRgSgAAdgNIAHgKIAeAUIgIAIQgRgLgMgHgAAsggIAIgKIAeAUIgIAJIgegTg");
	this.shape_940.setTransform(459.275,19.525);

	this.shape_941 = new cjs.Shape();
	this.shape_941.graphics.f("#000000").s().p("AhJAxQgGgNAAgrQAAggADgfIAQADQAKADgJAFQgDAdAAAXQAAAfAEAOQAEAOAIAAQAJAAAGgNIAHgTIAQALQgHASgIAJQgLANgLABQgTgBgJgWgAAUgyIARgKQAjAmAIAyIgVAGQgJg2gegeg");
	this.shape_941.setTransform(440.7,19.2);

	this.shape_942 = new cjs.Shape();
	this.shape_942.graphics.f("#000000").s().p("AgsBWIAAhAIgiArIgNgMIAfglQAIgLAIgLIAAgSIgiALIgGgQIAogKIAAguIAOAAQAHABgFAFIAAAjIAIAFQAHADgJAEIgGAPIAAAFQAjgiATAAQAXAAgCAfIgEA7QgBANALAAQAJAAAFgGQAHgIAFgMIANALQgHAPgIAHQgKAKgNAAQgdAAACgeIADg6QABgPgJAAQgOAAgkAlIAABOg");
	this.shape_942.setTransform(421.05,18.825);

	this.shape_943 = new cjs.Shape();
	this.shape_943.graphics.f("#000000").s().p("AgJBWQgfAAgNgNQgJgJAAgPQAAgLAIgJQAOgNAoAAQAOAAAOACIgTgWQgkAEgsAAIgCgPQAoAAAigDQgFgLgDgJQgdACgfAAIgBgPQAgAAAZgCQgDgOgDgSIARAAQAHACgHAEIAEAYQAUgDAVgFIAGAQIgqAHQADAJAGAKQAZgEAYgHIAHARQgUAEgbAEQALAPATAOIgNANQgcgGgQAAQgfAAgJAJQgGAGAAAGQAAAIAFAFQAGAGAdAAIAvAAIgDARg");
	this.shape_943.setTransform(402.575,18.775);

	this.shape_944 = new cjs.Shape();
	this.shape_944.graphics.f("#000000").s().p("AhaBPQAXgiAQg4IghAEIgCgRQAOAAAagDQAGgYAFgYIARAEQAJAEgKAEIgJAjQAJgCAKABQAKAAAGAFQAJAJAAAgQAAAugOANQgGAHgLABQgOgBgPgRIAKgOQAMAMAHAAQADAAAEgDQAIgIAAgnQAAgVgFgEQgBgDgIAAIgTACQgQA4gXAqgAAZgjIAOgKQAhAiALAtIgRAHQgOgzgbgZgAAjg6IAJgJQAOAIARANIgKALQgSgPgMgIgAAyhLIAKgKQANAIASAOIgKAJQgQgNgPgIg");
	this.shape_944.setTransform(371.3,18.25);

	this.shape_945 = new cjs.Shape();
	this.shape_945.graphics.f("#000000").s().p("AgZBHQAfgHASgSQAPgPAAgUQAAgNgIgIQgHgHgLABQgVACgpAOIgIgVIA3gMQAMgDAHAAQASAAALALQAMANAAAWQAAAfgVAVQgTASgfAJgAgkhFIAEgTQArAKAfADIgDATQgggDgrgKg");
	this.shape_945.setTransform(353.475,19.1);

	this.shape_946 = new cjs.Shape();
	this.shape_946.graphics.f("#000000").s().p("AgZBHQgIgIAAgMQAAgLAIgIQAKgJAPAAQANAAAJACQABgRgCgQIg4ACIAAgQIA3gCIgDgdIgwACIAAgQIBkgFIAAAQIgjACIACAdIAqgCIAAAQIgpACQACATgBAUQAYALAUANIgJAPQgbgSgJgEQAAAPgHAHQgKAKgTAAQgSAAgIgIgAgNApQgFAFAAAFQAAAGADADQAFAFAKAAQAKAAAGgGQAGgFgBgNQgJgEgMAAQgKAAgDAEgAhSAWQAAgzAJgxIARAEQAJACgIAEQgKAiAAA2QAAAeAFAWIgSADQgDgVgBggg");
	this.shape_946.setTransform(337.2,19.125);

	this.shape_947 = new cjs.Shape();
	this.shape_947.graphics.f("#000000").s().p("AhIBOQAVgxAIg1IghABIgEgPQAXAAAQgCIAGgqIAQADQAIACgHAEIgGAgQASgDAOgEIADAQIglAGQgMBFgRAogAAuBSQgeAAgZgOIAHgOQAUALAcAAIAjAAIAAARgAABgCQAhgOAnAAIAEAQQguABgZALg");
	this.shape_947.setTransform(317.3,18.725);

	this.shape_948 = new cjs.Shape();
	this.shape_948.graphics.f("#000000").s().p("AgHABQgFgDgEAAQgFAAgDACIgxArIgQgPQAVgNAigfQAIgHAIgBQAKABAIAHQA7AwAfAPIgSATQgrgggkghgAARgkIAJgKQAOAHATAOIgKAKQgRgOgPgHgAAhg4IAKgJQANAIASAOIgJAKQgSgOgOgJg");
	this.shape_948.setTransform(298.275,17.3);

	this.shape_949 = new cjs.Shape();
	this.shape_949.graphics.f("#000000").s().p("AgXBTIgGgRIATAAQAmAAAKgKQAIgJAAgKQAAgKgHgIQgHgHgRAAQghAAgcAiIgQgCIAJhTIAQADQAIAEgIADIgFAyQAbgXAiAAQAVAAANAMQAKAKAAARQAAARgNANQgQAQgrAAgAguhEIAHgOQAWAFAlANIgIAQQgbgLgfgJg");
	this.shape_949.setTransform(280.325,18.9);

	this.shape_950 = new cjs.Shape();
	this.shape_950.graphics.f("#000000").s().p("AgaBPQgIgIAAgNQAAgJAIgJQAKgJASgBQAOAAAIADIAAgvIAOAAQAIACgHAEIAAAtQAUAGAVALIgKAPQgRgKgOgFQgCARgIAHQgJAKgRAAQgVAAgIgJgAgOAxQgEAEAAAFQAAAGADADQAFAFALAAQALAAAFgFQAHgHAAgNQgKgCgMAAQgLAAgFAEgAhQAsQAYgrALgiQgMACgTAAIgDgQQAUAAATgCIAKgmIAOAGQAIACgIADIgHAZQANgBANgEIAEAQQgVAFgOABQgMAngZAvgAAXgpIAGgPQAWAHAeAMIgHAQQgggOgTgGg");
	this.shape_950.setTransform(263.075,18.85);

	this.shape_951 = new cjs.Shape();
	this.shape_951.graphics.f("#000000").s().p("AAAA2IgGghQgBgJgKAAQgTAAgOAXQgJAOgIAWIgSgKQAggxAshcIAQAJQAGAGgIABQgPAYgXAqQANgFAKAAQAKAAAEAFQAGAFABAQIAFAeQACAKAKAAQALAAAHgHQAPgPAIgrIARAIQgKAtgOAOQgQAPgTAAQgYAAgDgag");
	this.shape_951.setTransform(244.475,18.8);

	this.shape_952 = new cjs.Shape();
	this.shape_952.graphics.f("#000000").s().p("AAJBWQgoAAgQgQQgMgMAAgPQABgOAIgJQAOgOAeAAQAdAAAEADQgTgXgGgQQgfACggAAIgFgPQAnAAAXgCQgHgWgEgSIARAAQAGABgFAFQADAPAGARQAbgBAUgGIAEASIgsAFQAPAdAhAVIgMAOQgdgNgcAAQgaAAgKAKQgEAFAAAIQAAAIAHAHQALALAnAAIAcAAIgEARg");
	this.shape_952.setTransform(227.35,18.9);

	this.shape_953 = new cjs.Shape();
	this.shape_953.graphics.f("#000000").s().p("AgiAUQgMgKAAgIQAAgIAJgIQAygvAPgYIANALQAIAHgLgBQgMARgxAvQgDADAAABQAAAFADACQArAjAbAeIgPAOQgbgggngig");
	this.shape_953.setTransform(213.85,18.825);

	this.shape_954 = new cjs.Shape();
	this.shape_954.graphics.f("#000000").s().p("AhJBOQAWgxAJg1IgiABIgDgPQAVAAASgCIAFgqIAQADQAIACgHAEIgGAgQASgDAOgEIADAQIglAGQgMBFgRAogAAuBSQgdAAgagOIAHgOQATALAdAAIAiAAIAAARgAABgCQAigOAnAAIACAQQgsABgbALg");
	this.shape_954.setTransform(198.45,18.725);

	this.shape_955 = new cjs.Shape();
	this.shape_955.graphics.f("#000000").s().p("AgYBIQgIgIAAgMQAAgLAGgHQAKgJARAAQAKAAALACQABgagBgaIg5ADIAAgQIA3gDQgBgWgCgRIAQAAQAJABgHAFIABAgIArgCIAAAQIgpACQACAcgCAeQAXAJAWAPIgJAPQgQgMgUgKQAAAOgJAJQgJAJgSAAQgRAAgJgJgAgNAsQgEAEAAAEQAAAGADADQAFAGAKAAQALAAAFgGQAFgGAAgMQgOgEgHAAQgKAAgEAFgAhSAbQAAg/AJgmIARADQAGADgGADQgJAbAABBQAAAdAEASIgSADQgDgVAAgdg");
	this.shape_955.setTransform(166.675,18.925);

	this.shape_956 = new cjs.Shape();
	this.shape_956.graphics.f("#000000").s().p("AAAA2IgGghQgBgJgKAAQgTAAgOAXQgJAOgIAWIgSgKQAggxAshcIAQAJQAGAGgIABQgPAYgXAqQANgFAKAAQAKAAAEAFQAGAFABAQIAFAeQACAKAKAAQALAAAHgHQAPgPAIgrIARAIQgKAtgOAOQgQAPgTAAQgYAAgDgag");
	this.shape_956.setTransform(146.475,18.8);

	this.shape_957 = new cjs.Shape();
	this.shape_957.graphics.f("#000000").s().p("Ag3A/QgPgPAAgZQAAgiAagrIgjAJIgEgTQAlgDAVgJIAKAPQgGABgDAFQgdArgBAeQAAAWANALQAIAJATAAQAQAAAKgJQAOgPAAgrQAAglgFgYIATgDQABAUAHATQAJAZAbAdIgOANQgNgQgQgeIABAOQAAAqgSASQgOAPgaAAQgZgBgOgOg");
	this.shape_957.setTransform(127.35,19.6);

	this.shape_958 = new cjs.Shape();
	this.shape_958.graphics.f("#000000").s().p("AgiAUQgMgKAAgIQAAgIAJgIQAxgvAPgYIAOALQAHAHgKgBQgMARgxAvQgDADAAABQAAAFADACQAqAjAcAeIgPAOQgbgggngig");
	this.shape_958.setTransform(111.95,18.825);

	this.shape_959 = new cjs.Shape();
	this.shape_959.graphics.f("#000000").s().p("AAJBWQgoAAgQgQQgMgMAAgPQAAgOAJgJQAOgOAeAAQAdAAAEADQgSgXgIgQQgeACggAAIgFgPQAmAAAYgCQgIgWgDgSIAQAAQAIABgGAFQADAPAGARQAbgBAUgGIAEASIgsAFQAPAdAgAVIgLAOQgdgNgbAAQgbAAgJAKQgFAFAAAIQAAAIAHAHQALALAoAAIAbAAIgEARg");
	this.shape_959.setTransform(98.4,18.9);

	this.shape_960 = new cjs.Shape();
	this.shape_960.graphics.f("#FFFFFF").s().p("Ag+ApQgFgLAAgkQAAgbADgbIANADQAIACgHAFQgDAZABAUQAAAaADALQADALAHAAQAHAAAGgKQADgHADgJIANAJQgFAPgHAIQgKAMgJAAQgRAAgHgUgAASgrIANgIQAfAgAGArIgSAFQgIgugYgag");
	this.shape_960.setTransform(378.75,287.925);

	this.shape_961 = new cjs.Shape();
	this.shape_961.graphics.f("#FFFFFF").s().p("AAIBKQgigBgOgOQgJgKAAgMQAAgNAHgHQAMgMAZAAQAYAAAEACQgQgSgGgOQgaACgaAAIgEgOQAgAAAUgBQgHgSgCgRIANAAQAGACgEAEQACAMAGAPQAXgCAQgDIAEAOIgmAFQANAYAbASIgKAMQgYgLgXAAQgWAAgJAIQgEAFAAAHQAAAHAGAFQAKAKAhgBIAYAAIgEAQg");
	this.shape_961.setTransform(364.125,287.65);

	this.shape_962 = new cjs.Shape();
	this.shape_962.graphics.f("#FFFFFF").s().p("AhBBDQASgpAIgtIgdABIgDgNQATAAAPgCIAEgjIAOACQAHACgGAEIgFAaQAPgCALgDIADANIgfAFQgKA7gPAigAAkBHQgZAAgWgMIAGgMQAQAJAZAAIAdAAIAAAPgAgCgBQAcgLAhAAIADANQgnABgWAKgAAbgwIAGgKIAaASIgGAJIgagRgAAog+IAGgJQALAGAPALIgGAKQgPgLgLgHg");
	this.shape_962.setTransform(349.925,287.375);

	this.shape_963 = new cjs.Shape();
	this.shape_963.graphics.f("#FFFFFF").s().p("AgdARQgKgJABgGQgBgHAIgGQAqgpAMgUIAMAJQAHAHgKgCQgKAPgqAoQgCACAAABQAAAEACACQAlAeAXAZIgNAMQgXgbghgdg");
	this.shape_963.setTransform(336.95,287.575);

	this.shape_964 = new cjs.Shape();
	this.shape_964.graphics.f("#FFFFFF").s().p("AgHAtQgQgPAAgWQAAgeAYgSIg/AJIgEgPQBBgEBBgMIADAPQgYAAgNAFQgOAFgNANQgMANAAATQAAAQAJAKQAOANAlABIgFAPQgngCgOgQg");
	this.shape_964.setTransform(324.175,288.175);

	this.shape_965 = new cjs.Shape();
	this.shape_965.graphics.f("#FFFFFF").s().p("AgrA3QgJgIAAgZIAAhYIAOAAQAGABgFAEIAABTQAAARAGAGQAIAHAOAAQAZAAAbgdIAKAMQgdAgggAAQgYAAgLgMg");
	this.shape_965.setTransform(310.575,287.925);

	this.shape_966 = new cjs.Shape();
	this.shape_966.graphics.f("#FFFFFF").s().p("Ag9BBQgGgGAAgKQAAgTAMgLQAJgKAOgHIAAgbQgRABgOAAIgCgOQAOABATgCIAAghIANAAQAFABgFAEIAAAaQAPgDALgFIADAPQgMADgRAEIAAAZQARgEALAAQAcgBAOANQALAMAAARQAAAPgIAHQgKALgPgBQgOABgIgIQgGgHgDgGIALgIQACAFAGAFQAEAGAIAAQAIAAAGgHQAFgEAAgKQAAgLgJgJQgJgJgTAAQgOAAgQAGIAAAjQAAAMgHAHQgHAIgMAAQgIAAgIgIgAguAbQgJAJAAAMQAAAGADADQADADAFAAQAMABAAgUIAAgZIgOALgAAZgsIAKgMQAWAPALAOIgKAKQgQgQgRgLg");
	this.shape_966.setTransform(295.675,287.75);

	this.shape_967 = new cjs.Shape();
	this.shape_967.graphics.f("#FFFFFF").s().p("AgIBMQgWAAgIgJQgHgHAAgKQAAgLAJgIQANgOAZgKQgBgHgBgCQgDgDgJAAQgNAAgbAWIgLgKQAfgTALgXIglACIgDgNIAtgBQAEgJAEgSIAMADQAHADgHADIgFARIAtgGIACAOIgzAEQgHAOgGAHQAIgCAHAAQAIAAAFAFQAEAEABAJIAtgNIAEAOQgaAFgWAIIAAAdIgNAAIAAgYQgTAKgGAFQgIAIAAAHQAAAEAEAEQAFAFANAAIA3AAIAAANg");
	this.shape_967.setTransform(280.075,287.7);

	this.shape_968 = new cjs.Shape();
	this.shape_968.graphics.f("#FFFFFF").s().p("AgYA8IAAgNIAkAAIAAhpIANAAIAAB2g");
	this.shape_968.setTransform(268.225,289.5);

	this.shape_969 = new cjs.Shape();
	this.shape_969.graphics.f("#FFFFFF").s().p("AgPBNQgbAAgKgLQgIgIAAgMQAAgKAHgHQALgMAjAAQALAAAMACIgQgTQgeAEgmAAIgCgNQAiABAegEQgFgIgCgIQgZACgaAAIgCgNQAcAAAWgCQgEgMgCgPIAPAAQAGABgGAEIAEAUQAQgCASgEIAFANIgkAGQACAIAGAIQAVgDAVgGIAGAOQgSAEgXADQAKANAQAMIgLALQgYgFgNAAQgbAAgIAIQgEAEAAAFQAAAHAEAEQAFAFAYAAIAoAAIgDAPgAAbg1IAHgIIAcASIgHAJQgPgLgNgIgAAlhDIAHgJQAOAJANAKIgHAJQgOgMgNgHg");
	this.shape_969.setTransform(256.975,287.275);

	this.shape_970 = new cjs.Shape();
	this.shape_970.graphics.f("#FFFFFF").s().p("AgVAlQAxgBAQgQQAKgKAAgNQAAgQgLgKQgIgIgUAAQgQAAgWAIQgSAGgUAJIgHgRIAlgLQAfgJARAAQAaAAANAMQANANAAAVQAAAWgMAMQgXAWgzABg");
	this.shape_970.setTransform(240.7,288.175);

	this.shape_971 = new cjs.Shape();
	this.shape_971.graphics.f("#FFFFFF").s().p("AgYA8IAAh2IAxAAIAAANIgkAAIAABpg");
	this.shape_971.setTransform(228.975,285.9);

	this.shape_972 = new cjs.Shape();
	this.shape_972.graphics.f("#FFFFFF").s().p("AgVA9QgGgHAAgKQAAgJAFgGQAIgIAPAAQAJAAAIACQABgWgBgXIgwAEIAAgOIAvgDQAAgSgDgPIAOAAQAIABgHAEIACAbIAjgCIAAAOIgiACQABAYgBAZQAUAIATANIgIAMQgOgKgRgIQAAAMgHAHQgIAIgQAAQgNAAgJgIgAgMAlQgDAEAAADQABAFACADQAFAEAIAAQAKAAADgEQAFgGgBgJQgLgEgGAAQgIAAgFAEgAhGAXQABg1AHghIAPADQAEACgFADQgHAXAAA3QAAAZADAPIgPADQgCgTgBgYg");
	this.shape_972.setTransform(205.05,287.675);

	this.shape_973 = new cjs.Shape();
	this.shape_973.graphics.f("#FFFFFF").s().p("AgOBFQgWAAgIgJQgJgIAAgLQAAgPALgLQAIgIASgJQgEgKAAgMIgDgsIAOAAQAHABgGAEIACAgQAAAOAEAJQASgIAfgJIAHARQg+ALgWAVQgHAHAAAIQAAAGAFAFQAEAEAPAAIA/AAIAAAPg");
	this.shape_973.setTransform(189.825,287.475);

	this.shape_974 = new cjs.Shape();
	this.shape_974.graphics.f("#FFFFFF").s().p("AguA2QgNgNgBgWQAAgcAXglIgeAIIgDgQQAfgDASgIIAIANQgFACgDADQgYAlAAAZQAAASAKAKQAHAIAQAAQANAAAJgIQAMgNAAgkQAAgggEgUIAQgCQABAQAGAQQAIAWAXAYIgNAMQgLgOgNgaIABAMQAAAlgPAOQgMANgXAAQgVAAgLgMg");
	this.shape_974.setTransform(174.9,288.25);

	this.shape_975 = new cjs.Shape();
	this.shape_975.graphics.f("#FFFFFF").s().p("AgVA8QAagGAPgPQANgNAAgRQAAgLgHgGQgGgGgJAAQgRACgjALIgHgRQAYgEAWgGQALgCAGAAQAPAAAJAJQALALAAASQgBAagRASQgQAQgaAIgAgeg6IADgRQAlAJAaACIgDAQQgbgCgkgIg");
	this.shape_975.setTransform(160.45,287.825);

	this.shape_976 = new cjs.Shape();
	this.shape_976.graphics.f("#FFFFFF").s().p("Ag/ApQgEgLAAgkQAAgbADgbIANADQAJACgIAFQgCAZgBAUQABAaADALQADALAHAAQAHAAAFgKQAEgHADgJIANAJQgFAPgHAIQgJAMgKAAQgQAAgJgUgAARgrIAPgIQAeAgAGArIgSAFQgIgugZgag");
	this.shape_976.setTransform(146.85,287.925);

	this.shape_977 = new cjs.Shape();
	this.shape_977.graphics.f("#FFFFFF").s().p("AgOBFQgWAAgIgJQgJgIAAgLQAAgPALgLQAIgIASgJQgEgKAAgMIgDgsIAOAAQAHABgGAEIACAgQAAAOAEAJQASgIAfgJIAHARQg+ALgWAVQgHAHAAAIQAAAGAFAFQAEAEAPAAIA/AAIAAAPg");
	this.shape_977.setTransform(132.425,287.475);

	this.shape_978 = new cjs.Shape();
	this.shape_978.graphics.f("#FFFFFF").s().p("Ag/ApQgEgLAAgkQAAgbACgbIAPADQAHACgHAFQgDAZAAAUQAAAaAEALQADALAHAAQAHAAAFgKQAEgHADgJIAOAJQgHAPgGAIQgKAMgJAAQgRAAgIgUgAARgrIAPgIQAeAgAGArIgSAFQgIgugZgag");
	this.shape_978.setTransform(117.8,287.925);

	this.shape_979 = new cjs.Shape();
	this.shape_979.graphics.f("#FFFFFF").s().p("Ag+ApQgFgLAAgkQAAgbADgbIANADQAIACgHAFQgCAZgBAUQABAaADALQADALAHAAQAHAAAFgKQAEgHADgJIANAJQgFAPgHAIQgJAMgKAAQgQAAgIgUgAASgrIAOgIQAeAgAGArIgSAFQgIgugYgag");
	this.shape_979.setTransform(101.75,287.925);

	this.shape_980 = new cjs.Shape();
	this.shape_980.graphics.f("#FFFFFF").s().p("AgQA/QgLgKACgTIABgUIgiAAIAAgNIAkAAIADgYIgfAAIAAgNIAhAAIADgmIAOACQAHACgGADIgEAfIAZAAIAAANIgbAAIgCAYIAeAAIAAANIggAAIgCARQgCAOAIAIQAGAHANAAQASAAAGgGQAGgGAAgOQAAgKgFgOIAPgCQAEATAAAGQAAAVgKAKQgKALgYAAQgTAAgLgMg");
	this.shape_980.setTransform(86.7,287.525);

	this.shape_981 = new cjs.Shape();
	this.shape_981.graphics.f("#FFFFFF").s().p("AgKAtQgPgPAAgWQAAgeAYgSIhAAJIgDgPQBAgEBBgMIADAPQgYAAgMAFQgPAFgNANQgMANAAATQAAAQAKAKQANANAmABIgGAPQgngCgOgQgAAYgLIAHgIIAZAQIgGAHIgagPgAAmgbIAGgIIAZAQIgHAIIgYgQg");
	this.shape_981.setTransform(72.45,288.175);

	this.shape_982 = new cjs.Shape();
	this.shape_982.graphics.f("#FFFFFF").s().p("AgmBJIAAg2IgdAkIgLgKIAbgfQAIgKAFgJIAAgQIgdAKIgDgOIAggIIAAgnIANAAQAGABgFAEIAAAeIAHAEQAGACgHAEIgGAMIAAAFQAegdAQAAQAUAAgCAaIgDAzQgBAKAJAAQAIAAAEgFQAGgHAEgKIALAKQgHAMgGAGQgIAJgLAAQgYAAAAgZIAEgyQAAgNgHAAQgLAAggAgIAABCg");
	this.shape_982.setTransform(56,287.575);

	this.shape_983 = new cjs.Shape();
	this.shape_983.graphics.f("#FFFFFF").s().p("AgLA5QgKgKAAgOQAAgQAKgKQAFgGAHgEIhAAJIgEgOIAbgEQASgMAfgfQgVAEgYACIgDgOQAtgCAMgEIAHgDIALANQAEADgGABIg1AqQAogFAvgEIAAAOIgaACQgZACgQAOQgHAIAAAMQAAAJAGAGQAJAKAgABIgGARQgigDgMgNg");
	this.shape_983.setTransform(39.625,288.075);

	this.shape_984 = new cjs.Shape();
	this.shape_984.graphics.f("#FFFFFF").s().p("AgTBCQAQgSAGgPQAHgQAAgRQAAgVgHgPQgGgOgQgQIAHgGQAQAQAHAPQAJASAAAXQAAAUgJASQgIARgPASg");
	this.shape_984.setTransform(281.325,249.95);

	this.shape_985 = new cjs.Shape();
	this.shape_985.graphics.f("#FFFFFF").s().p("AAAAuIgFgcQgBgIgIAAQgQAAgMAUQgIAMgHATIgPgJQAbgqAmhNIANAIQAFAEgHABQgNAUgTAjQAMgDAIAAQAIAAAEADQAEAFACAOIAEAZQABAIAJAAQAJAAAGgFQANgNAHgkIAOAGQgIAmgMAMQgNAOgRAAQgVAAgCgXg");
	this.shape_985.setTransform(269.725,249.55);

	this.shape_986 = new cjs.Shape();
	this.shape_986.graphics.f("#FFFFFF").s().p("AgNBBQgZAAAAgZIAAgwIghADIgCgOIAjgCIAAgiIAMAAQAGACgFAEIAAAbIAxgDIAAgnIAMAAQAGABgFAEIAAAhIAkgCIABAOIglABIAAAYQAAASgSAAIgVAAIgCgOIAVAAQAHAAAAgHIAAgUIgxADIAAAwQAAALANAAIBAAAIgDAPg");
	this.shape_986.setTransform(252.975,249.875);

	this.shape_987 = new cjs.Shape();
	this.shape_987.graphics.f("#FFFFFF").s().p("AguBAQgFgGgBgKQAAgKAHgGQAJgJASAAIAQABIAAgVIgyABIAAgMIAygBIAAgXIg+ACIAAgOIA+gCIAAgaIALAAQAIACgHAEIAAATIA3gCIAAANIg3ACIAAAYIAsgBIAAAMIgsABIAAAYQAcAGAaANIgHAPQgZgQgWgFQABARgJAJQgHAIgSAAQgOAAgJgJgAgkAoQgDAEAAAFQAAAEADADQAFAFAKAAQAIAAAFgFQAHgGgBgOIgPgBQgNAAgGAFg");
	this.shape_987.setTransform(236.95,249.625);

	this.shape_988 = new cjs.Shape();
	this.shape_988.graphics.f("#FFFFFF").s().p("Ag+ApQgFgLAAgkQAAgbACgbIAOADQAJACgIAFQgDAZABAUQgBAaAEALQADALAHAAQAHAAAGgKQADgHADgJIAOAJQgHAPgGAIQgJAMgKAAQgRAAgHgUgAASgrIANgIQAeAgAHArIgSAFQgIgugYgag");
	this.shape_988.setTransform(221.6,249.925);

	this.shape_989 = new cjs.Shape();
	this.shape_989.graphics.f("#FFFFFF").s().p("AgXBDQgGgHAAgKQAAgJAGgGQAKgJAPAAQALAAAHACIAAgoIAMAAQAHACgGAEIAAAlQAQAGATAJIgIAMQgPgIgMgEQgCAOgGAGQgJAJgOgBQgRAAgIgHgAgLAqQgEADAAAFQAAAEADADQADAEAJAAQAKAAAEgEQAGgGAAgLQgIgCgKAAQgKAAgDAEgAhEAmQAUgmAKgbQgLABgQAAIgCgOIAhgCIAIgfIAMAEQAHACgHADIgFAVQALgBAKgEIAEAOQgRAEgNABQgKAhgVAogAATgiIAGgOIAsAQIgGAPQgcgMgQgFg");
	this.shape_989.setTransform(205.7,249.6);

	this.shape_990 = new cjs.Shape();
	this.shape_990.graphics.f("#FFFFFF").s().p("AhJBAQATgeAPgvIgdADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgHAdIAQgBQAIAAAFAFQAIAIAAAbQAAAmgLALQgGAHgJAAQgMAAgNgPIAIgLQALAKAGAAQADAAADgDQAGgHAAghQAAgSgDgEQgCgCgGAAIgRACQgNAwgUAjgAAZghIALgIQAcAbAKAnIgOAGQgMgrgXgVg");
	this.shape_990.setTransform(189.6,249.475);

	this.shape_991 = new cjs.Shape();
	this.shape_991.graphics.f("#FFFFFF").s().p("AhCAGQAAgdAIgpIANADQAHACgGAFQgHAmAAAWQAAAaADAgIgQABQgCgjAAgYgAAeA1QgegBgUgTIAIgMQARASAZgBIAlAAIAAAPgAgPgqQAvgFAaABIAAAOQgcgBgtAFg");
	this.shape_991.setTransform(173.375,249.8);

	this.shape_992 = new cjs.Shape();
	this.shape_992.graphics.f("#FFFFFF").s().p("AAEAyQAYgIANgNQANgMAAgSQgBgVgOgOQgNgNgeABIAMAGQAHADgHAEQgKBCgQAPQgJAJgJAAQgLAAgGgGQgQgQAAgYQAAgcAUgVQAXgWAfgBQAeAAARARQASATAAAZQAAAbgRARQgLALgXAKgAgkgfQgSARAAAZQAAAPAKAJQACACAEABQAEAAAFgFQAPgQAHhAQgRADgMANg");
	this.shape_992.setTransform(156.45,250.1);

	this.shape_993 = new cjs.Shape();
	this.shape_993.graphics.f("#FFFFFF").s().p("AgPA/QgLgKABgTIACgUIgiAAIAAgNIAkAAIACgYIgfAAIAAgNIAhAAIAEgmIANACQAHACgGADIgEAfIAZAAIAAANIgbAAIgDAYIAfAAIAAANIghAAIgBARQgCAOAIAIQAGAHANAAQASAAAGgGQAGgGgBgOQAAgKgDgOIANgCQAGATAAAGQAAAVgKAKQgLALgYAAQgTAAgKgMg");
	this.shape_993.setTransform(141.2,249.525);

	this.shape_994 = new cjs.Shape();
	this.shape_994.graphics.f("#FFFFFF").s().p("AAAAuIgFgcQgBgIgIAAQgQAAgMAUQgIAMgHATIgPgJQAbgqAmhNIANAIQAFAEgHABQgNAUgTAjQAMgDAIAAQAIAAAEADQAEAFACAOIAEAZQABAIAJAAQAJAAAGgFQANgNAHgkIAOAGQgIAmgMAMQgNAOgRAAQgVAAgCgXg");
	this.shape_994.setTransform(126.125,249.55);

	this.shape_995 = new cjs.Shape();
	this.shape_995.graphics.f("#FFFFFF").s().p("AgVA8QgHgHAAgKQAAgJAHgHQAIgHANAAQALAAAHABQABgOgCgNIguACIAAgPIAugCIgCgYIgqACIAAgOIBWgEIAAAOIgfABIADAYIAjgBIAAANIgiADQAAAPAAARQAVAKARALIgIAMIgegSQgBAMgGAGQgIAKgQgBQgPAAgHgHgAgLAjQgFAEAAAEQAAAFADACQAEAFAJAAQAJAAAFgFQAEgFgBgKQgHgDgKgBQgIABgDADgAhFASQAAgrAGgqIAPAEQAIACgHADQgJAeABAtQAAAZADATIgOADQgDgSAAgcg");
	this.shape_995.setTransform(109.95,249.85);

	this.shape_996 = new cjs.Shape();
	this.shape_996.graphics.f("#FFFFFF").s().p("AgUA9QgHgHAAgKQAAgJAFgGQAIgIAPAAQAJAAAIACQACgWgCgXIgwAEIAAgOIAvgDQAAgSgCgPIANAAQAHABgFAEIABAbIAkgCIAAAOIgjACQABAYgBAZQAUAIASANIgIAMQgNgKgRgIQAAAMgHAHQgIAIgQAAQgOAAgHgIgAgLAlQgDAEAAADQAAAFACADQAFAEAIAAQAKAAAEgEQAEgGgBgJQgLgEgGAAQgJAAgDAEgAhGAXQAAg1AIghIAPADQAFACgGADQgHAXAAA3QAAAZADAPIgPADQgDgTAAgYg");
	this.shape_996.setTransform(81.7,249.675);

	this.shape_997 = new cjs.Shape();
	this.shape_997.graphics.f("#FFFFFF").s().p("AgYA8IAAgNIAkAAIAAhqIANAAIAAB3g");
	this.shape_997.setTransform(68.025,251.5);

	this.shape_998 = new cjs.Shape();
	this.shape_998.graphics.f("#FFFFFF").s().p("AAeBFQgYAAAAgVIAAgRQAAgIgJAAQgIAAgJAIQgRAQgQATIgMgIQAgglAqgmIg6AIIgFgPQA6gEARgDIAFgCIALALQgZASgQARQAMgCAEACQAHACAAAJIAAAXQAAAIAIgBIAnAAIgDAPgAgkg1IACgPQAZAFAkAAIgCAOQgdAAgggEg");
	this.shape_998.setTransform(56.475,249.725);

	this.shape_999 = new cjs.Shape();
	this.shape_999.graphics.f("#FFFFFF").s().p("AgYA8IAAh3IAxAAIAAAOIgkAAIAABpg");
	this.shape_999.setTransform(44.975,247.9);

	this.shape_1000 = new cjs.Shape();
	this.shape_1000.graphics.f("#FFFFFF").s().p("AgLAmQgIgSAAgUQAAgXAIgSQAIgPAQgQIAHAGQgQAQgGAOQgHAPAAAVQAAARAHAQQAGAPAQASIgHAHQgQgSgIgRg");
	this.shape_1000.setTransform(36.925,249.95);

	this.shape_1001 = new cjs.Shape();
	this.shape_1001.graphics.f("#FFFFFF").s().p("AgeBDQAfgUAAgVQgGAFgJAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIAMAAQAHAAAHACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAHABgGAEIAAAaIA4gEIAAANIg4ADIAAAZQADALAAAPQgBAigkAXgAgWgDQgEADAAAHQAAAGAEADQADAEAHAAQAHAAAFgFQADgEAAgGQAAgFgDgEQgEgDgGAAQgHAAgFAEg");
	this.shape_1001.setTransform(428.55,211.775);

	this.shape_1002 = new cjs.Shape();
	this.shape_1002.graphics.f("#FFFFFF").s().p("AgKAtQgQgPAAgWQABgeAYgSIg/AJIgFgPQBBgEBCgMIACAPQgYAAgNAFQgOAFgNANQgLANAAATQAAAQAKAKQAMANAlABIgEAPQgogCgOgQgAAYgLIAGgIIAaAQIgGAHIgagPgAAlgbIAHgIIAaAQIgIAIIgZgQg");
	this.shape_1002.setTransform(413.15,212.175);

	this.shape_1003 = new cjs.Shape();
	this.shape_1003.graphics.f("#FFFFFF").s().p("AgUBHIgEgPIAQAAQAfAAAJgIQAHgIAAgJQAAgIgGgHQgGgGgOAAQgdAAgYAdIgMgBIAHhGIANACQAIADgIADIgEAqQAYgTAcAAQASAAALAJQAIAJABAOQAAAPgMAMQgNANgkAAgAgng6IAHgMQASAFAfALIgHAOQgWgKgbgIg");
	this.shape_1003.setTransform(398.45,211.625);

	this.shape_1004 = new cjs.Shape();
	this.shape_1004.graphics.f("#FFFFFF").s().p("AhJBAQATgeAOgvIgcADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgIAdIARgBQAIAAAFAFQAIAIAAAbQAAAmgMALQgFAHgJAAQgNAAgMgPIAJgLQAKAKAFAAQAEAAACgDQAHgHAAghQAAgSgDgEQgCgCgGAAIgQACQgOAwgUAjgAAYghIANgIQAbAbAKAnIgPAGQgMgrgXgVg");
	this.shape_1004.setTransform(383.05,211.475);

	this.shape_1005 = new cjs.Shape();
	this.shape_1005.graphics.f("#FFFFFF").s().p("AgWA+QgJgJAAgMQAAgIAHgGQAGgGAJAAQAKAAAJAIQAJAJADAUQALgBAHgIQAIgIAAgNQAAgPgJgIQgIgIgTAAQgVAAgMAIQgLAIgSAUIgLgKQAwguAXggIgqAEIgGgPQAhAAAZgDIAGgDIAHAHQAHAHgLACIgmAtQANgEAJAAQAZAAAMAMQAMALAAATQAAATgLALQgQAQgYAAQgXAAgKgLgAgPAjQgDADAAAEQAAAGAEAFQAIAHAJAAIAGAAQgCgRgGgGQgEgFgEAAQgGAAgCADg");
	this.shape_1005.setTransform(366.95,211.725);

	this.shape_1006 = new cjs.Shape();
	this.shape_1006.graphics.f("#FFFFFF").s().p("AgfBDQAggUABgVQgIAFgIAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIALAAQAJAAAGACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAHABgGAEIAAAaIA5gEIAAANIg5ADIAAAZQADALAAAPQAAAiglAXgAgWgDQgEADAAAHQAAAGAEADQADAEAHAAQAIAAAEgFQADgEAAgGQAAgFgDgEQgEgDgGAAQgHAAgFAEg");
	this.shape_1006.setTransform(351.45,211.775);

	this.shape_1007 = new cjs.Shape();
	this.shape_1007.graphics.f("#FFFFFF").s().p("AgVA8QAagGAPgPQANgNAAgRQAAgLgHgGQgGgGgJAAQgSACgiALIgHgRQAYgEAXgGQAKgCAGAAQAOAAAKAJQALALAAASQAAAagSASQgRAQgZAIgAgeg6IADgRQAlAJAaACIgDAQQgbgCgkgIg");
	this.shape_1007.setTransform(337.2,211.825);

	this.shape_1008 = new cjs.Shape();
	this.shape_1008.graphics.f("#FFFFFF").s().p("AgZBIQgXgBgIgIQgJgJABgLQAAgPAKgKQAIgJATgJQgFgKAAgMIgCgsIAOAAQAGACgFAEIABAfQAAAOAEAJQASgIAggJIAGARQg+ALgWAVQgGAIgBAHQAAAHAFAEQAFAEAOAAIA/AAIAAAQgAASgxIAHgIIAaAQIgHAJIgagRgAAhg+IAGgIIAaAQIgHAJIgZgRg");
	this.shape_1008.setTransform(324.4,211.25);

	this.shape_1009 = new cjs.Shape();
	this.shape_1009.graphics.f("#FFFFFF").s().p("AAAAuIgFgcQgBgIgIAAQgQAAgMAUQgIAMgHATIgPgIQAbgrAmhOIANAIQAFAFgHABQgNAVgTAiQAMgEAIABQAIgBAEAEQAEAFACAOIAEAZQABAIAJAAQAJABAGgHQANgMAHgkIAOAGQgIAmgMAMQgNAOgRAAQgVAAgCgXg");
	this.shape_1009.setTransform(308.225,211.55);

	this.shape_1010 = new cjs.Shape();
	this.shape_1010.graphics.f("#FFFFFF").s().p("AhJBAQATgeAPgvIgdADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgHAdIAQgBQAIAAAFAFQAIAIAAAbQAAAmgLALQgGAHgJAAQgNAAgMgPIAIgLQALAKAGAAQADAAADgDQAGgHAAghQAAgSgDgEQgCgCgGAAIgRACQgOAwgTAjgAAZghIALgIQAcAbAKAnIgOAGQgNgrgWgVg");
	this.shape_1010.setTransform(291.65,211.475);

	this.shape_1011 = new cjs.Shape();
	this.shape_1011.graphics.f("#FFFFFF").s().p("AhMBEQATgeAOgvIgcADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgIAdIARgBQAIAAAFAFQAIAIAAAbQAAAmgMALQgFAHgJAAQgNAAgMgPIAIgLQALAKAFAAQAEAAACgDQAHgHAAghQAAgSgDgEQgCgCgGAAIgRACQgOAwgTAjgAAVgdIAMgIQAcAbAKAnIgPAGQgMgrgXgVgAAdgxIAIgIQAMAHAPAMIgJAIQgPgMgLgHgAArhAIAIgIQAMAHAOAMIgIAIQgOgMgMgHg");
	this.shape_1011.setTransform(263.675,211.075);

	this.shape_1012 = new cjs.Shape();
	this.shape_1012.graphics.f("#FFFFFF").s().p("AgVA8QAagGAPgPQANgNAAgRQAAgLgHgGQgGgGgJAAQgRACgjALIgHgRQAZgEAWgGQAKgCAGAAQAOAAAKAJQALALAAASQAAAagSASQgRAQgZAIgAgeg6IADgRQAlAJAaACIgDAQQgbgCgkgIg");
	this.shape_1012.setTransform(248.55,211.825);

	this.shape_1013 = new cjs.Shape();
	this.shape_1013.graphics.f("#FFFFFF").s().p("AgWA8QgGgHAAgKQAAgJAHgHQAHgIAOABQALAAAHACQAAgPAAgNIgwACIAAgPIAvgCIgCgYIgpABIAAgNIBUgEIAAAOIgeABIACAZIAkgCIAAANIgjACQABAQAAARQAUAKASALIgIANIgfgTQAAAMgFAHQgJAJgQAAQgPgBgIgHgAgMAjQgEAEAAAEQABAFACACQAEAEAJAAQAJABAEgFQAFgEAAgLQgIgDgKAAQgIAAgEADgAhFASQAAgqAHgqIAOADQAIACgIADQgHAeAAAtQAAAZADATIgPADQgCgSAAgcg");
	this.shape_1013.setTransform(234.75,211.85);

	this.shape_1014 = new cjs.Shape();
	this.shape_1014.graphics.f("#FFFFFF").s().p("Ag+BCQASgqAIgtIgcACIgEgOQATAAAPgBIAFgkIANADQAHACgGADIgFAbQAPgCAMgEIACAOIgfAFQgKA6gPAjgAAnBFQgZAAgWgMIAHgMQAPAKAZAAIAeAAIAAAOgAAAgCQAegLAgAAIADANQgnABgVAJg");
	this.shape_1014.setTransform(217.85,211.525);

	this.shape_1015 = new cjs.Shape();
	this.shape_1015.graphics.f("#FFFFFF").s().p("AAFA7QAVgTAGgdQgXgIgXgDQgSAmgGAGQgIAIgKAAQgIAAgGgGQgGgGAAgLQAAgOAOgOQAOgNAZAAIAOgnIglAJIgGgNQAWgDAUgFIAIgDIAKAJQAHAEgHACQgIAPgKAYQAUADAYAIQACgQgBgXIANACQAHACgGAEIgBAjQAMAEARAJIgHANIgZgNQgHAegTAVgAg0AJQgLAKAAAKQAAAEADACQACACAEAAQAGAAAEgHQAEgGAMgYQgPAAgJAJg");
	this.shape_1015.setTransform(201.675,212.075);

	this.shape_1016 = new cjs.Shape();
	this.shape_1016.graphics.f("#FFFFFF").s().p("AgIBLQgWAAgIgIQgHgHAAgKQAAgLAJgIQANgNAZgLQgBgHgBgDQgDgCgJAAQgNAAgbAXIgLgMQAfgSALgXIglACIgDgMIAtgDQAEgHAEgUIAMAEQAHACgHADIgFARIAtgEIACANIgzAEQgHANgGAIQAIgCAHAAQAIAAAFAFQAEAEABAKIAtgPIAEAPQgaAEgWAJIAAAdIgNAAIAAgXQgTAIgGAHQgIAHAAAHQAAAEAEAEQAFAFANAAIA3AAIAAAMg");
	this.shape_1016.setTransform(185.775,211.7);

	this.shape_1017 = new cjs.Shape();
	this.shape_1017.graphics.f("#FFFFFF").s().p("AAFAyQAXgIANgNQAMgNAAgRQAAgVgNgOQgOgNgdABIAKAFQAJAEgJAEQgKBCgQAPQgIAJgKAAQgKAAgGgGQgQgQAAgYQAAgcAVgVQAWgXAgAAQAdAAAQARQATATAAAZQAAAbgRARQgMALgXAKgAglgfQgRARAAAYQAAAPAKAKQACACAEAAQAEABAFgFQAPgPAIhBQgSADgNANg");
	this.shape_1017.setTransform(170,212.1);

	this.shape_1018 = new cjs.Shape();
	this.shape_1018.graphics.f("#FFFFFF").s().p("AgQA/QgLgKACgTIABgUIgiAAIAAgNIAkAAIADgYIgfAAIAAgNIAhAAIADgmIAOACQAHACgGADIgEAfIAZAAIAAANIgbAAIgDAYIAfAAIAAANIggAAIgCARQgCAOAIAIQAGAHAOAAQARAAAGgGQAFgGABgOQAAgKgFgOIAPgCQAEATAAAGQAAAVgKAKQgKALgYAAQgSAAgMgMg");
	this.shape_1018.setTransform(154.75,211.525);

	this.shape_1019 = new cjs.Shape();
	this.shape_1019.graphics.f("#FFFFFF").s().p("AAAAuIgFgcQgBgIgIAAQgQAAgMAUQgIAMgHATIgPgIQAbgrAmhOIANAIQAFAFgHABQgNAVgTAiQAMgEAIABQAIgBAEAEQAEAFACAOIAEAZQABAIAJAAQAJABAGgHQANgMAHgkIAOAGQgIAmgMAMQgNAOgRAAQgVAAgCgXg");
	this.shape_1019.setTransform(139.675,211.55);

	this.shape_1020 = new cjs.Shape();
	this.shape_1020.graphics.f("#FFFFFF").s().p("AgWA8QgGgHAAgKQAAgJAHgHQAHgIAOABQALAAAHACQAAgPAAgNIgwACIAAgPIAvgCIgCgYIgpABIAAgNIBUgEIAAAOIgdABIABAZIAkgCIAAANIgjACQABAQAAARQAUAKASALIgIANIgfgTQAAAMgFAHQgJAJgQAAQgPgBgIgHgAgMAjQgDAEAAAEQgBAFADACQAEAEAJAAQAJABAEgFQAFgEAAgLQgIgDgKAAQgIAAgEADgAhFASQAAgqAHgqIAOADQAIACgIADQgHAegBAtQABAZAEATIgQADQgCgSAAgcg");
	this.shape_1020.setTransform(123.5,211.85);

	this.shape_1021 = new cjs.Shape();
	this.shape_1021.graphics.f("#FFFFFF").s().p("AgVA9QgGgHAAgKQAAgJAFgGQAIgIAPAAQAJAAAIACQABgWgBgXIgwAEIAAgOIAvgDQAAgSgDgPIAOAAQAIABgHAEIACAbIAjgCIAAAOIgiACQABAYgBAZQAUAIATANIgIAMQgOgKgRgIQAAAMgHAHQgIAIgPAAQgOAAgJgIgAgMAlQgDAEAAADQABAFACADQAFAEAIAAQAJAAAEgEQAFgGgBgJQgLgEgGAAQgIAAgFAEgAhGAXQABg1AHghIAPADQAEACgFADQgHAXAAA3QAAAZADAPIgPADQgCgTgBgYg");
	this.shape_1021.setTransform(95.25,211.675);

	this.shape_1022 = new cjs.Shape();
	this.shape_1022.graphics.f("#FFFFFF").s().p("AgrAzQgIgGABgJQgBgIAIgGQAHgJAOAAQAHABAHABQAAgjgDglIAMAAQAGACgFAEIABAbQAWgBATgDIAAALQgWADgTABIAAAeQAdAIATAKIgFAMQgZgMgSgFQAAAMgGAHQgIAJgPAAQgMAAgFgHgAgkAdQgDADAAAEQAAAKAPAAQAHAAAEgEQAFgFAAgKQgIgCgGAAQgKAAgEAEg");
	this.shape_1022.setTransform(80.3,213.3);

	this.shape_1023 = new cjs.Shape();
	this.shape_1023.graphics.f("#FFFFFF").s().p("AgrA3QgJgIAAgZIAAhYIAOAAQAGABgFAEIAABTQAAARAGAGQAIAHAOAAQAZAAAbgdIAKAMQgdAgggAAQgYAAgLgMg");
	this.shape_1023.setTransform(67.975,211.925);

	this.shape_1024 = new cjs.Shape();
	this.shape_1024.graphics.f("#FFFFFF").s().p("Ag+ApQgFgLAAgkQAAgbADgbIANADQAIACgHAFQgCAZAAAUQAAAaADALQADALAHAAQAHAAAGgKQADgHADgJIANAJQgFAPgHAIQgJAMgKAAQgRAAgHgUgAASgrIANgIQAfAgAGArIgSAFQgIgugYgag");
	this.shape_1024.setTransform(53.05,211.925);

	this.shape_1025 = new cjs.Shape();
	this.shape_1025.graphics.f("#FFFFFF").s().p("AAIBJQgiAAgOgNQgJgKAAgNQAAgNAHgHQAMgMAZAAQAYAAAEACQgQgSgGgPQgaACgaAAIgEgNQAgAAAUgBQgHgTgCgPIANAAQAGABgEAEQACANAGAPQAXgCAQgEIAEAPIgmADQANAaAbARIgKAMQgYgLgXAAQgWAAgJAIQgEAEAAAIQAAAGAGAHQAKAIAhABIAYAAIgEAOg");
	this.shape_1025.setTransform(38.425,211.65);

	this.shape_1026 = new cjs.Shape();
	this.shape_1026.graphics.f("#FFFF00").s().p("AgfBDQAggUABgVQgIAFgIAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIALAAQAJAAAGACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAHABgGAEIAAAaIA5gEIAAANIg5ADIAAAZQADALAAAPQAAAiglAXgAgWgDQgEADAAAHQAAAGAEADQADAEAHAAQAIAAAEgFQADgEAAgGQAAgFgDgEQgDgDgHAAQgHAAgFAEg");
	this.shape_1026.setTransform(494.1,173.775);

	this.shape_1027 = new cjs.Shape();
	this.shape_1027.graphics.f("#FFFF00").s().p("AguBAQgFgGAAgKQgBgKAHgGQAJgJASAAIAQABIAAgVIgyABIAAgMIAygBIAAgXIg+ACIAAgOIA+gCIAAgaIAMAAQAGACgFAEIAAATIA2gCIAAANIg2ACIAAAYIArgBIAAAMIgrABIAAAYQAbAGAaANIgHAPQgZgQgVgFQAAARgJAJQgHAIgSAAQgOAAgJgJgAgjAoQgEAEAAAFQAAAEAEADQAEAFAKAAQAIAAAGgFQAFgGgBgOIgOgBQgNAAgFAFg");
	this.shape_1027.setTransform(478.45,173.625);

	this.shape_1028 = new cjs.Shape();
	this.shape_1028.graphics.f("#FFFF00").s().p("AgrA3QgJgIAAgZIAAhYIAOAAQAGABgFAEIAABTQAAARAGAGQAIAHAOAAQAZAAAbgdIAKAMQgdAgggAAQgYAAgLgMg");
	this.shape_1028.setTransform(465.025,173.925);

	this.shape_1029 = new cjs.Shape();
	this.shape_1029.graphics.f("#FFFF00").s().p("AAPA6QAWgIAJgJQAKgKAAgQQAAgSgKgKQgMgNgVgBQgGAbgPAdIAMAOIgKAIIgJgKQgFAJgGAFQgJAJgIAAQgJAAgJgIQgIgJAAgPQAAgYAagaQgFgUgCgSIANAAQAGABgFAFQABAOADAKQASgKAQgDQADgKADgUIANAEQAGACgGACIgEAWQAYABAOAPQAPAPAAAXQAAAWgNAOQgMAMgVAHgAg4AhQAAAJAFAGQAEADAEAAQADAAAFgFQAEgDAHgMQgJgOgGgUQgRATAAARgAgcgMQAGAVAGAIQALgUAFgXQgPADgNALg");
	this.shape_1029.setTransform(449.5,173.5);

	this.shape_1030 = new cjs.Shape();
	this.shape_1030.graphics.f("#FFFF00").s().p("AgeBDQAfgUAAgVQgGAFgJAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIAMAAQAHAAAHACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAHABgFAEIAAAaIA3gEIAAANIg3ADIAAAZQACALAAAPQAAAiglAXgAgWgDQgEADAAAHQAAAGADADQAEAEAHAAQAIAAAEgFQADgEAAgGQAAgFgDgEQgDgDgHAAQgHAAgFAEg");
	this.shape_1030.setTransform(432.95,173.775);

	this.shape_1031 = new cjs.Shape();
	this.shape_1031.graphics.f("#FFFF00").s().p("AgeBDQAfgUABgVQgHAFgJAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIAMAAQAIAAAGACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAIABgHAEIAAAaIA4gEIAAANIg4ADIAAAZQADALAAAPQAAAiglAXgAgWgDQgEADAAAHQAAAGAEADQADAEAHAAQAHAAAFgFQADgEAAgGQAAgFgDgEQgDgDgHAAQgHAAgFAEg");
	this.shape_1031.setTransform(416.6,173.775);

	this.shape_1032 = new cjs.Shape();
	this.shape_1032.graphics.f("#FFFF00").s().p("Ag9BBQgGgGAAgKQAAgSAMgNQAJgJAOgHIAAgcQgRACgOAAIgCgNQAOAAATgCIAAghIANAAQAFABgFAEIAAAaQAPgDALgFIADAOQgMAEgRAEIAAAaQARgGALAAQAcABAOANQALALAAARQAAAPgIAHQgKALgPAAQgOgBgIgGQgGgIgDgHIALgIQACAHAGAFQAEAEAIAAQAIABAGgHQAFgEAAgKQAAgLgJgJQgJgJgTAAQgOAAgQAFIAAAjQAAAOgHAGQgHAIgMAAQgIAAgIgIgAguAbQgJAJAAALQAAAIADACQADADAFABQAMgBAAgSIAAgaIgOALgAAZgsIAKgLQAWAOALAOIgKAKQgQgQgRgLg");
	this.shape_1032.setTransform(400.775,173.75);

	this.shape_1033 = new cjs.Shape();
	this.shape_1033.graphics.f("#FFFF00").s().p("AgIBMQgWAAgIgJQgHgHAAgKQAAgKAJgJQANgNAZgLQgBgHgBgDQgDgCgJAAQgNAAgbAWIgLgLQAfgSALgXIglADIgDgOIAtgCQAEgHAEgUIAMAEQAHACgHADIgFASIAtgGIACAOIgzAEQgHANgGAJQAIgDAHAAQAIAAAFAFQAEAEABAKIAtgPIAEAQQgaADgWAJIAAAdIgNAAIAAgXQgTAIgGAGQgIAIAAAHQAAAEAEAEQAFAFANAAIA3AAIAAANg");
	this.shape_1033.setTransform(373.875,173.7);

	this.shape_1034 = new cjs.Shape();
	this.shape_1034.graphics.f("#FFFF00").s().p("AgOBFQgWAAgIgJQgJgIAAgLQAAgPALgLQAIgIASgJQgEgKAAgMIgDgsIAOAAQAHABgGAEIACAgQAAAOAEAJQASgIAfgJIAHARQg+ALgWAVQgHAHAAAIQAAAGAFAFQAEAEAPAAIA/AAIAAAPg");
	this.shape_1034.setTransform(360.475,173.475);

	this.shape_1035 = new cjs.Shape();
	this.shape_1035.graphics.f("#FFFF00").s().p("AgRA4QgVAAgIgIQgIgIAAgNQAAgHADgKIAPACQgDALAAAEQAAAGAEAEQAEAFAOgBIBIAAIAAAPgAgsgpIAAgOIBVAAIAAAOg");
	this.shape_1035.setTransform(347.025,173.9);

	this.shape_1036 = new cjs.Shape();
	this.shape_1036.graphics.f("#FFFF00").s().p("AgWA+QgJgJABgMQAAgIAFgGQAHgGAJAAQALAAAHAIQAKAJADAUQALgBAHgIQAIgIAAgNQAAgPgJgIQgIgIgTAAQgUAAgMAIQgMAIgSAUIgLgKQAvguAYggIgrAEIgEgPQAgAAAYgDIAHgDIAHAHQAHAHgLACIgmAtQAMgEAKAAQAZAAAMAMQAMALAAATQAAATgKALQgQAQgZAAQgWAAgLgLgAgQAjQgCADAAAEQAAAGAEAFQAIAHAJAAIAGAAQgCgRgGgGQgEgFgFAAQgFAAgDADg");
	this.shape_1036.setTransform(332.6,173.725);

	this.shape_1037 = new cjs.Shape();
	this.shape_1037.graphics.f("#FFFF00").s().p("AAFA7QAVgTAGgdQgXgIgXgDQgSAmgGAGQgIAIgKAAQgIAAgGgGQgGgGAAgLQAAgOAOgOQAOgNAZAAIAOgnIglAJIgGgNQAWgDAUgFIAIgDIAKAJQAHAEgHACQgIAPgKAYQAUADAYAIQACgQgBgXIANACQAHACgGAEIgBAjQAMAEARAJIgHANIgZgNQgHAegTAVgAg0AJQgLAKAAAKQAAAEADACQACACAEAAQAGAAAEgHQAEgGAMgYQgPAAgJAJg");
	this.shape_1037.setTransform(316.975,174.075);

	this.shape_1038 = new cjs.Shape();
	this.shape_1038.graphics.f("#FFFF00").s().p("AgHAtQgQgPAAgWQAAgeAYgSIg/AJIgEgPQBBgEBBgMIADAPQgYAAgNAFQgOAFgNANQgMANAAATQAAAQAJAKQAOANAlABIgFAPQgngCgOgQg");
	this.shape_1038.setTransform(300.775,174.175);

	this.shape_1039 = new cjs.Shape();
	this.shape_1039.graphics.f("#FFFF00").s().p("AgSAeQApgBAOgNQAHgHAAgNQAAgMgJgJQgGgFgNAAQgNAAgPAFQgQAFgVAJIgHgOIAmgMQATgGARAAQARAAALALQALALAAARQAAATgKAJQgSASgpACg");
	this.shape_1039.setTransform(285.975,175.675);

	this.shape_1040 = new cjs.Shape();
	this.shape_1040.graphics.f("#FFFF00").s().p("AghgIIggAMIgIgMIAkgOQgDgPgDgZIAOAAQAHABgFAEQAAALAEATIAggMIABgeIANAAQAHABgGAEIgCAXIAMgCQATAAAKAKQALALAAARQAAAPgIAIQgKAKgQAAQgVAAgNgMIAGgMQAPAKAMAAQAKAAAHgHQAEgEAAgIQAAgLgHgHQgHgHgMAAQgNAAgOAFIgbAMQALAqAQAjIgOAGQgPgkgLgqg");
	this.shape_1040.setTransform(271.025,173.775);

	this.shape_1041 = new cjs.Shape();
	this.shape_1041.graphics.f("#FFFF00").s().p("AhCAGQAAgdAIgpIANAEQAHABgGAEQgHAnAAAWQAAAaADAgIgQABQgCgiAAgZgAAeA0QgeABgUgVIAIgLQARARAZAAIAlAAIAAAOgAgPgqQAvgEAaAAIAAAOQgcgBgtAFg");
	this.shape_1041.setTransform(254.725,173.8);

	this.shape_1042 = new cjs.Shape();
	this.shape_1042.graphics.f("#FFFF00").s().p("Ag/ApQgEgLAAgkQAAgbADgbIANADQAIACgHAFQgCAZgBAUQABAaADALQADALAHAAQAHAAAGgKQADgHADgJIANAJQgFAPgHAIQgJAMgKAAQgQAAgJgUgAASgrIAOgIQAeAgAGArIgSAFQgIgugYgag");
	this.shape_1042.setTransform(238.55,173.925);

	this.shape_1043 = new cjs.Shape();
	this.shape_1043.graphics.f("#FFFF00").s().p("AAIBJQgiABgOgOQgJgLAAgMQAAgNAHgHQAMgMAZAAQAYAAAEADQgQgUgGgOQgaACgaAAIgEgMQAggBAUgBQgHgSgCgQIANAAQAGABgEAEQACAMAGAPQAXgBAQgEIAEAOIgmAFQANAZAbARIgKAMQgYgLgXAAQgWAAgJAJQgEADAAAIQAAAGAGAGQAKAJAhAAIAYAAIgEAPg");
	this.shape_1043.setTransform(223.925,173.65);

	this.shape_1044 = new cjs.Shape();
	this.shape_1044.graphics.f("#FFFF00").s().p("AgSAeQApgBAOgNQAHgHAAgNQAAgMgJgJQgGgFgNAAQgNAAgPAFQgQAFgVAJIgHgOIAmgMQATgGARAAQARAAALALQALALAAARQAAATgKAJQgSASgpACg");
	this.shape_1044.setTransform(210.225,175.675);

	this.shape_1045 = new cjs.Shape();
	this.shape_1045.graphics.f("#FFFF00").s().p("AgrA6QgJgJAAgYIAAhYIAOAAQAGABgFAEIAABTQAAAQAGAGQAIAIAOgBQAZAAAbgcIAKAMQgdAgggAAQgYAAgLgMgAgJgtIAHgJIAZARIgHAJIgZgRgAAEg8IAGgJIAaARIgGAJIgagRg");
	this.shape_1045.setTransform(197.725,173.65);

	this.shape_1046 = new cjs.Shape();
	this.shape_1046.graphics.f("#FFFF00").s().p("AgKAtQgQgPAAgWQABgeAYgSIg/AJIgFgPQBBgEBCgMIACAPQgYAAgNAFQgOAFgNANQgLANAAATQAAAQAKAKQAMANAlABIgEAPQgogCgOgQgAAYgLIAGgIIAaAQIgGAHIgagPgAAlgbIAHgIIAaAQIgIAIIgZgQg");
	this.shape_1046.setTransform(171.95,174.175);

	this.shape_1047 = new cjs.Shape();
	this.shape_1047.graphics.f("#FFFF00").s().p("Ag/ApQgEgLAAgkQAAgbACgbIAPADQAHACgHAFQgCAZAAAUQAAAaADALQADALAHAAQAHAAAFgKQAEgHADgJIAOAJQgHAPgGAIQgKAMgJAAQgRAAgIgUgAARgrIAPgIQAdAgAHArIgSAFQgIgugZgag");
	this.shape_1047.setTransform(156.15,173.925);

	this.shape_1048 = new cjs.Shape();
	this.shape_1048.graphics.f("#FFFF00").s().p("AgXBDQgGgGAAgLQAAgIAGgIQAJgIAQAAQALAAAHACIAAgoIALAAQAIACgGAEIAAAmQAQAEASAKIgIANQgOgJgMgEQgCAOgGAHQgJAHgOABQgRAAgIgIgAgMAqQgDADAAAFQAAAFACACQAFAEAJAAQAJAAAEgEQAGgGAAgKQgIgDgKAAQgKAAgEAEgAhEAmQAVgmAIgcQgKACgQAAIgCgOIAigBIAIghIALAFQAHACgHADIgFAWQAKgCALgEIAEAPQgRAEgNAAQgKAhgVAogAATgiIAGgOIAsARIgGANQgcgMgQgEg");
	this.shape_1048.setTransform(140.25,173.6);

	this.shape_1049 = new cjs.Shape();
	this.shape_1049.graphics.f("#FFFF00").s().p("AAFA7QAVgTAGgdQgXgIgXgDQgSAmgGAGQgIAIgKAAQgIAAgGgGQgGgGAAgLQAAgOAOgOQAOgNAZAAIAOgnIglAJIgGgNQAWgDAUgFIAIgDIAKAJQAHAEgHACQgIAPgKAYQAUADAYAIQACgQgBgXIANACQAHACgGAEIgBAjQAMAEARAJIgHANIgZgNQgHAegTAVgAg0AJQgLAKAAAKQAAAEADACQACACAEAAQAGAAAEgHQAEgGAMgYQgPAAgJAJg");
	this.shape_1049.setTransform(124.125,174.075);

	this.shape_1050 = new cjs.Shape();
	this.shape_1050.graphics.f("#FFFF00").s().p("AgIBMQgWAAgIgJQgHgHAAgKQAAgKAJgJQANgNAZgLQgBgHgBgDQgDgCgJAAQgNAAgbAWIgLgLQAfgSALgXIglADIgDgOIAtgCQAEgHAEgUIAMAEQAHACgHADIgFASIAtgGIACAOIgzAEQgHANgGAJQAIgDAHAAQAIAAAFAFQAEAEABAKIAtgPIAEAQQgaADgWAJIAAAdIgNAAIAAgXQgTAIgGAGQgIAIAAAHQAAAEAEAEQAFAFANAAIA3AAIAAANg");
	this.shape_1050.setTransform(96.925,173.7);

	this.shape_1051 = new cjs.Shape();
	this.shape_1051.graphics.f("#FFFF00").s().p("AgIBJQgaAAgLgKQgIgJAAgMQAAgKAHgHQAMgMAiAAQAMAAAMACIgRgSQgeADglAAIgCgNQAiAAAdgDQgEgJgDgIQgYACgbAAIgBgMQAbAAAWgCQgDgMgCgPIAOAAQAGABgGAEIADAUQASgCARgEIAFAMIgkAHQADAHAFAKQAVgEAVgGIAGAOIgoAHQAKAMAPANIgLALQgYgGgNABQgaAAgIAHQgFAFAAAGQAAAGAEAEQAFAGAZgBIAoAAIgDAPg");
	this.shape_1051.setTransform(82.575,173.55);

	this.shape_1052 = new cjs.Shape();
	this.shape_1052.graphics.f("#FFFF00").s().p("AAIBJQgiABgOgOQgJgLAAgMQAAgNAHgHQAMgMAZAAQAYAAAEADQgQgUgGgOQgaACgaAAIgEgMQAggBAUgBQgHgSgCgQIANAAQAGABgEAEQACAMAGAPQAXgBAQgEIAEAOIgmAFQANAZAbARIgKAMQgYgLgXAAQgWAAgJAJQgEADAAAIQAAAGAGAGQAKAJAhAAIAYAAIgEAPg");
	this.shape_1052.setTransform(68.975,173.65);

	this.shape_1053 = new cjs.Shape();
	this.shape_1053.graphics.f("#FFFF00").s().p("AAFAxQAWgHAOgNQAMgNAAgQQABgWgOgOQgOgOgdABIAKAGQAJAEgJAEQgKBBgQAQQgIAJgKAAQgKAAgGgGQgQgQAAgYQAAgcAVgVQAWgXAgABQAdAAARAQQASATAAAZQAAAagRASQgLALgYAKgAglgfQgRARAAAYQAAAPAKALQACABAEAAQAEAAAFgEQAPgQAHhAQgRADgNANg");
	this.shape_1053.setTransform(53.8,174.1);

	this.shape_1054 = new cjs.Shape();
	this.shape_1054.graphics.f("#FFFF00").s().p("AgRA4QgVAAgIgIQgIgIAAgNQAAgHADgKIAPACQgDALAAAEQAAAGAEAEQAEAFAOgBIBIAAIAAAPgAgsgpIAAgOIBVAAIAAAOg");
	this.shape_1054.setTransform(38.725,173.9);

	this.shape_1055 = new cjs.Shape();
	this.shape_1055.graphics.f("#FFFFFF").s().p("AgfBDQAhgUgBgVQgHAFgIAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIAMAAQAHAAAHACIAAgOIhIAEIgCgOIBKgDIAAgfIAMAAQAIABgGAEIAAAaIA3gEIAAANIg3ADIAAAZQACALAAAPQgBAigkAXgAgWgDQgEADAAAHQAAAGADADQAEAEAHAAQAIAAAEgFQADgEAAgGQAAgFgDgEQgDgDgHAAQgHAAgFAEg");
	this.shape_1055.setTransform(455.8,135.775);

	this.shape_1056 = new cjs.Shape();
	this.shape_1056.graphics.f("#FFFFFF").s().p("AgtBAQgHgGAAgKQABgKAGgGQAJgJASAAIARABIAAgVIgzABIAAgMIAzgBIAAgXIg/ACIAAgOIA/gCIAAgaIAKAAQAIACgHAEIAAATIA3gCIAAANIg3ACIAAAYIAsgBIAAAMIgsABIAAAYQAcAGAaANIgIAPQgYgQgWgFQAAARgIAJQgHAIgSAAQgOAAgIgJgAgjAoQgEAEAAAFQAAAEAEADQAEAFAKAAQAIAAAFgFQAHgGgBgOIgPgBQgNAAgFAFg");
	this.shape_1056.setTransform(440.15,135.625);

	this.shape_1057 = new cjs.Shape();
	this.shape_1057.graphics.f("#FFFFFF").s().p("AgPA9QArgVAAgqQAAgtgCgZIANAAQAHABgGAFQACAVAAAsQAAAwguAagAgmAUQgEgFAAgiQAAgbACgWIAPAAQAFACgFADQgDAQAAAcQAAAbACAAQACAAAEgCQAEgEALgNIAJAKQgKANgKAHQgGAFgHAAQgFAAgEgEg");
	this.shape_1057.setTransform(426.2635,135.975);

	this.shape_1058 = new cjs.Shape();
	this.shape_1058.graphics.f("#FFFFFF").s().p("AhJBAQATgeAOgvIgcADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgIAdIARgBQAIAAAFAFQAIAIAAAbQAAAmgMALQgFAHgJAAQgNAAgMgPIAJgLQAKAKAGAAQADAAACgDQAHgHAAghQAAgSgDgEQgCgCgGAAIgQACQgPAwgTAjgAAYghIANgIQAbAbAKAnIgPAGQgMgrgXgVg");
	this.shape_1058.setTransform(411.5,135.475);

	this.shape_1059 = new cjs.Shape();
	this.shape_1059.graphics.f("#FFFFFF").s().p("AguA2QgOgOAAgUQABgeAWgkIgeAIIgEgQQAggDASgIIAJANQgGACgCADQgZAlAAAZQAAASAKAKQAHAIAQAAQAOAAAHgJQAOgMAAgkQgBgggFgUIARgCQABAQAGAQQAIAWAWAYIgLAMQgMgOgNgaIAAAMQAAAlgOAOQgNANgVAAQgVAAgMgMg");
	this.shape_1059.setTransform(394.8,136.25);

	this.shape_1060 = new cjs.Shape();
	this.shape_1060.graphics.f("#FFFFFF").s().p("AgdARQgKgJAAgGQAAgHAIgGQAqgpAMgUIAMAJQAGAHgJgCQgKAPgqAoQgCACAAABQAAAEACACQAkAeAYAZIgMAMQgYgbghgdg");
	this.shape_1060.setTransform(370.35,135.575);

	this.shape_1061 = new cjs.Shape();
	this.shape_1061.graphics.f("#FFFFFF").s().p("AgrA3QgJgIAAgZIAAhYIAOAAQAGABgFAEIAABTQAAARAGAGQAIAHAOAAQAZAAAbgdIAKAMQgdAgggAAQgYAAgLgMg");
	this.shape_1061.setTransform(359.325,135.925);

	this.shape_1062 = new cjs.Shape();
	this.shape_1062.graphics.f("#FFFFFF").s().p("AgdARQgKgJABgGQgBgHAIgGQAqgpAMgUIAMAJQAHAHgKgCQgKAPgqAoQgCACAAABQAAAEACACQAlAeAXAZIgNAMQgXgbghgdg");
	this.shape_1062.setTransform(347.3,135.575);

	this.shape_1063 = new cjs.Shape();
	this.shape_1063.graphics.f("#FFFFFF").s().p("AgVAlQAxgBAQgQQAKgKAAgNQAAgQgLgKQgIgIgUAAQgQAAgWAIQgSAGgUAJIgHgRIAlgLQAfgJARAAQAaAAANAMQANANAAAVQAAAWgMAMQgXAWgzABg");
	this.shape_1063.setTransform(333.85,136.175);

	this.shape_1064 = new cjs.Shape();
	this.shape_1064.graphics.f("#FFFFFF").s().p("AgVA8QAagGAPgPQANgNAAgRQAAgLgHgGQgGgGgJAAQgRACgjALIgHgRQAYgEAWgGQALgCAGAAQAPAAAJAJQALALAAASQgBAagRASQgQAQgaAIgAgeg6IADgRQAlAJAaACIgDAQQgagCglgIg");
	this.shape_1064.setTransform(319.75,135.825);

	this.shape_1065 = new cjs.Shape();
	this.shape_1065.graphics.f("#FFFFFF").s().p("AgQA/QgKgKABgTIACgUIgiAAIAAgNIAkAAIACgYIgfAAIAAgNIAhAAIAEgmIANACQAHACgGADIgEAfIAZAAIAAANIgbAAIgDAYIAfAAIAAANIghAAIgBARQgBAOAHAIQAGAHAOAAQARAAAGgGQAFgGAAgOQAAgKgDgOIANgCQAGATAAAGQgBAVgJAKQgLALgYAAQgSAAgMgMg");
	this.shape_1065.setTransform(307.15,135.525);

	this.shape_1066 = new cjs.Shape();
	this.shape_1066.graphics.f("#FFFFFF").s().p("AgHAtQgQgPAAgWQAAgeAYgSIg/AJIgEgPQBBgEBBgMIADAPQgYAAgNAFQgOAFgNANQgMANAAATQAAAQAJAKQAOANAlABIgFAPQgngCgOgQg");
	this.shape_1066.setTransform(292.625,136.175);

	this.shape_1067 = new cjs.Shape();
	this.shape_1067.graphics.f("#FFFFFF").s().p("AgOBFQgWAAgIgJQgJgIAAgLQAAgPALgLQAIgIASgJQgEgKAAgMIgDgsIAOAAQAHABgGAEIACAgQAAAOAEAJQASgIAfgJIAHARQg+ALgWAVQgHAHAAAIQAAAGAFAFQAEAEAPAAIA/AAIAAAPg");
	this.shape_1067.setTransform(278.725,135.475);

	this.shape_1068 = new cjs.Shape();
	this.shape_1068.graphics.f("#FFFFFF").s().p("AgOBFQgWAAgIgJQgJgIAAgLQAAgPALgLQAIgIASgJQgEgKAAgMIgDgsIAOAAQAHABgGAEIACAgQAAAOAEAJQASgIAfgJIAHARQg+ALgWAVQgHAHAAAIQAAAGAFAFQAEAEAPAAIA/AAIAAAPg");
	this.shape_1068.setTransform(254.425,135.475);

	this.shape_1069 = new cjs.Shape();
	this.shape_1069.graphics.f("#FFFFFF").s().p("AgeBDQAfgUABgVQgHAFgJAAQgLAAgGgGQgIgIAAgKQAAgKAIgIQAIgIAMAAQAIAAAGACIAAgOIhIAEIgDgOIBLgDIAAgfIAMAAQAIABgHAEIAAAaIA4gEIAAANIg4ADIAAAZQADALAAAPQAAAiglAXgAgWgDQgEADAAAHQAAAGAEADQADAEAHAAQAHAAAFgFQADgEAAgGQAAgFgDgEQgDgDgHAAQgHAAgFAEg");
	this.shape_1069.setTransform(239.3,135.775);

	this.shape_1070 = new cjs.Shape();
	this.shape_1070.graphics.f("#FFFFFF").s().p("AgDA/QAWgbAAgiIAAgSQgYACgXAAIAAgOQAXABAYgCIAAgpIANAAQAFABgEAEIAAAjQARgCAOgDIACAPIghADIAAAWQgBAmgWAcgAhBACQAAglAHgcIAMADQAJACgJAEQgFAdgBAbQAAAYAGAbIgPACQgEgXAAgeg");
	this.shape_1070.setTransform(223.8,135.95);

	this.shape_1071 = new cjs.Shape();
	this.shape_1071.graphics.f("#FFFFFF").s().p("AgIBMQgWAAgIgJQgHgHAAgKQAAgKAJgJQANgOAZgKQgBgHgBgCQgDgDgJAAQgNAAgbAWIgLgLQAfgSALgXIglADIgDgOIAtgBQAEgJAEgSIAMADQAHADgHADIgFARIAtgGIACAOIgzAEQgHAOgGAIQAIgDAHAAQAIAAAFAFQAEAEABAJIAtgNIAEAPQgaAEgWAIIAAAdIgNAAIAAgXQgTAIgGAGQgIAIAAAHQAAAEAEAEQAFAFANAAIA3AAIAAANg");
	this.shape_1071.setTransform(207.875,135.7);

	this.shape_1072 = new cjs.Shape();
	this.shape_1072.graphics.f("#FFFFFF").s().p("AgPA9QArgVAAgqQAAgtgCgZIANAAQAHABgGAFQACAVAAAsQAAAwguAagAgmAUQgEgFAAgiQAAgbACgWIAPAAQAFACgFADQgDAQAAAcQAAAbACAAQACAAAEgCQAEgEALgNIAJAKQgKANgKAHQgGAFgHAAQgFAAgEgEg");
	this.shape_1072.setTransform(194.3135,135.975);

	this.shape_1073 = new cjs.Shape();
	this.shape_1073.graphics.f("#FFFFFF").s().p("AhJBAQATgeAOgvIgcADIgBgOIAhgCQAGgVAEgVIAOAFQAIADgJADIgIAdIARgBQAIAAAFAFQAIAIAAAbQAAAmgMALQgFAHgJAAQgNAAgMgPIAJgLQAKAKAFAAQAEAAACgDQAHgHAAghQAAgSgDgEQgCgCgGAAIgQACQgOAwgUAjgAAYghIANgIQAbAbAKAnIgPAGQgMgrgXgVg");
	this.shape_1073.setTransform(179.55,135.475);

	this.shape_1074 = new cjs.Shape();
	this.shape_1074.graphics.f("#FFFFFF").s().p("AAHA+QAbgDAJgKQAIgGAAgOQAAgPgIgHQgIgIgPAAQgLAhgMAOIADAJIgMAJIgDgIQgRAPgNAAQgHAAgHgHQgHgHAAgMQAAgXAPgPQAKgIAKgGIABgaIgcACIgDgOIAggBIABgeIANAAQAGACgFAEIgCAXQAfgCAWgEIAEAOQgdAEgdACIgBAUQAKgDAPAAIACgLIANACQAGACgFAEIAAAEQAUACALAMQANALAAAUQAAATgMAKQgMAMgbAFgAgqAPQgLAMgBATQAAAFAFAFQABABADAAQALAAANgMQgIgVAAgSQgGADgHAGgAgRAAQABARAGAPQAKgOAFgVQgLAAgLADg");
	this.shape_1074.setTransform(163.05,135.75);

	this.shape_1075 = new cjs.Shape();
	this.shape_1075.graphics.f("#FFFFFF").s().p("AAFAxQAWgHAOgNQAMgMAAgRQABgWgOgOQgOgOgdABIAKAHQAJADgJAEQgKBBgQAQQgIAJgKAAQgKAAgGgGQgQgQAAgYQAAgcAVgVQAWgWAgAAQAdAAARAQQASATAAAZQAAAbgRAQQgLAMgYALgAglgfQgRARAAAZQAAAOAKALQACACAEAAQAEgBAFgEQAPgPAHhCQgRAEgNANg");
	this.shape_1075.setTransform(146.4,136.1);

	this.shape_1076 = new cjs.Shape();
	this.shape_1076.graphics.f("#FFFFFF").s().p("AghgIIggAMIgIgMIAkgOQgDgPgDgZIAOAAQAHABgFAEQAAALAEATIAggMIABgeIANAAQAHABgGAEIgCAXIAMgCQATAAAKAKQALALAAARQAAAPgIAIQgKAKgQAAQgVAAgNgMIAGgMQAPAKAMAAQAKAAAHgHQAEgEAAgIQAAgLgHgHQgHgHgMAAQgNAAgOAFIgbAMQALAqAQAjIgOAGQgPgkgLgqg");
	this.shape_1076.setTransform(129.625,135.775);

	this.shape_1077 = new cjs.Shape();
	this.shape_1077.graphics.f("#FFFFFF").s().p("AgGgQQgEgDgEAAQgEAAgCADIgqAjIgOgNQASgKAegbQAGgGAHAAQAIAAAHAGQAyApAbANIgPAPQgmgbgegbg");
	this.shape_1077.setTransform(112.525,136.025);

	this.shape_1078 = new cjs.Shape();
	this.shape_1078.graphics.f("#FFFFFF").s().p("AguBAQgFgGAAgKQgBgKAHgGQAJgJASAAIAQABIAAgVIgyABIAAgMIAygBIAAgXIg+ACIAAgOIA+gCIAAgaIAMAAQAGACgFAEIAAATIA2gCIAAANIg2ACIAAAYIArgBIAAAMIgrABIAAAYQAbAGAaANIgHAPQgZgQgVgFQAAARgJAJQgHAIgSAAQgOAAgJgJgAgkAoQgDAEAAAFQAAAEADADQAFAFAKAAQAIAAAGgFQAFgGgBgOIgOgBQgNAAgGAFg");
	this.shape_1078.setTransform(85.05,135.625);

	this.shape_1079 = new cjs.Shape();
	this.shape_1079.graphics.f("#FFFFFF").s().p("AguBAQgFgGgBgKQAAgKAHgGQAJgJASAAIARABIAAgVIgzABIAAgMIAzgBIAAgXIg/ACIAAgOIA/gCIAAgaIAKAAQAIACgHAEIAAATIA3gCIAAANIg3ACIAAAYIAsgBIAAAMIgsABIAAAYQAcAGAaANIgIAPQgYgQgWgFQABARgJAJQgHAIgSAAQgOAAgJgJgAgkAoQgDAEAAAFQAAAEADADQAFAFAKAAQAIAAAFgFQAHgGgBgOIgPgBQgNAAgGAFg");
	this.shape_1079.setTransform(69.9,135.625);

	this.shape_1080 = new cjs.Shape();
	this.shape_1080.graphics.f("#FFFFFF").s().p("AAFAxQAWgHAOgNQAMgMAAgRQABgWgOgOQgOgOgdABIAKAHQAJADgJAEQgKBBgQAQQgIAJgKAAQgKAAgGgGQgQgQAAgYQAAgcAVgVQAWgWAgAAQAdAAARAQQASATAAAZQAAAbgRAQQgLAMgYALgAglgfQgRARAAAZQAAAOAKALQACACAEAAQAEgBAFgEQAPgPAHhCQgRAEgNANg");
	this.shape_1080.setTransform(53.8,136.1);

	this.shape_1081 = new cjs.Shape();
	this.shape_1081.graphics.f("#FFFFFF").s().p("AgRA4QgVAAgIgIQgIgIAAgNQAAgIADgJIAPACQgDALAAAEQAAAGAEAEQAEAEAOAAIBIAAIAAAPgAgsgoIAAgPIBVAAIAAAPg");
	this.shape_1081.setTransform(38.725,135.9);

	this.shape_1082 = new cjs.Shape();
	this.shape_1082.graphics.f("#FF0000").s().p("AgPBeIAAggIAfAAIAAAggAgLAaIgGh2IAjAAIgGB2g");
	this.shape_1082.setTransform(139.9,92.6);

	this.shape_1083 = new cjs.Shape();
	this.shape_1083.graphics.f("#FF0000").s().p("AhnBFQgIgTAAg9QAAgrAFgtIAWAGQANADgMAIQgEAoAAAgQAAAsAFATQAGATALAAQAMAAAIgSQAGgKAGgQIAVAPQgJAZgLANQgPATgQAAQgbAAgNgfgAAdhHIAXgMQAxAzALBIIgdAIQgNhMgpgrg");
	this.shape_1083.setTransform(112.95,92.5);

	this.shape_1084 = new cjs.Shape();
	this.shape_1084.graphics.f("#FF0000").s().p("AgkBkQAtgKAYgZQAWgWAAgcQAAgSgMgLQgJgKgQABQgdADg5ATIgNgdQAqgHAkgJQASgEAJAAQAZAAAPAPQARARABAgQAAArgeAdQgaAbgsALgAgzhgIAGgbQA9AOArAEIgEAaQgtgEg9gNg");
	this.shape_1084.setTransform(89.1,92.35);

	this.shape_1085 = new cjs.Shape();
	this.shape_1085.graphics.f("#FF0000").s().p("AgWBcQAPgRAHgVQgXgLgOgbIARgOQAMAaANAHQADgQAAgMIAAgZIgCgeQgVAHgRASQgjAiAAAnQAAAJADAKIgVAGQgQhIAShOIAWAFQAJAEgLACQgJAmAAAXQAOgXANgNQAWgWAbgHIgCgjIATAAQAKADgIAGIADAZQAfgCAUATQAQARAAAfQAAAdgQAQQgSARgmAAQgKAcgOARgAAcgyIACAdIAAAfIgEAdQAYABALgLQALgLAAgWQAAgYgLgLQgLgLgTAAIgDAAg");
	this.shape_1085.setTransform(67.2111,94.7);

	this.shape_1086 = new cjs.Shape();
	this.shape_1086.graphics.f("#FF0000").s().p("AgQB2IgIgYQBKACATgSQAKgKAAgPQAAgOgLgLQgKgJgWAAQgcAAgVALQgNAGgfAZIgUgPQAHgHAGgHQAMgmAHgmQgdADgYAAIgEgVQAZAAAlgEQAFgYACgbIAVAFQAMAEgKAFIgHAjQAqgEAZgGIAFAXIhNAJIgPBAQAmgTAgAAQAlAAASAQQAPAQAAAZQAAAYgPAPQgXAXhLAAIgGAAg");
	this.shape_1086.setTransform(42.775,92.127);

	this.shape_1087 = new cjs.Shape();
	this.shape_1087.graphics.f("#FF0000").s().p("AjtFmQhQhQgPiQICBAAQAFBkAyAxQA8A8BxAAQBjAAAygyQAtgtAAg7QAAhQgtgsQgtgtitAKIAAhsQCjgFAtgtQAogoAAgyQAAgsgogoQgogohjAAQhiAAg8A8QgjAjgKBKIiGAAQAPhoBPhQQBVhUCeAAQCaAABGBFQBABBAABZQAABQg8A8QgdAdgyAUQA8APAiAiQBBBBAABjQAABohLBLQhPBPiaAAQiyAAhUhUg");
	this.shape_1087.setTransform(277.925,219.525);

	this.shape_1088 = new cjs.Shape();
	this.shape_1088.graphics.f("#000000").s().p("AjtFmQhQhQgPiQICBAAQAFBkAyAxQA8A8BxAAQBjAAAygyQAtgtAAg7QAAhQgtgsQgtgtitAKIAAhsQCjgFAtgtQAogoAAgyQAAgsgogoQgogohjAAQhiAAg8A8QgjAjgKBKIiGAAQAPhoBPhQQBVhUCeAAQCaAABGBFQBABBAABZQAABQg8A8QgdAdgyAUQA8APAiAiQBBBBAABjQAABohLBLQhPBPiaAAQiyAAhUhUg");
	this.shape_1088.setTransform(284.425,219.525);

	this.shape_1089 = new cjs.Shape();
	this.shape_1089.graphics.f("#FF0000").s().p("AlNGvIAAhoQAehBBLhLQBahaDkieQBehBAAhGQAAgygigjQgognhaAAQhjAAgtAsQg2A3gGBuIiGAAQAKiWBQhPQBahaCZAAQCVAABQBQQBBBBAABUQAACCiBBUQiRBehYBGQhBAyhMBfIIQAAIAABtg");
	this.shape_1089.setTransform(287.95,216.075);

	this.shape_1090 = new cjs.Shape();
	this.shape_1090.graphics.f("#000000").s().p("AlNGvIAAhoQAehBBLhLQBahaDkieQBehBAAhGQAAgygigjQgognhaAAQhjAAgtAsQg2A3gGBuIiGAAQAKiWBQhPQBahaCZAAQCVAABQBQQBBBBAABUQAACCiBBUQiRBehYBGQhBAyhMBfIIQAAIAABtg");
	this.shape_1090.setTransform(292.9,216.075);

	this.shape_1091 = new cjs.Shape();
	this.shape_1091.graphics.f("#FF0000").s().p("ABGG+IAAqtIkBAAIAAhSQDiAFBCiAIBTAAIAAN6g");
	this.shape_1091.setTransform(271.15,211.55);

	this.shape_1092 = new cjs.Shape();
	this.shape_1092.graphics.f("#000000").s().p("AASG+IAAqsIiZAAIAAg+IAuAAQBIgBAogpQAuguAGg4IA9AAIAAN6g");
	this.shape_1092.setTransform(280.65,211.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_268},{t:this.shape_267},{t:this.shape_266},{t:this.shape_265},{t:this.shape_264},{t:this.shape_263},{t:this.shape_262},{t:this.shape_261},{t:this.shape_260},{t:this.shape_259},{t:this.shape_258},{t:this.shape_257},{t:this.shape_256},{t:this.shape_255},{t:this.shape_254},{t:this.shape_253},{t:this.shape_252},{t:this.shape_251},{t:this.shape_250},{t:this.shape_249},{t:this.shape_248},{t:this.shape_247},{t:this.shape_246},{t:this.shape_245},{t:this.shape_244},{t:this.shape_243},{t:this.shape_242},{t:this.shape_241},{t:this.shape_240},{t:this.shape_239},{t:this.shape_238},{t:this.shape_237},{t:this.shape_236},{t:this.shape_235},{t:this.shape_234},{t:this.shape_233},{t:this.shape_232},{t:this.shape_231},{t:this.shape_230},{t:this.shape_229},{t:this.shape_228},{t:this.shape_227},{t:this.shape_226},{t:this.shape_225},{t:this.shape_224},{t:this.shape_223},{t:this.shape_222},{t:this.shape_221},{t:this.shape_220},{t:this.shape_219},{t:this.shape_218},{t:this.shape_217},{t:this.shape_216},{t:this.shape_215},{t:this.shape_214},{t:this.shape_213},{t:this.shape_212},{t:this.shape_211},{t:this.shape_210},{t:this.shape_209},{t:this.shape_208},{t:this.shape_207},{t:this.shape_206},{t:this.shape_205},{t:this.shape_204},{t:this.shape_203},{t:this.shape_202},{t:this.shape_201},{t:this.shape_200},{t:this.shape_199},{t:this.shape_198},{t:this.shape_197},{t:this.shape_196},{t:this.shape_195},{t:this.shape_194},{t:this.shape_193},{t:this.shape_192},{t:this.shape_191},{t:this.shape_190},{t:this.shape_189},{t:this.shape_188},{t:this.shape_187},{t:this.shape_186},{t:this.shape_185},{t:this.shape_184},{t:this.shape_183},{t:this.shape_182},{t:this.shape_181},{t:this.shape_180},{t:this.shape_179},{t:this.shape_178},{t:this.shape_177},{t:this.shape_176},{t:this.shape_175},{t:this.shape_174},{t:this.shape_173},{t:this.shape_172},{t:this.shape_171},{t:this.shape_170},{t:this.shape_169},{t:this.shape_168},{t:this.shape_167},{t:this.shape_166},{t:this.shape_165},{t:this.shape_164},{t:this.shape_163},{t:this.shape_162},{t:this.shape_161},{t:this.shape_160},{t:this.shape_159},{t:this.shape_158},{t:this.shape_157},{t:this.shape_156},{t:this.shape_155},{t:this.shape_154},{t:this.shape_153},{t:this.shape_152},{t:this.shape_151},{t:this.shape_150},{t:this.shape_149},{t:this.shape_148},{t:this.shape_147},{t:this.shape_146},{t:this.shape_145},{t:this.shape_144},{t:this.shape_143},{t:this.shape_142},{t:this.shape_141},{t:this.shape_140},{t:this.shape_139},{t:this.shape_138},{t:this.shape_137},{t:this.shape_136},{t:this.shape_135},{t:this.shape_134},{t:this.shape_133},{t:this.shape_132},{t:this.shape_131},{t:this.shape_130},{t:this.shape_129},{t:this.shape_128},{t:this.shape_127},{t:this.shape_126},{t:this.shape_125},{t:this.shape_124},{t:this.shape_123},{t:this.shape_122},{t:this.shape_121},{t:this.shape_120},{t:this.shape_119},{t:this.shape_118},{t:this.shape_117},{t:this.shape_116},{t:this.shape_115},{t:this.shape_114},{t:this.shape_113},{t:this.shape_112},{t:this.shape_111},{t:this.shape_110},{t:this.shape_109},{t:this.shape_108},{t:this.shape_107},{t:this.shape_106},{t:this.shape_105},{t:this.shape_104},{t:this.shape_103},{t:this.shape_102},{t:this.shape_101},{t:this.shape_100},{t:this.shape_99},{t:this.shape_98},{t:this.shape_97},{t:this.shape_96},{t:this.shape_95},{t:this.shape_94},{t:this.shape_93},{t:this.shape_92},{t:this.shape_91},{t:this.shape_90},{t:this.shape_89},{t:this.shape_88},{t:this.shape_87},{t:this.shape_86},{t:this.shape_85},{t:this.shape_84},{t:this.shape_83},{t:this.shape_82},{t:this.shape_81},{t:this.shape_80},{t:this.shape_79},{t:this.shape_78},{t:this.shape_77},{t:this.shape_76},{t:this.shape_75},{t:this.shape_74},{t:this.shape_73},{t:this.shape_72},{t:this.shape_71},{t:this.shape_70},{t:this.shape_69},{t:this.shape_68},{t:this.shape_67},{t:this.shape_66},{t:this.shape_65},{t:this.shape_64},{t:this.shape_63},{t:this.shape_62},{t:this.shape_61},{t:this.shape_60},{t:this.shape_59},{t:this.shape_58},{t:this.shape_57},{t:this.shape_56},{t:this.shape_55},{t:this.shape_54},{t:this.shape_53},{t:this.shape_52},{t:this.shape_51},{t:this.shape_50},{t:this.shape_49},{t:this.shape_48},{t:this.shape_47},{t:this.shape_46},{t:this.shape_45},{t:this.shape_44},{t:this.shape_43},{t:this.shape_42},{t:this.shape_41},{t:this.shape_40},{t:this.shape_39},{t:this.shape_38},{t:this.shape_37},{t:this.shape_36},{t:this.shape_35},{t:this.shape_34},{t:this.shape_33},{t:this.shape_32},{t:this.shape_31},{t:this.shape_30},{t:this.shape_29},{t:this.shape_28},{t:this.shape_27},{t:this.shape_26},{t:this.shape_25},{t:this.shape_24},{t:this.shape_23},{t:this.shape_22},{t:this.shape_21},{t:this.shape_20},{t:this.shape_19},{t:this.shape_18},{t:this.shape_17},{t:this.shape_16},{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_416},{t:this.shape_415},{t:this.shape_414},{t:this.shape_413},{t:this.text_1},{t:this.shape_412},{t:this.shape_411},{t:this.shape_410},{t:this.shape_409},{t:this.shape_408},{t:this.shape_407},{t:this.shape_406},{t:this.shape_405},{t:this.shape_404},{t:this.shape_403},{t:this.shape_402},{t:this.shape_401},{t:this.shape_400},{t:this.shape_399},{t:this.shape_398},{t:this.shape_397},{t:this.shape_396},{t:this.shape_395},{t:this.shape_394},{t:this.shape_393},{t:this.shape_392},{t:this.shape_391},{t:this.shape_390},{t:this.shape_389},{t:this.shape_388},{t:this.shape_387},{t:this.shape_386},{t:this.shape_385},{t:this.shape_384},{t:this.shape_383},{t:this.shape_382},{t:this.shape_381},{t:this.shape_380},{t:this.shape_379},{t:this.shape_378},{t:this.shape_377},{t:this.shape_376},{t:this.shape_375},{t:this.shape_374},{t:this.shape_373},{t:this.shape_372},{t:this.shape_371},{t:this.shape_370},{t:this.shape_369},{t:this.shape_368},{t:this.shape_367},{t:this.shape_366},{t:this.shape_365},{t:this.shape_364},{t:this.shape_363},{t:this.shape_362},{t:this.shape_361},{t:this.shape_360},{t:this.shape_359},{t:this.shape_358},{t:this.shape_357},{t:this.shape_356},{t:this.shape_355},{t:this.shape_354},{t:this.shape_353},{t:this.shape_352},{t:this.shape_351},{t:this.shape_350},{t:this.shape_349},{t:this.shape_348},{t:this.shape_347},{t:this.shape_346},{t:this.shape_345},{t:this.shape_344},{t:this.shape_343},{t:this.shape_342},{t:this.shape_341},{t:this.shape_340},{t:this.shape_339},{t:this.shape_338},{t:this.shape_337},{t:this.shape_336},{t:this.shape_335},{t:this.shape_334},{t:this.shape_333},{t:this.shape_332},{t:this.shape_331},{t:this.shape_330},{t:this.shape_329},{t:this.shape_328},{t:this.shape_327},{t:this.shape_326},{t:this.shape_325},{t:this.shape_324},{t:this.shape_323},{t:this.shape_322},{t:this.shape_321},{t:this.shape_320},{t:this.shape_319},{t:this.shape_318},{t:this.shape_317},{t:this.shape_316},{t:this.shape_315},{t:this.shape_314},{t:this.shape_313},{t:this.shape_312},{t:this.shape_311},{t:this.shape_310},{t:this.shape_309},{t:this.shape_308},{t:this.shape_307},{t:this.shape_306},{t:this.shape_305},{t:this.shape_304},{t:this.shape_303},{t:this.shape_302},{t:this.shape_301},{t:this.shape_300},{t:this.shape_299},{t:this.shape_298},{t:this.shape_297},{t:this.shape_296},{t:this.shape_295},{t:this.shape_294},{t:this.shape_293},{t:this.shape_292},{t:this.shape_291},{t:this.shape_290},{t:this.shape_289},{t:this.shape_288},{t:this.shape_287},{t:this.shape_286},{t:this.shape_285},{t:this.shape_284},{t:this.shape_283},{t:this.shape_282},{t:this.shape_281},{t:this.shape_280},{t:this.shape_279},{t:this.shape_278},{t:this.shape_277},{t:this.shape_276},{t:this.shape_275},{t:this.shape_274},{t:this.shape_273},{t:this.shape_272},{t:this.shape_271},{t:this.shape_270},{t:this.shape_269},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.text},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.shape_429},{t:this.shape_428},{t:this.shape_427},{t:this.shape_426},{t:this.shape_425},{t:this.shape_424,p:{x:253.575,y:32.1}},{t:this.shape_423},{t:this.shape_422},{t:this.shape_421,p:{x:318.675,y:32.875}},{t:this.shape_420,p:{x:339.275,y:31.975}},{t:this.shape_419,p:{x:356.5025,y:32.575}},{t:this.shape_418,p:{x:377.725,y:32.075}},{t:this.shape_417,p:{x:401.625,y:32.275}}]},2).to({state:[{t:this.shape_437,p:{x:163.825,y:32.45}},{t:this.shape_420,p:{x:180.675,y:31.975}},{t:this.shape_436},{t:this.shape_435,p:{x:228.025}},{t:this.shape_434,p:{x:253.325}},{t:this.shape_433,p:{x:278.675}},{t:this.shape_432,p:{x:303.025}},{t:this.shape_431,p:{x:327.625}},{t:this.shape_430,p:{x:352.325}},{t:this.shape_417,p:{x:375.875,y:32.275}}]},8).to({state:[]},1).to({state:[{t:this.shape_443},{t:this.shape_442},{t:this.shape_441},{t:this.shape_440,p:{x:245.525,y:31.975}},{t:this.shape_421,p:{x:282.325,y:32.875}},{t:this.shape_420,p:{x:302.925,y:31.975}},{t:this.shape_419,p:{x:320.1525,y:32.575}},{t:this.shape_418,p:{x:341.375,y:32.075}},{t:this.shape_437,p:{x:363.875,y:32.45}},{t:this.shape_439},{t:this.shape_438,p:{x:400.625,y:32.325}}]},9).to({state:[{t:this.shape_448,p:{x:152.825,y:32.075}},{t:this.shape_447},{t:this.shape_434,p:{x:220.325}},{t:this.shape_446,p:{x:245.125}},{t:this.shape_445},{t:this.shape_444},{t:this.shape_421,p:{x:309.825,y:32.875}},{t:this.shape_420,p:{x:330.425,y:31.975}},{t:this.shape_419,p:{x:347.6525,y:32.575}},{t:this.shape_418,p:{x:368.875,y:32.075}},{t:this.shape_417,p:{x:392.775,y:32.275}}]},1).to({state:[]},1).to({state:[{t:this.shape_437,p:{x:102.175,y:32.45}},{t:this.shape_456},{t:this.shape_455},{t:this.shape_434,p:{x:170.875}},{t:this.shape_454},{t:this.shape_453},{t:this.shape_432,p:{x:261.075}},{t:this.shape_452,p:{x:284.975}},{t:this.shape_451,p:{x:309.45}},{t:this.shape_450,p:{x:333.8,y:32.225}},{t:this.shape_449},{t:this.shape_418,p:{x:379.225,y:32.075}},{t:this.shape_417,p:{x:403.125,y:32.275}}]},5).to({state:[{t:this.shape_463},{t:this.shape_462},{t:this.shape_461},{t:this.shape_460},{t:this.shape_432,p:{x:177.175}},{t:this.shape_452,p:{x:201.075}},{t:this.shape_435,p:{x:226.575}},{t:this.shape_433,p:{x:251.225}},{t:this.shape_459},{t:this.shape_431,p:{x:302.225}},{t:this.shape_458},{t:this.shape_457},{t:this.shape_419,p:{x:390.8025,y:32.575}},{t:this.shape_418,p:{x:412.025,y:32.075}},{t:this.shape_417,p:{x:435.925,y:32.275}}]},1).to({state:[{t:this.shape_468,p:{x:71.625,y:32.475}},{t:this.shape_467,p:{x:94.65}},{t:this.shape_466},{t:this.shape_448,p:{x:142.425,y:32.075}},{t:this.shape_465},{t:this.shape_464,p:{x:203.35,y:35.15}},{t:this.shape_452,p:{x:225.925}},{t:this.shape_434,p:{x:267.975}},{t:this.shape_446,p:{x:292.775}},{t:this.shape_419,p:{x:313.5025,y:32.575}},{t:this.shape_451,p:{x:336}},{t:this.shape_437,p:{x:358.575,y:32.45}},{t:this.shape_418,p:{x:379.125,y:32.075}},{t:this.shape_417,p:{x:403.025,y:32.275}}]},22).to({state:[{t:this.shape_482,p:{x:61.25,y:32.1047}},{t:this.shape_481},{t:this.shape_480,p:{x:104.275,y:32.325}},{t:this.shape_479},{t:this.shape_478,p:{x:152.075,y:31.175}},{t:this.shape_477,p:{x:176.8,y:32.225}},{t:this.shape_476,p:{x:199.9,y:32.175}},{t:this.shape_475},{t:this.shape_474},{t:this.shape_473},{t:this.shape_472},{t:this.shape_471},{t:this.shape_448,p:{x:357.375,y:32.075}},{t:this.shape_430,p:{x:381.175}},{t:this.shape_470},{t:this.shape_418,p:{x:429.975,y:32.075}},{t:this.shape_437,p:{x:452.475,y:32.45}},{t:this.shape_469},{t:this.shape_438,p:{x:489.225,y:32.325}}]},1).to({state:[{t:this.shape_508},{t:this.shape_507},{t:this.shape_506},{t:this.shape_505},{t:this.shape_504},{t:this.shape_503},{t:this.shape_502},{t:this.shape_501,p:{x:208.725,y:32.275}},{t:this.shape_500},{t:this.shape_499},{t:this.shape_498,p:{x:299.025,y:32.45}},{t:this.shape_497},{t:this.shape_496},{t:this.shape_495},{t:this.shape_494},{t:this.shape_493},{t:this.shape_492},{t:this.shape_491,p:{x:443.525,y:31.975}},{t:this.shape_490},{t:this.shape_489},{t:this.shape_488},{t:this.shape_487},{t:this.shape_486,p:{x:96.4525,y:60.575}},{t:this.shape_485,p:{x:117.675,y:60.075}},{t:this.shape_484},{t:this.shape_483}]},1).to({state:[]},1).to({state:[{t:this.shape_468,p:{x:58.125,y:32.475}},{t:this.shape_467,p:{x:81.15}},{t:this.shape_512,p:{x:105.775}},{t:this.shape_438,p:{x:125.525,y:32.325}},{t:this.shape_451,p:{x:147.9}},{t:this.shape_434,p:{x:189.975}},{t:this.shape_511},{t:this.shape_510},{t:this.shape_452,p:{x:260.525}},{t:this.shape_509},{t:this.shape_419,p:{x:321.1025,y:32.575}},{t:this.shape_418,p:{x:342.325,y:32.075}},{t:this.shape_417,p:{x:366.225,y:32.275}}]},21).to({state:[]},1).to({state:[{t:this.shape_532},{t:this.shape_531},{t:this.shape_530},{t:this.shape_529},{t:this.shape_528},{t:this.shape_527},{t:this.shape_464,p:{x:161.95,y:24.9}},{t:this.shape_526,p:{x:184.525}},{t:this.shape_525,p:{x:206.7,y:21.625}},{t:this.shape_524,p:{x:247.475}},{t:this.shape_523,p:{x:272.075,y:21.775}},{t:this.shape_522},{t:this.shape_521},{t:this.shape_520},{t:this.shape_519},{t:this.shape_518},{t:this.shape_437,p:{x:95.925,y:50.2}},{t:this.shape_517},{t:this.shape_516},{t:this.shape_438,p:{x:162.225,y:50.075}},{t:this.shape_515},{t:this.shape_514,p:{x:224.05,y:49.625}},{t:this.shape_513},{t:this.shape_419,p:{x:267.1025,y:50.325}},{t:this.shape_418,p:{x:288.325,y:49.825}},{t:this.shape_417,p:{x:312.225,y:50.025}}]},7).to({state:[{t:this.shape_542},{t:this.shape_541},{t:this.shape_540},{t:this.shape_539},{t:this.shape_468,p:{x:113.975,y:22.225}},{t:this.shape_538},{t:this.shape_478,p:{x:159.675,y:20.925}},{t:this.shape_440,p:{x:197.125,y:21.725}},{t:this.shape_537},{t:this.shape_421,p:{x:237.575,y:22.625}},{t:this.shape_420,p:{x:258.175,y:21.725}},{t:this.shape_536},{t:this.shape_535,p:{x:313.275}},{t:this.shape_534},{t:this.shape_526,p:{x:360.525}},{t:this.shape_437,p:{x:383.075,y:22.2}},{t:this.shape_448,p:{x:403.625,y:21.825}},{t:this.shape_533},{t:this.shape_418,p:{x:451.375,y:21.825}},{t:this.shape_417,p:{x:475.275,y:22.025}},{t:this.instance_7,p:{regY:61.5,scaleX:1,scaleY:1,rotation:0,x:262.95,y:116.5}}]},16).to({state:[{t:this.shape_542},{t:this.shape_541},{t:this.shape_540},{t:this.shape_535,p:{x:93.925}},{t:this.shape_468,p:{x:113.975,y:22.225}},{t:this.shape_538},{t:this.shape_478,p:{x:159.675,y:20.925}},{t:this.shape_550},{t:this.shape_524,p:{x:224.875}},{t:this.shape_549,p:{x:250.025,y:22.025}},{t:this.shape_548},{t:this.shape_526,p:{x:297.975}},{t:this.shape_547},{t:this.shape_546},{t:this.shape_545,p:{x:383.075,y:22.025}},{t:this.shape_544},{t:this.shape_543},{t:this.shape_417,p:{x:456.575,y:22.025}},{t:this.instance_7,p:{regY:61.5,scaleX:1,scaleY:1,rotation:0,x:262.95,y:116.5}}]},17).to({state:[{t:this.shape_563},{t:this.shape_562},{t:this.shape_561},{t:this.shape_560},{t:this.shape_559},{t:this.shape_558},{t:this.shape_557},{t:this.shape_556,p:{x:218.075}},{t:this.shape_555},{t:this.shape_554},{t:this.shape_553},{t:this.shape_552},{t:this.shape_551},{t:this.shape_486,p:{x:368.6525,y:22.325}},{t:this.shape_485,p:{x:389.875,y:21.825}},{t:this.shape_501,p:{x:413.775,y:22.025}}]},22).to({state:[{t:this.shape_589},{t:this.shape_588},{t:this.shape_587},{t:this.shape_586},{t:this.shape_585},{t:this.shape_584},{t:this.shape_583},{t:this.shape_582},{t:this.shape_581},{t:this.shape_580},{t:this.shape_579},{t:this.shape_578},{t:this.shape_577},{t:this.shape_576},{t:this.shape_556,p:{x:407.125}},{t:this.shape_575},{t:this.shape_574},{t:this.shape_573},{t:this.shape_572},{t:this.shape_571},{t:this.shape_491,p:{x:100.875,y:49.725}},{t:this.shape_570},{t:this.shape_569},{t:this.shape_568},{t:this.shape_567},{t:this.shape_498,p:{x:234.025,y:50.2}},{t:this.shape_566},{t:this.shape_565},{t:this.shape_564},{t:this.shape_485,p:{x:324.575,y:49.825}},{t:this.shape_501,p:{x:348.475,y:50.025}}]},1).to({state:[{t:this.shape_482,p:{x:99.05,y:18.4547}},{t:this.shape_652},{t:this.shape_480,p:{x:142.075,y:18.675}},{t:this.shape_651},{t:this.shape_650},{t:this.shape_649},{t:this.shape_648},{t:this.shape_647,p:{x:270.925}},{t:this.shape_646},{t:this.shape_645,p:{x:316.625}},{t:this.shape_418,p:{x:337.175,y:18.425}},{t:this.shape_644,p:{x:359.675}},{t:this.shape_643},{t:this.shape_438,p:{x:396.425,y:18.675}},{t:this.shape_642},{t:this.shape_641},{t:this.shape_640},{t:this.shape_639},{t:this.shape_638},{t:this.shape_637},{t:this.shape_636},{t:this.shape_635},{t:this.shape_634},{t:this.shape_633},{t:this.shape_632},{t:this.shape_631},{t:this.shape_630},{t:this.shape_629},{t:this.shape_628},{t:this.shape_627},{t:this.shape_626},{t:this.shape_625},{t:this.shape_624},{t:this.shape_623},{t:this.shape_622},{t:this.shape_621},{t:this.shape_620},{t:this.shape_619},{t:this.shape_618},{t:this.shape_617},{t:this.shape_616},{t:this.shape_615},{t:this.shape_614},{t:this.shape_613},{t:this.shape_612},{t:this.shape_611},{t:this.shape_610},{t:this.shape_609},{t:this.shape_608},{t:this.shape_607},{t:this.shape_606},{t:this.shape_605},{t:this.shape_604},{t:this.shape_603},{t:this.shape_602},{t:this.shape_601},{t:this.shape_600},{t:this.shape_599},{t:this.shape_598},{t:this.shape_597},{t:this.shape_596},{t:this.shape_595},{t:this.shape_594},{t:this.shape_593},{t:this.shape_592},{t:this.shape_591},{t:this.shape_590},{t:this.instance_8},{t:this.instance_7,p:{regY:62,scaleX:0.43,scaleY:0.6941,rotation:-64.7154,x:197.2,y:321.25}}]},1).to({state:[{t:this.shape_421,p:{x:43.625,y:19.225}},{t:this.shape_666},{t:this.shape_665},{t:this.shape_664},{t:this.shape_419,p:{x:153.2525,y:18.925}},{t:this.shape_663},{t:this.shape_662,p:{x:200.775}},{t:this.shape_661},{t:this.shape_660},{t:this.shape_659},{t:this.shape_658,p:{x:315.3}},{t:this.shape_657},{t:this.shape_656},{t:this.shape_645,p:{x:382.375}},{t:this.shape_655},{t:this.shape_438,p:{x:419.125,y:18.675}},{t:this.shape_654,p:{x:441.825}},{t:this.shape_653},{t:this.shape_644,p:{x:490.175}},{t:this.shape_418,p:{x:510.725,y:18.425}},{t:this.shape_417,p:{x:534.625,y:18.625}}]},1).to({state:[{t:this.shape_654,p:{x:147.025}},{t:this.shape_672},{t:this.shape_671},{t:this.shape_670,p:{x:221.325}},{t:this.shape_523,p:{x:245.575,y:18.375}},{t:this.shape_669,p:{x:285.55}},{t:this.shape_419,p:{x:306.2025,y:18.925}},{t:this.shape_668},{t:this.shape_662,p:{x:353.725}},{t:this.shape_667,p:{x:378.025}},{t:this.shape_417,p:{x:401.575,y:18.625}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_689},{t:this.shape_647,p:{x:164.475}},{t:this.shape_688},{t:this.shape_687},{t:this.shape_686},{t:this.shape_545,p:{x:276.675,y:18.625}},{t:this.shape_654,p:{x:302.975}},{t:this.shape_685},{t:this.shape_684},{t:this.shape_683},{t:this.shape_418,p:{x:399.275,y:18.425}},{t:this.shape_417,p:{x:423.175,y:18.625}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_418,p:{x:145.425,y:18.425}},{t:this.shape_695},{t:this.shape_694},{t:this.shape_693},{t:this.shape_477,p:{x:243.85,y:18.575}},{t:this.shape_692},{t:this.shape_654,p:{x:308.825}},{t:this.shape_662,p:{x:333.525}},{t:this.shape_691},{t:this.shape_667,p:{x:380.275}},{t:this.shape_669,p:{x:402.55}},{t:this.shape_476,p:{x:424.45,y:18.525}},{t:this.shape_690,p:{x:446.375}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_702},{t:this.shape_701},{t:this.shape_700},{t:this.shape_699},{t:this.shape_644,p:{x:252.825}},{t:this.shape_654,p:{x:274.975}},{t:this.shape_420,p:{x:295.675,y:18.325}},{t:this.shape_698},{t:this.shape_421,p:{x:337.475,y:19.225}},{t:this.shape_697},{t:this.shape_696},{t:this.shape_690,p:{x:407.725}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_438,p:{x:142.725,y:18.675}},{t:this.shape_708},{t:this.shape_448,p:{x:189.325,y:18.425}},{t:this.shape_707},{t:this.shape_706,p:{x:235.7}},{t:this.shape_705},{t:this.shape_704,p:{x:296.55}},{t:this.shape_703},{t:this.shape_418,p:{x:345.025,y:18.425}},{t:this.shape_417,p:{x:368.925,y:18.625}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_712},{t:this.shape_424,p:{x:172.475,y:18.45}},{t:this.shape_711},{t:this.shape_706,p:{x:214.55}},{t:this.shape_710},{t:this.shape_704,p:{x:275.4}},{t:this.shape_709},{t:this.shape_418,p:{x:323.875,y:18.425}},{t:this.shape_417,p:{x:347.775,y:18.625}}]},1).to({state:[{t:this.shape_679},{t:this.shape_678},{t:this.shape_420,p:{x:219.275,y:14.775}},{t:this.shape_677},{t:this.shape_468,p:{x:257.275,y:15.275}},{t:this.shape_676},{t:this.shape_523,p:{x:304.125,y:14.825}},{t:this.shape_675},{t:this.shape_674},{t:this.shape_673}]},1).to({state:[{t:this.shape_468,p:{x:124.425,y:18.825}},{t:this.shape_670,p:{x:147.025}},{t:this.shape_523,p:{x:171.275,y:18.375}},{t:this.shape_525,p:{x:210.75,y:18.225}},{t:this.shape_682,p:{x:232.675}},{t:this.shape_438,p:{x:252.425,y:18.675}},{t:this.shape_681,p:{x:272.5}},{t:this.shape_667,p:{x:312.325}},{t:this.shape_680},{t:this.shape_418,p:{x:357.075,y:18.425}},{t:this.shape_417,p:{x:380.975,y:18.625}}]},1).to({state:[{t:this.shape_654,p:{x:80.225}},{t:this.shape_719},{t:this.shape_718},{t:this.shape_717},{t:this.shape_480,p:{x:174.975,y:18.675}},{t:this.shape_523,p:{x:196.275,y:18.375}},{t:this.shape_716},{t:this.shape_682,p:{x:257.675}},{t:this.shape_438,p:{x:277.425,y:18.675}},{t:this.shape_715},{t:this.shape_714},{t:this.shape_681,p:{x:360.25}},{t:this.shape_644,p:{x:381.525}},{t:this.shape_713},{t:this.shape_658,p:{x:425.1}},{t:this.shape_667,p:{x:449.275}},{t:this.shape_417,p:{x:472.825,y:18.625}}]},1).to({state:[{t:this.shape_418,p:{x:125.375,y:18.425}},{t:this.shape_670,p:{x:149.475}},{t:this.shape_523,p:{x:173.725,y:18.375}},{t:this.shape_654,p:{x:198.575}},{t:this.shape_732},{t:this.shape_450,p:{x:265.85,y:18.575}},{t:this.shape_731},{t:this.shape_730},{t:this.shape_729},{t:this.shape_728},{t:this.shape_727},{t:this.shape_682,p:{x:408.275}},{t:this.shape_438,p:{x:428.025,y:18.675}},{t:this.shape_726},{t:this.shape_725},{t:this.shape_724},{t:this.shape_723},{t:this.shape_514,p:{x:198.4,y:46.225}},{t:this.shape_549,p:{x:238.325,y:46.625}},{t:this.shape_722},{t:this.shape_721},{t:this.shape_720},{t:this.shape_417,p:{x:332.175,y:46.625}}]},1).to({state:[{t:this.shape_755},{t:this.shape_754},{t:this.shape_753},{t:this.shape_752},{t:this.shape_751,p:{x:130.325}},{t:this.shape_750},{t:this.shape_749,p:{x:173.225,y:19.025}},{t:this.shape_748},{t:this.shape_747,p:{x:228.075,y:18.825}},{t:this.shape_746,p:{x:249.725,y:19.375}},{t:this.shape_745,p:{x:269.8}},{t:this.shape_744},{t:this.shape_743},{t:this.shape_742},{t:this.shape_741,p:{x:346.375,y:18.875}},{t:this.shape_740},{t:this.shape_739},{t:this.shape_738,p:{x:403.325}},{t:this.shape_737,p:{x:418.5329}},{t:this.shape_736,p:{x:437.3}},{t:this.shape_735,p:{x:457.225,y:19.025}},{t:this.shape_734,p:{x:473.925,y:20.875}},{t:this.shape_733,p:{x:489.725,y:18.875}}]},1).to({state:[{t:this.shape_789},{t:this.shape_788,p:{x:118.275}},{t:this.shape_787},{t:this.shape_786,p:{x:159.275}},{t:this.shape_751,p:{x:179.325}},{t:this.shape_785,p:{x:216.9,y:18.425}},{t:this.shape_784},{t:this.shape_737,p:{x:257.1829}},{t:this.shape_783},{t:this.shape_782},{t:this.shape_781},{t:this.shape_780},{t:this.shape_779,p:{x:368.475}},{t:this.shape_778},{t:this.shape_736,p:{x:409.85}},{t:this.shape_747,p:{x:431.025,y:18.825}},{t:this.shape_777},{t:this.shape_776},{t:this.shape_775},{t:this.shape_774,p:{x:152.125,y:68.875}},{t:this.shape_773},{t:this.shape_772,p:{x:209.425,y:69.275}},{t:this.shape_771},{t:this.shape_770},{t:this.shape_769,p:{x:273.575,y:69.275}},{t:this.shape_768},{t:this.shape_767},{t:this.shape_766},{t:this.shape_765},{t:this.shape_764},{t:this.shape_749,p:{x:410.275,y:69.025}},{t:this.shape_763},{t:this.shape_762,p:{x:98.475,y:93.775}},{t:this.shape_741,p:{x:117.025,y:93.875}},{t:this.shape_761},{t:this.shape_760,p:{x:190.55,y:93.425}},{t:this.shape_759},{t:this.shape_758},{t:this.shape_757},{t:this.shape_756},{t:this.shape_735,p:{x:297.925,y:94.025}},{t:this.shape_734,p:{x:314.625,y:95.875}},{t:this.shape_733,p:{x:330.425,y:93.875}}]},1).to({state:[{t:this.shape_797},{t:this.shape_796},{t:this.shape_478,p:{x:146.125,y:31.175}},{t:this.shape_512,p:{x:170.025}},{t:this.shape_438,p:{x:189.775,y:32.325}},{t:this.shape_437,p:{x:210.225,y:32.45}},{t:this.shape_795},{t:this.shape_794},{t:this.shape_448,p:{x:288.025,y:32.075}},{t:this.shape_793},{t:this.shape_792},{t:this.shape_791},{t:this.shape_790},{t:this.shape_418,p:{x:422.375,y:32.075}},{t:this.shape_417,p:{x:446.275,y:32.275}}]},1).to({state:[]},1).to({state:[{t:this.shape_432,p:{x:126.025}},{t:this.shape_452,p:{x:149.925}},{t:this.shape_435,p:{x:175.425}},{t:this.shape_433,p:{x:200.075}},{t:this.shape_804},{t:this.shape_431,p:{x:251.075}},{t:this.shape_803},{t:this.shape_802},{t:this.shape_801},{t:this.shape_800},{t:this.shape_799},{t:this.shape_798},{t:this.shape_419,p:{x:436.7025,y:32.575}},{t:this.shape_418,p:{x:457.925,y:32.075}},{t:this.shape_417,p:{x:481.825,y:32.275}}]},8).to({state:[]},31).to({state:[{t:this.shape_813},{t:this.shape_812},{t:this.shape_788,p:{x:158.925}},{t:this.shape_811},{t:this.shape_810,p:{x:199.7}},{t:this.shape_809},{t:this.shape_733,p:{x:237.525,y:18.875}},{t:this.shape_774,p:{x:257.275,y:18.875}},{t:this.shape_808,p:{x:294.45,y:18.425}},{t:this.shape_807},{t:this.shape_806},{t:this.shape_805},{t:this.shape_747,p:{x:377.825,y:18.825}}]},3).to({state:[{t:this.shape_834},{t:this.shape_833},{t:this.shape_832},{t:this.shape_831},{t:this.shape_738,p:{x:133.025}},{t:this.shape_786,p:{x:148.575}},{t:this.shape_830},{t:this.shape_829},{t:this.shape_828},{t:this.shape_747,p:{x:233.175,y:18.825}},{t:this.shape_827},{t:this.shape_826},{t:this.shape_772,p:{x:76.325,y:44.275}},{t:this.shape_825},{t:this.shape_824},{t:this.shape_808,p:{x:139.65,y:43.425}},{t:this.shape_823},{t:this.shape_822},{t:this.shape_762,p:{x:206.175,y:43.775}},{t:this.shape_821},{t:this.shape_769,p:{x:248.175,y:44.275}},{t:this.shape_820,p:{x:270.55,y:44.375}},{t:this.shape_819},{t:this.shape_746,p:{x:313.925,y:44.375}},{t:this.shape_818},{t:this.shape_817},{t:this.shape_816},{t:this.shape_815},{t:this.shape_814},{t:this.shape_735,p:{x:436.025,y:44.025}},{t:this.shape_734,p:{x:452.725,y:45.875}},{t:this.shape_733,p:{x:468.525,y:43.875}}]},18).to({state:[{t:this.shape_848},{t:this.shape_847},{t:this.shape_846},{t:this.shape_845},{t:this.shape_844},{t:this.shape_843},{t:this.shape_842},{t:this.shape_841},{t:this.shape_840,p:{x:308.875,y:19.725}},{t:this.shape_839,p:{x:327.575,y:19.775}},{t:this.shape_838},{t:this.shape_837,p:{x:379.6455,y:20.075}},{t:this.shape_836},{t:this.shape_835}]},1).to({state:[]},1).to({state:[{t:this.shape_865},{t:this.shape_864},{t:this.shape_863},{t:this.shape_862},{t:this.shape_861},{t:this.shape_860},{t:this.shape_859},{t:this.shape_858},{t:this.shape_857},{t:this.shape_856},{t:this.shape_855},{t:this.shape_854},{t:this.shape_853},{t:this.shape_852},{t:this.shape_840,p:{x:349.475,y:17.725}},{t:this.shape_839,p:{x:368.175,y:17.775}},{t:this.shape_851},{t:this.shape_837,p:{x:420.2455,y:18.075}},{t:this.shape_850},{t:this.shape_849}]},1).to({state:[]},1).to({state:[{t:this.shape_877},{t:this.shape_876},{t:this.shape_779,p:{x:201.375}},{t:this.shape_760,p:{x:222.05,y:18.425}},{t:this.shape_875},{t:this.shape_874},{t:this.shape_737,p:{x:301.0329}},{t:this.shape_873,p:{x:319.8}},{t:this.shape_735,p:{x:339.725,y:19.025}},{t:this.shape_734,p:{x:356.425,y:20.875}},{t:this.shape_733,p:{x:372.225,y:18.875}},{t:this.shape_872},{t:this.shape_871},{t:this.shape_820,p:{x:203.95,y:44.375}},{t:this.shape_785,p:{x:240.75,y:43.425}},{t:this.shape_870},{t:this.shape_869},{t:this.shape_868},{t:this.shape_867},{t:this.shape_747,p:{x:350.625,y:43.825}},{t:this.shape_866}]},107).to({state:[{t:this.shape_900},{t:this.shape_786,p:{x:176.125}},{t:this.shape_738,p:{x:192.625}},{t:this.shape_779,p:{x:208.675}},{t:this.shape_788,p:{x:229.075}},{t:this.shape_820,p:{x:250.2,y:19.375}},{t:this.shape_899},{t:this.shape_810,p:{x:289.25}},{t:this.shape_898},{t:this.shape_897},{t:this.shape_774,p:{x:371.975,y:18.875}},{t:this.shape_896},{t:this.shape_745,p:{x:413.8}},{t:this.shape_873,p:{x:433.65}},{t:this.shape_747,p:{x:454.825,y:18.825}},{t:this.shape_895},{t:this.shape_894},{t:this.shape_893},{t:this.shape_892},{t:this.shape_891},{t:this.shape_890},{t:this.shape_889},{t:this.shape_888},{t:this.shape_887},{t:this.shape_886},{t:this.shape_885},{t:this.shape_884},{t:this.shape_883},{t:this.shape_882},{t:this.shape_881},{t:this.shape_880},{t:this.shape_879},{t:this.shape_878}]},1).to({state:[{t:this.shape_917},{t:this.shape_916},{t:this.shape_915},{t:this.shape_914},{t:this.shape_913},{t:this.shape_912},{t:this.shape_911},{t:this.shape_910},{t:this.shape_909},{t:this.shape_908},{t:this.shape_907},{t:this.shape_906},{t:this.shape_905},{t:this.shape_904},{t:this.shape_903},{t:this.shape_902},{t:this.shape_901}]},1).to({state:[]},1).to({state:[{t:this.shape_959},{t:this.shape_958},{t:this.shape_957},{t:this.shape_956},{t:this.shape_955},{t:this.shape_954},{t:this.shape_953},{t:this.shape_952},{t:this.shape_951},{t:this.shape_950},{t:this.shape_949},{t:this.shape_948},{t:this.shape_947},{t:this.shape_946},{t:this.shape_945},{t:this.shape_944},{t:this.shape_943},{t:this.shape_942},{t:this.shape_941},{t:this.shape_940},{t:this.shape_939},{t:this.shape_938},{t:this.shape_937},{t:this.shape_936},{t:this.shape_935},{t:this.shape_934},{t:this.shape_933},{t:this.shape_932},{t:this.shape_931},{t:this.shape_930},{t:this.shape_929},{t:this.shape_928},{t:this.shape_927},{t:this.shape_926},{t:this.shape_925},{t:this.shape_924},{t:this.shape_923},{t:this.shape_922},{t:this.shape_921},{t:this.shape_920},{t:this.shape_919},{t:this.shape_918}]},51).to({state:[{t:this.shape_1086},{t:this.shape_1085},{t:this.shape_1084},{t:this.shape_1083},{t:this.shape_1082},{t:this.shape_1081},{t:this.shape_1080},{t:this.shape_1079},{t:this.shape_1078},{t:this.shape_1077},{t:this.shape_1076},{t:this.shape_1075},{t:this.shape_1074},{t:this.shape_1073},{t:this.shape_1072},{t:this.shape_1071},{t:this.shape_1070},{t:this.shape_1069},{t:this.shape_1068},{t:this.shape_1067},{t:this.shape_1066},{t:this.shape_1065},{t:this.shape_1064},{t:this.shape_1063},{t:this.shape_1062},{t:this.shape_1061},{t:this.shape_1060},{t:this.shape_1059},{t:this.shape_1058},{t:this.shape_1057},{t:this.shape_1056},{t:this.shape_1055},{t:this.shape_1054},{t:this.shape_1053},{t:this.shape_1052},{t:this.shape_1051},{t:this.shape_1050},{t:this.shape_1049},{t:this.shape_1048},{t:this.shape_1047},{t:this.shape_1046},{t:this.shape_1045},{t:this.shape_1044},{t:this.shape_1043},{t:this.shape_1042},{t:this.shape_1041},{t:this.shape_1040},{t:this.shape_1039},{t:this.shape_1038},{t:this.shape_1037},{t:this.shape_1036},{t:this.shape_1035},{t:this.shape_1034},{t:this.shape_1033},{t:this.shape_1032},{t:this.shape_1031},{t:this.shape_1030},{t:this.shape_1029},{t:this.shape_1028},{t:this.shape_1027},{t:this.shape_1026},{t:this.shape_1025},{t:this.shape_1024},{t:this.shape_1023},{t:this.shape_1022},{t:this.shape_1021},{t:this.shape_1020},{t:this.shape_1019},{t:this.shape_1018},{t:this.shape_1017},{t:this.shape_1016},{t:this.shape_1015},{t:this.shape_1014},{t:this.shape_1013},{t:this.shape_1012},{t:this.shape_1011},{t:this.shape_1010},{t:this.shape_1009},{t:this.shape_1008},{t:this.shape_1007},{t:this.shape_1006},{t:this.shape_1005},{t:this.shape_1004},{t:this.shape_1003},{t:this.shape_1002},{t:this.shape_1001},{t:this.shape_1000},{t:this.shape_999},{t:this.shape_998},{t:this.shape_997},{t:this.shape_996},{t:this.shape_995},{t:this.shape_994},{t:this.shape_993},{t:this.shape_992},{t:this.shape_991},{t:this.shape_990},{t:this.shape_989},{t:this.shape_988},{t:this.shape_987},{t:this.shape_986},{t:this.shape_985},{t:this.shape_984},{t:this.shape_983},{t:this.shape_982},{t:this.shape_981},{t:this.shape_980},{t:this.shape_979},{t:this.shape_978},{t:this.shape_977},{t:this.shape_976},{t:this.shape_975},{t:this.shape_974},{t:this.shape_973},{t:this.shape_972},{t:this.shape_971},{t:this.shape_970},{t:this.shape_969},{t:this.shape_968},{t:this.shape_967},{t:this.shape_966},{t:this.shape_965},{t:this.shape_964},{t:this.shape_963},{t:this.shape_962},{t:this.shape_961},{t:this.shape_960}]},1).to({state:[{t:this.shape_1088},{t:this.shape_1087}]},1).to({state:[]},6).to({state:[{t:this.shape_1090},{t:this.shape_1089}]},6).to({state:[]},6).to({state:[{t:this.shape_1092},{t:this.shape_1091}]},6).to({state:[]},5).wait(9));

	// L１
	this.instance_9 = new lib.紫作品１号完成品();
	this.instance_9.setTransform(507.05,214.8,0.2933,0.2933,0,0,0,102.6,208);

	this.instance_10 = new lib.赤作品１号完成品();
	this.instance_10.setTransform(429.05,214.3,0.3006,0.3006,0,0,0,102.5,211.5);

	this.instance_11 = new lib.青作品完成品２号();
	this.instance_11.setTransform(125.6,213.2,0.3269,0.297,0,0,0,101.2,208.8);

	this.instance_12 = new lib.緑作品１号完成品();
	this.instance_12.setTransform(45.5,213.6,0.299,0.299,0,0,0,102.5,208.1);

	this.instance_13 = new lib.青作品２号の紙だけ();
	this.instance_13.setTransform(264.35,220.1,0.1624,0.8811,0,0,-0.0754,0.6,176.2);
	this.instance_13._off = true;

	this.instance_14 = new lib.右手２();
	this.instance_14.setTransform(672.1,33.3,1,1,-41.7205,0,0,0.2,5.2);
	this.instance_14._off = true;

	this.instance_15 = new lib.黒板();
	this.instance_15.setTransform(273.3,186.1,0.8957,1.149,0,0,0,281.9,115.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).to({state:[]},1).to({state:[{t:this.instance_13}]},315).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_13}]},6).to({state:[]},2).to({state:[{t:this.instance_14}]},11).to({state:[{t:this.instance_14}]},7).to({state:[{t:this.instance_14}]},2).to({state:[{t:this.instance_14}]},3).to({state:[{t:this.instance_14}]},7).to({state:[]},1).to({state:[{t:this.instance_15}]},32).to({state:[]},1).wait(38));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(316).to({_off:false},0).wait(1).to({regX:0.7,scaleX:0.3109,skewY:-0.0759},0).wait(1).to({scaleX:0.4397,skewY:-0.0776,x:263.4},0).wait(1).to({regX:0.6,scaleX:0.5636,x:264.4},0).wait(1).to({scaleX:0.7518,skewY:-0.0779,x:264.35},0).wait(6).to({scaleX:0.6875,skewY:-0.0776,x:273.35},0).to({_off:true},2).wait(102));
	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(339).to({_off:false},0).to({x:413.45,y:242.15},7).wait(2).to({x:411.7,y:252.35},0).wait(3).to({x:416.85,y:241.25},0).to({x:651.6,y:60.3},7).to({_off:true},1).wait(71));

	// テープ３
	this.instance_16 = new lib.切りとり２();
	this.instance_16.setTransform(194.65,198.8,2.5529,2.1591,0,0,-2.0552,14.2,7.8);
	this.instance_16._off = true;

	this.instance_17 = new lib.テープ３();
	this.instance_17.setTransform(494.35,82.95,1,1,0,0,0,43.1,17.5);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(84).to({_off:false},0).to({x:-42.35},14).to({_off:true},1).wait(331));
	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(239).to({_off:false},0).wait(1).to({regX:43.6,regY:17.2,scaleX:0.2916,scaleY:0.2916,x:185,y:105},8).to({_off:true},52).wait(130));

	// テープ３
	this.instance_18 = new lib.切りとり１();
	this.instance_18.setTransform(327.75,192.8,2.4932,1.9385,0,0,-1.8448,15.2,8.6);
	this.instance_18._off = true;

	this.instance_19 = new lib.テープ３();
	this.instance_19.setTransform(494.35,142,1,1,0,0,0,43.1,17.5);
	this.instance_19._off = true;

	this.instance_20 = new lib.テープ内側せつめい();
	this.instance_20.setTransform(238.1,212.7,1,1,0,0,0,164.3,134);

	this.instance_21 = new lib.テープ内側左側();
	this.instance_21.setTransform(252.1,213.7,1,1,0,0,0,164.3,134);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_18}]},84).to({state:[{t:this.instance_18}]},14).to({state:[]},1).to({state:[{t:this.instance_19}]},140).to({state:[{t:this.instance_19}]},12).to({state:[{t:this.instance_19}]},9).to({state:[]},40).to({state:[{t:this.instance_20}]},9).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(114));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(84).to({_off:false},0).to({x:597.75,y:179.8},14).to({_off:true},1).wait(331));
	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(239).to({_off:false},0).wait(12).to({scaleX:0.2942,scaleY:0.2942,x:189.75,y:220},9).to({_off:true},40).wait(130));
	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(310).to({_off:false},0).wait(1).to({regX:37.7,regY:132.8,scaleX:0.8949,skewY:-1.3874,x:132.9,y:213.3},0).wait(1).to({regX:20,regY:132.6,scaleX:1.2389,scaleY:1.1113,skewY:-6.9701,x:157.1,y:213.5},0).wait(1).to({regX:37.9,regY:133,scaleX:0.8689,scaleY:1.1227,skewY:-9.4951,x:218.5,y:215.7},0).wait(1).to({regY:133.2,scaleX:0.4625,scaleY:1.1518,skewY:-9.4946,x:243.5,y:222.3},0).wait(1).to({regX:38.1,scaleX:0.2889,scaleY:1.206,skewY:-9.4927,x:275.5,y:215.3},0).to({_off:true},1).wait(114));

	// テープ３
	this.shape_1093 = new cjs.Shape();
	this.shape_1093.graphics.f().s("#FF0000").ss(4,1,1).p("AQejeIkRAAQgzAIh2AMQhlAKgvALQiQAhAAB1QAAB0EwALQCLAEEKgYAQOBMIhnBmAQfA7Ih4hMAweh2IAAgIQA9AACbgNQCbgNA0AAQB+AABUAiQBmApAABNQAAB0lKASQhoAFiGgEQh2gGgOAAAwdCBIAJgIIBmBmAwUB5IBuhn");
	this.shape_1093.setTransform(258.975,200.675);

	this.instance_22 = new lib.テープ３();
	this.instance_22.setTransform(494.35,212.15,1,1,0,0,0,43.1,17.5);
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1093}]},83).to({state:[]},1).to({state:[{t:this.instance_22}]},155).to({state:[{t:this.instance_22}]},35).to({state:[{t:this.instance_22}]},10).to({state:[]},16).wait(130));
	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(239).to({_off:false},0).wait(35).to({regX:43.2,regY:17.6,scaleX:0.3043,scaleY:0.3043,x:191.3,y:178.2},10).to({_off:true},16).wait(130));

	// テープ３
	this.instance_23 = new lib.テープ３();
	this.instance_23.setTransform(494.35,274.6,1,1,0,0,0,43.1,17.5);
	this.instance_23._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(239).to({_off:false},0).wait(49).to({regY:17.6,scaleX:0.3217,scaleY:0.3217,x:194,y:292.1},11).to({_off:true},1).wait(130));

	// テープ３
	this.instance_24 = new lib.テープ３();
	this.instance_24.setTransform(494.35,344.75,1,1,0,0,0,43.1,17.5);
	this.instance_24._off = true;

	this.instance_25 = new lib.テープ裏に貼る右側();
	this.instance_25.setTransform(190.55,220,1,1,0,0,0,18,120);
	this.instance_25._off = true;

	this.instance_26 = new lib.テープ３();
	this.instance_26.setTransform(299.35,166.95,0.0668,0.2885,0,0,-155.6405,42.7,17.8);

	this.instance_27 = new lib.テープ３();
	this.instance_27.setTransform(299.2,205.35,0.0677,0.29,0,0,-161.0304,43,18.2);

	this.instance_28 = new lib.テープ３();
	this.instance_28.setTransform(299.15,284.95,0.0671,0.2997,0,0,-166.6528,42.9,17.9);

	this.instance_29 = new lib.テープ３();
	this.instance_29.setTransform(299.35,344.45,0.0777,0.2973,0,0,-152.6753,42.8,17.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_24}]},239).to({state:[{t:this.instance_24}]},23).to({state:[{t:this.instance_24}]},9).to({state:[{t:this.instance_25}]},29).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_25}]},6).to({state:[{t:this.instance_25}]},3).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_25}]},1).to({state:[]},1).to({state:[{t:this.instance_29,p:{regX:42.8,regY:17.6,scaleX:0.0777,skewX:0,skewY:-152.6753,x:299.35,y:344.45,scaleY:0.2973}},{t:this.instance_28,p:{regX:42.9,scaleX:0.0671,skewX:0,skewY:-166.6528,x:299.15,y:284.95,regY:17.9,scaleY:0.2997}},{t:this.instance_27,p:{regX:43,regY:18.2,scaleX:0.0677,skewY:-161.0304,x:299.2,y:205.35,scaleY:0.29}},{t:this.instance_26,p:{regX:42.7,regY:17.8,scaleX:0.0668,skewY:-155.6405,x:299.35,y:166.95,scaleY:0.2885}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:42.6,regY:17.8,scaleX:0.1867,skewX:-18.9781,skewY:171.5885,x:329.6,y:350.75,scaleY:0.2973}},{t:this.instance_28,p:{regX:42.7,scaleX:0.1741,skewX:-6.2278,skewY:178.433,x:329.1,y:284.25,regY:17.9,scaleY:0.2997}},{t:this.instance_27,p:{regX:42.9,regY:18.4,scaleX:0.1715,skewY:-173.0722,x:329.2,y:204.65,scaleY:0.29}},{t:this.instance_26,p:{regX:42.6,regY:18.1,scaleX:0.0976,skewY:-170.7689,x:329.55,y:163.25,scaleY:0.2885}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:42.8,regY:17.7,scaleX:0.1867,skewX:0,skewY:-169.4338,x:358.55,y:343.75,scaleY:0.2973}},{t:this.instance_28,p:{regX:43,scaleX:0.1741,skewX:0,skewY:-175.3398,x:358.05,y:284.25,regY:17.9,scaleY:0.2997}},{t:this.instance_27,p:{regX:42.9,regY:18.4,scaleX:0.1715,skewY:-173.0722,x:358.2,y:204.65,scaleY:0.29}},{t:this.instance_26,p:{regX:43,regY:17.9,scaleX:0.164,skewY:-170.7638,x:358.55,y:163.7,scaleY:0.2885}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:42.9,regY:17.7,scaleX:0.2357,skewX:0,skewY:-171.7959,x:385,y:343.4,scaleY:0.2973}},{t:this.instance_28,p:{regX:43.1,scaleX:0.2209,skewX:0,skewY:-176.4797,x:384.4,y:283.85,regY:17.9,scaleY:0.2997}},{t:this.instance_27,p:{regX:43.2,regY:18.4,scaleX:0.2173,skewY:-174.6905,x:384.55,y:204.35,scaleY:0.29}},{t:this.instance_26,p:{regX:43.2,regY:17.9,scaleX:0.2073,skewY:-172.8593,x:385,y:163.4,scaleY:0.2885}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:43.1,regY:17.9,scaleX:0.3026,skewX:0,skewY:-173.7823,x:418.55,y:343.15,scaleY:0.2973}},{t:this.instance_28,p:{regX:43.1,scaleX:0.2847,skewX:0,skewY:-177.4317,x:417.75,y:283.6,regY:17.9,scaleY:0.2997}},{t:this.instance_27,p:{regX:43,regY:18.2,scaleX:0.2798,skewY:-176.0404,x:418,y:204,scaleY:0.29}},{t:this.instance_26,p:{regX:43.1,regY:17.9,scaleX:0.2665,skewY:-174.6119,x:418.55,y:163.1,scaleY:0.2885}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:42.3,regY:18.8,scaleX:0.2583,skewX:-5.4519,skewY:163.565,x:416.75,y:349.65,scaleY:0.3538}},{t:this.instance_28,p:{regX:43,scaleX:0.2431,skewX:0,skewY:-170.3213,x:415.95,y:285.2,regY:18.6,scaleY:0.2771}},{t:this.instance_27,p:{regX:43,regY:18.6,scaleX:0.2354,skewY:-177.8007,x:416.15,y:205.6,scaleY:0.3515}},{t:this.instance_26,p:{regX:43.1,regY:18.6,scaleX:0.2247,skewY:-174.3572,x:416.6,y:162.6,scaleY:0.2955}},{t:this.instance_24}]},3).to({state:[{t:this.instance_29,p:{regX:42.2,regY:18.8,scaleX:0.2446,skewX:-5.1369,skewY:162.6163,x:412.8,y:345.15,scaleY:0.3536}},{t:this.instance_28,p:{regX:42.8,scaleX:0.2295,skewX:0,skewY:-169.7405,x:412.15,y:285.2,regY:18.6,scaleY:0.2771}},{t:this.instance_27,p:{regX:42.6,regY:18.6,scaleX:0.2218,skewY:-177.6661,x:412.35,y:205.6,scaleY:0.3515}},{t:this.instance_26,p:{regX:43,regY:18.6,scaleX:0.2119,skewY:-174.0139,x:412.75,y:162.6,scaleY:0.2955}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:41.9,regY:18.9,scaleX:0.234,skewX:-4.893,skewY:161.8025,x:409.85,y:345.15,scaleY:0.3535}},{t:this.instance_28,p:{regX:42.6,scaleX:0.2189,skewX:0,skewY:-169.2383,x:409.2,y:285.2,regY:18.6,scaleY:0.2771}},{t:this.instance_27,p:{regX:42.4,regY:18.6,scaleX:0.2113,skewY:-177.5493,x:409.4,y:208.1,scaleY:0.3515}},{t:this.instance_26,p:{regX:42.6,regY:18.6,scaleX:0.2019,skewY:-173.7162,x:409.8,y:161.6,scaleY:0.2955}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:41.9,regY:18.9,scaleX:0.234,skewX:-4.893,skewY:161.8025,x:413.35,y:342.15,scaleY:0.3535}},{t:this.instance_28,p:{regX:42.6,scaleX:0.2189,skewX:0,skewY:-169.2383,x:412.7,y:282.2,regY:18.6,scaleY:0.2771}},{t:this.instance_27,p:{regX:42.4,regY:18.6,scaleX:0.2113,skewY:-177.5493,x:412.9,y:205.1,scaleY:0.3515}},{t:this.instance_26,p:{regX:42.6,regY:18.6,scaleX:0.2019,skewY:-173.7162,x:413.3,y:158.6,scaleY:0.2955}},{t:this.instance_24}]},1).to({state:[{t:this.instance_29,p:{regX:41.9,regY:18.9,scaleX:0.234,skewX:-4.893,skewY:161.8025,x:413.35,y:342.15,scaleY:0.3535}},{t:this.instance_28,p:{regX:42.6,scaleX:0.2189,skewX:0,skewY:-169.2383,x:412.7,y:282.2,regY:18.6,scaleY:0.2771}},{t:this.instance_27,p:{regX:42.4,regY:18.6,scaleX:0.2113,skewY:-177.5493,x:412.9,y:205.1,scaleY:0.3515}},{t:this.instance_26,p:{regX:42.6,regY:18.6,scaleX:0.2019,skewY:-173.7162,x:413.3,y:158.6,scaleY:0.2955}},{t:this.instance_24}]},1).to({state:[]},1).wait(102));
	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(239).to({_off:false},0).wait(23).to({scaleX:0.3314,scaleY:0.3314,x:191.35,y:334.25},9).to({_off:true},29).wait(16).to({_off:false,regX:42.6,scaleX:0.0615,scaleY:0.3143,skewY:172.2419,x:299.75,y:94.2},0).wait(1).to({regY:17.6,scaleX:0.1622,scaleY:0.3142,skewX:7.2506,skewY:183.8721,x:330.75,y:93.5},0).wait(1).to({regX:42.9,regY:17.4,scaleX:0.1623,skewX:0,skewY:176.625,x:359.7,y:93.4},0).wait(1).to({regX:43,scaleX:0.2061,scaleY:0.3143,skewY:177.1906,x:386.45,y:93.1},0).wait(1).to({regX:43.1,regY:17.6,scaleX:0.2657,skewY:177.6598,x:420.4,y:92.85},0).wait(3).to({regX:42.9,regY:17.8,scaleX:0.2423,skewY:202.5446,x:418.2,y:95.35},0).wait(1).to({regX:43,scaleX:0.2304,skewY:203.7771,x:414.25},0).wait(1).to({regX:42.9,scaleX:0.2212,skewY:204.8273,x:411.2},0).wait(1).to({x:414.7,y:92.35},0).wait(1).to({_off:true},1).wait(102));
	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(300).to({_off:false},0).wait(1).to({x:266.9,y:220.7},6).wait(3).to({scaleX:0.8343},0).wait(1).to({regX:18.1,regY:120.1,scaleX:0.6678,x:267,y:220.8},0).wait(2).to({regX:18.2,scaleX:0.5562},0).wait(1).to({scaleX:0.3888,x:267.05},0).to({_off:true},1).wait(115));

	// Ｌ２
	this.instance_30 = new lib.青作品完成品１号();
	this.instance_30.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_31 = new lib.黄作品１号完成品();
	this.instance_31.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_32 = new lib.赤作品１号完成品();
	this.instance_32.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_33 = new lib.紫作品１号完成品();
	this.instance_33.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_34 = new lib.橙作品１号完成品();
	this.instance_34.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_35 = new lib.緑作品１号完成品();
	this.instance_35.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_36 = new lib.桃作品１号完成品();
	this.instance_36.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_37 = new lib.青作品完成品２号();
	this.instance_37.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);

	this.instance_38 = new lib.青作品完成品２号の白();
	this.instance_38.setTransform(280.2,240.75,0.7946,0.7946,0,0,0,101.4,208);
	this.instance_38._off = true;

	this.instance_39 = new lib.青作品２号の紙だけ();
	this.instance_39.setTransform(279.2,240.75,0.7946,0.7946,0,0,0,101.4,208);
	this.instance_39._off = true;

	this.instance_40 = new lib.下は切らないでムービー();
	this.instance_40.setTransform(241,322.45,1,1,0,0,0,153.7,28.9);

	this.instance_41 = new lib.赤作品１号完成品の白の失敗作();
	this.instance_41.setTransform(410.5,247.45,0.6838,0.6838,0,0,0,102.9,179.5);

	this.instance_42 = new lib.赤作品１号完成品の白のコピー();
	this.instance_42.setTransform(134.15,247.45,0.6838,0.6838,0,0,0,102.9,179.5);

	this.instance_43 = new lib.色画用紙上３枚();
	this.instance_43.setTransform(436.1,185.5,1.0225,1,0,0,0,178,185.5);
	this.instance_43._off = true;

	this.instance_44 = new lib.後の紙水色ひだり();
	this.instance_44.setTransform(143.5,229.25,1,1,0,0,0,0.6,122.8);
	this.instance_44._off = true;

	this.instance_45 = new lib.後の紙水色みぎ();
	this.instance_45.setTransform(143.6,229.3,0.5765,1,0,0,-87.4983,0,122.4);
	this.instance_45._off = true;

	this.shape_1094 = new cjs.Shape();
	this.shape_1094.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],53.6,-72.9,0,53.6,-72.9,194.3).s().p("AmFRgMAAUgjfIL3heMgALAm7g");
	this.shape_1094.setTransform(182.025,219.625);

	this.shape_1095 = new cjs.Shape();
	this.shape_1095.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],57,-77.6,0,57,-77.6,206.8).s().p("AmeROMAAVgjuIMoh0MgACAopg");
	this.shape_1095.setTransform(184.525,221.125);

	this.instance_46 = new lib.テープ３();
	this.instance_46.setTransform(70.9,327.15,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_47 = new lib.テープ３();
	this.instance_47.setTransform(70.9,274.45,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_48 = new lib.テープ３();
	this.instance_48.setTransform(70.9,191.15,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_49 = new lib.テープ３();
	this.instance_49.setTransform(70.9,149.5,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_50 = new lib.テープ３();
	this.instance_50.setTransform(455.45,80.65,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_51 = new lib.テープ３();
	this.instance_51.setTransform(455.45,325.65,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_52 = new lib.テープ３();
	this.instance_52.setTransform(455.45,275.65,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_53 = new lib.テープ３();
	this.instance_53.setTransform(455.45,192.4,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_54 = new lib.テープ３();
	this.instance_54.setTransform(455.45,150.65,0.4894,0.4894,0,0,0,44.1,17.4);

	this.instance_55 = new lib.テープ３();
	this.instance_55.setTransform(70.9,80.65,0.4894,0.4894,0,0,180,44.1,17.4);

	this.instance_56 = new lib.テープの貼り方１ムーブ();
	this.instance_56.setTransform(263.35,170.8,1,1,0,0,0,214.1,165.5);

	this.instance_57 = new lib.テープ裏に貼る右側();
	this.instance_57.setTransform(266.9,220.7,1,1,0,0,0,18,120);

	this.instance_58 = new lib.青作品２号の紙だけ反転完了();
	this.instance_58.setTransform(264.65,220.15,0.7253,0.8811,0,0,178.7969,0.3,176.1);

	this.instance_59 = new lib.青作品２号の紙だけ反転用５();
	this.instance_59.setTransform(264.65,220.15,0.7253,0.8811,0,0,178.7969,0.3,176.1);

	this.instance_60 = new lib.青作品2号の紙だけ反転用４５();
	this.instance_60.setTransform(206.55,221.7,1,1,0,0,0,58.1,158.8);

	this.instance_61 = new lib.青作品２号の紙だけ反転用４５();
	this.instance_61.setTransform(264.55,220,0.4167,0.8811,0,0,175.3555,0.4,176);

	this.instance_62 = new lib.青作品２号の紙だけ反転用４();
	this.instance_62.setTransform(264.55,220.05,0.277,0.8811,0,0,168.1378,0.4,176);

	this.instance_63 = new lib._002();
	this.instance_63.setTransform(263.65,222.95,0.0966,1,0,0,179.2939,259.9,157.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_30}]},3).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[{t:this.instance_33}]},1).to({state:[{t:this.instance_34}]},1).to({state:[{t:this.instance_35}]},1).to({state:[{t:this.instance_36}]},1).to({state:[{t:this.instance_37}]},1).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_39}]},1).to({state:[{t:this.instance_39}]},8).to({state:[{t:this.instance_39}]},1).to({state:[]},2).to({state:[{t:this.instance_40}]},30).to({state:[]},1).to({state:[{t:this.instance_42,p:{x:134.15,y:247.45}},{t:this.instance_41}]},85).to({state:[{t:this.instance_42,p:{x:265,y:251.05}}]},1).to({state:[]},1).to({state:[{t:this.instance_43}]},23).to({state:[{t:this.instance_43}]},1).to({state:[{t:this.instance_43}]},6).to({state:[{t:this.instance_44}]},1).to({state:[{t:this.instance_44}]},1).to({state:[{t:this.instance_44}]},6).to({state:[{t:this.instance_45}]},1).to({state:[{t:this.instance_45}]},6).to({state:[{t:this.instance_45}]},3).to({state:[{t:this.instance_45}]},6).to({state:[{t:this.instance_45}]},6).to({state:[{t:this.instance_45}]},1).to({state:[{t:this.instance_45}]},1).to({state:[{t:this.shape_1094}]},1).to({state:[{t:this.shape_1095}]},1).to({state:[]},2).to({state:[{t:this.instance_55},{t:this.instance_54},{t:this.instance_53},{t:this.instance_52},{t:this.instance_51},{t:this.instance_50,p:{regX:44.1,regY:17.4,scaleX:0.4894,scaleY:0.4894,x:455.45,y:80.65}},{t:this.instance_49,p:{regX:44.1,regY:17.4,scaleX:0.4894,scaleY:0.4894,skewY:180,x:70.9,y:149.5}},{t:this.instance_48,p:{regX:44.1,regY:17.4,scaleX:0.4894,scaleY:0.4894,skewY:180,x:70.9,y:191.15}},{t:this.instance_47,p:{regX:44.1,regY:17.4,scaleX:0.4894,scaleY:0.4894,skewY:180,x:70.9,y:274.45}},{t:this.instance_46,p:{regX:44.1,regY:17.4,scaleX:0.4894,scaleY:0.4894,skewY:180,x:70.9,y:327.15}}]},19).to({state:[{t:this.instance_56}]},1).to({state:[{t:this.instance_50,p:{regX:43.1,regY:17.5,scaleX:1,scaleY:1,x:494.35,y:344.75}},{t:this.instance_49,p:{regX:43.1,regY:17.5,scaleX:1,scaleY:1,skewY:0,x:494.35,y:274.6}},{t:this.instance_48,p:{regX:43.1,regY:17.5,scaleX:1,scaleY:1,skewY:0,x:494.35,y:212.15}},{t:this.instance_47,p:{regX:43.1,regY:17.5,scaleX:1,scaleY:1,skewY:0,x:494.35,y:142}},{t:this.instance_46,p:{regX:43.1,regY:17.5,scaleX:1,scaleY:1,skewY:0,x:494.35,y:82.95}}]},1).to({state:[]},11).to({state:[{t:this.instance_57}]},69).to({state:[{t:this.instance_58}]},2).to({state:[{t:this.instance_59}]},1).to({state:[{t:this.instance_60}]},1).to({state:[{t:this.instance_61}]},1).to({state:[{t:this.instance_62}]},1).to({state:[{t:this.instance_63}]},1).to({state:[]},1).to({state:[{t:this.instance_39}]},12).to({state:[{t:this.instance_39}]},3).to({state:[{t:this.instance_39}]},5).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_38}]},23).to({state:[{t:this.instance_38}]},3).to({state:[{t:this.instance_38}]},6).to({state:[{t:this.instance_38}]},3).to({state:[{t:this.instance_38}]},1).to({state:[{t:this.instance_38}]},6).to({state:[]},11).wait(40));
	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(11).to({_off:false},0).to({_off:true},1).wait(325).to({_off:false,regX:0.6,regY:176.2,scaleX:0.8814,scaleY:0.8811,skewY:-0.0784,x:19.05,y:188.45},0).wait(23).to({skewY:0,x:87.9,y:119.3},3).to({skewY:-0.0784,x:217.9,y:109.05},6).to({y:192.35},3).wait(1).to({regX:0.5,regY:176.3,scaleX:0.5141,scaleY:0.5096,skewY:-0.0782,x:232.85,y:228.35},6).to({_off:true},11).wait(40));
	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(12).to({_off:false},0).to({x:139.2},8).wait(1).to({_off:true},2).wait(305).to({_off:false,regX:0.6,regY:176.2,scaleX:0.7964,scaleY:0.8811,skewY:-0.0779,x:273.4,y:220.15},0).to({scaleX:0.8814,skewY:-0.0784},3).to({x:174.4},5).to({_off:true},1).wait(93));
	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(164).to({_off:false},0).wait(1).to({x:763.1},6).to({_off:true},1).wait(258));
	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(172).to({_off:false},0).wait(1).to({regX:0.7,scaleX:0.507,skewY:-72.076,x:143.6,y:229.3},6).to({_off:true},1).wait(250));
	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(180).to({_off:false},0).to({regX:0.6,regY:122.8,scaleX:0.9941,skewY:-180,y:229.25},6).wait(3).to({regX:0.7,scaleX:0.507,skewY:-72.076,y:228.4},6).to({regX:0.6,scaleX:0.929,skewY:-10.2682,y:228.35},6).to({scaleX:1,skewY:0,y:229.25},1).to({scaleX:0.929,skewY:-10.2682},1).to({_off:true},1).wait(226));

	// Ｌ３
	this.instance_64 = new lib.ライト１();
	this.instance_64.setTransform(285,326,1,1,0,0,0,33.8,17.4);

	this.instance_65 = new lib.白画用紙ひだり();
	this.instance_65.setTransform(585.6,229.25,1,1,0,0,0,0.6,122.8);
	this.instance_65._off = true;

	this.instance_66 = new lib.白画用紙ひだり２();
	this.instance_66.setTransform(359.6,229.2,0.6794,1,0,0,-28.3245,0.6,122.8);
	this.instance_66._off = true;

	this.instance_67 = new lib.白画用紙みぎ();
	this.instance_67.setTransform(359.6,229.2,0.5205,1,0,0,-42.567,0.7,122.7);
	this.instance_67._off = true;

	this.instance_68 = new lib.白画用紙説明用１();
	this.instance_68.setTransform(275.55,229.55,0.8725,1.014,0,0,-179.4879,85,121.7);
	this.instance_68._off = true;

	this.instance_69 = new lib.白画用紙説明用２();
	this.instance_69.setTransform(368.45,339.55,2.4478,1.9984,0,0,-2.4963,85.6,122.4);

	this.instance_70 = new lib.説明３ムービー上();
	this.instance_70.setTransform(264.45,191.45,1,1,0,0,0,112.3,101.5);
	this.instance_70._off = true;

	this.instance_71 = new lib.説明４上();
	this.instance_71.setTransform(267.5,198.8,1,1,0,0,0,115.8,108.8);
	this.instance_71._off = true;

	this.instance_72 = new lib.矢印ショート();
	this.instance_72.setTransform(285.15,189.8,0.7098,0.5678,89.7475,0,0,15.8,0.4);

	this.instance_73 = new lib.矢印ショート();
	this.instance_73.setTransform(285.15,222.05,0.7098,0.5678,89.7475,0,0,15.8,0.4);

	this.instance_74 = new lib.矢印ショート();
	this.instance_74.setTransform(285.15,259.1,0.7098,0.5678,89.7475,0,0,15.8,0.4);

	this.instance_75 = new lib.矢印ショート();
	this.instance_75.setTransform(285.15,156.85,0.7098,0.5678,89.7475,0,0,15.9,0.4);

	this.instance_76 = new lib._01();
	this.instance_76.setTransform(148,210.5,0.8056,1,0,0,0,74.5,162.5);

	this.instance_77 = new lib._10();
	this.instance_77.setTransform(75,202.5,0.8056,1,0,0,0,74.5,162.5);

	this.instance_78 = new lib._11();
	this.instance_78.setTransform(75,202.5,1,1,0,0,0,60,162.5);

	this.instance_79 = new lib.青作品１号の紙だけ();
	this.instance_79.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);

	this.instance_80 = new lib._20();
	this.instance_80.setTransform(136,203.3,0.8056,1,0,0,0,150.2,163.3);

	this.shape_1096 = new cjs.Shape();
	this.shape_1096.graphics.f().s("#FF0066").ss(3,1,1).p("AHqhFQimi0h0hdQhzhdhugnQhhgjiLgHQg1gDkCAAQgzAAgpgVQgfgQggghIgKAAQBCBJCQA+QAwAUDoBSQC0A+BhA4QCKBOBABrAKUFyIiMAAQhFAXhPArQhTAwgpAVQh0A6iMgGQAfAFAoAIQBhAUBBAAQCTAABmgYQDCguA+gKAgIItQgigCglgF");
	this.shape_1096.setTransform(358.85,151);

	this.instance_81 = new lib._22();
	this.instance_81.setTransform(67.4,202.5,1,1,0,0,0,98.4,162.5);

	this.instance_82 = new lib.青作品２号の紙だけ();
	this.instance_82.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);
	this.instance_82._off = true;

	this.instance_83 = new lib._30();
	this.instance_83.setTransform(74.8,202.5,0.8016,1,0,0,0,74.6,162.5);

	this.instance_84 = new lib._33();
	this.instance_84.setTransform(57.8,202.5,0.8016,1,0,0,0,98.3,162.5);

	this.instance_85 = new lib.緑作品２号の紙だけ();
	this.instance_85.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);

	this.instance_86 = new lib._40();
	this.instance_86.setTransform(133.9,203.3,0.7915,1,0,0,0,150.2,163.3);

	this.instance_87 = new lib._44();
	this.instance_87.setTransform(97.9,203.3,0.7915,1,0,0,0,150.2,163.3);

	this.instance_88 = new lib.黄作品２号の紙だけ();
	this.instance_88.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);

	this.instance_89 = new lib._50();
	this.instance_89.setTransform(135.9,203.3,0.8056,1,0,0,0,150.1,163.3);

	this.instance_90 = new lib._55();
	this.instance_90.setTransform(98.9,203.3,0.8056,1,0,0,0,150.1,163.3);

	this.instance_91 = new lib.黄作品１号の紙だけ();
	this.instance_91.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);

	this.instance_92 = new lib._60();
	this.instance_92.setTransform(133.15,203.3,0.7877,1,0,0,0,150.1,163.3);

	this.instance_93 = new lib._66();
	this.instance_93.setTransform(97.3,203.3,0.7877,1,0,0,0,150.2,163.3);

	this.instance_94 = new lib.桃作品１号の紙だけ();
	this.instance_94.setTransform(267.7,217.65,1,1,0,0,0,101.4,176);

	this.instance_95 = new lib.赤作品１号の紙だけ();
	this.instance_95.setTransform(155.5,220,0.8391,0.8391,0,0,0,103.1,179.5);

	this.shape_1097 = new cjs.Shape();
	this.shape_1097.graphics.f("#FFFFFF").s().p("AgXAzQAYgOAAgRQgFADgGAAQgJABgFgFQgGgGAAgIQAAgHAGgGQAGgGAKAAQAGAAAEABIAAgLIg3AEIgCgLIA5gCIAAgYIAJAAQAGABgFADIAAAUIAsgEIAAALIgsACIAAATQACAJAAAKQAAAagcASgAgRgCQgDACAAAFQAAAFADACQACADAGAAQAGAAADgEQACgDAAgEQAAgEgCgDQgCgCgFgBQgGABgEADg");
	this.shape_1097.setTransform(381.525,364.8);

	this.shape_1098 = new cjs.Shape();
	this.shape_1098.graphics.f("#FFFFFF").s().p("AgiAxQgFgFAAgHQAAgIAFgFQAHgHANABIANAAIAAgQIgmABIAAgJIAmgBIAAgRIgwABIAAgKIAwgCIAAgTIAIAAQAGABgFACIAAAPIAqgCIAAALIgqACIAAASIAhgBIAAAJIghABIAAASQAVAFAUAKIgGALQgSgMgRgFQAAAOgGAGQgFAHgOAAQgLgBgGgGgAgbAeQgCAEAAAEQAAADACACQAEADAHABQAGAAAFgFQAEgEAAgKIgMgBQgKAAgEADg");
	this.shape_1098.setTransform(369.525,364.7);

	this.shape_1099 = new cjs.Shape();
	this.shape_1099.graphics.f("#FFFFFF").s().p("AgLAvQAhgQAAggQAAgjgCgTIAKAAQAGABgFAEQABAQAAAhQAAAlgjAUgAgcAPQgEgEAAgZQAAgVACgQIALAAQAEABgEACQgCAMAAAWQAAAUACAAIAEgCQADgCAIgLIAHAIQgIAKgHAFQgEAEgGAAQgDAAgDgDg");
	this.shape_1099.setTransform(358.9136,364.95);

	this.shape_1100 = new cjs.Shape();
	this.shape_1100.graphics.f("#FFFFFF").s().p("AgRAzQgFgFAAgIQAAgGAFgGQAHgGAMAAQAIAAAFABIAAgeIAKAAQAFABgEADIAAAdQAMAEAOAHIgGAKQgLgHgJgDQgCALgFAFQgGAGgLAAQgNAAgGgGgAgIAgQgDADAAADQAAAEACACQADADAHAAQAHAAADgDQAEgFAAgIQgGgCgHAAQgHAAgDADgAg0AcQAQgbAHgWIgUABIgCgKIAagBIAGgZIAJADQAFACgFACIgFARIARgEIADALQgNADgKAAQgIAZgQAfgAAPgaIAEgKIAiAMIgFALQgVgJgMgEg");
	this.shape_1100.setTransform(348.175,364.675);

	this.shape_1101 = new cjs.Shape();
	this.shape_1101.graphics.f("#FFFFFF").s().p("AgVANQgIgGAAgGQAAgFAFgFQAggeAKgQIAJAHQAFAFgHgBQgIALgfAfQgBAAAAABQAAAAgBAAQAAABAAAAQAAAAAAAAQAAABAAABQAAABAAAAQABABAAAAQAAABABAAQAbAWARAUIgJAJQgSgVgYgWg");
	this.shape_1101.setTransform(338.575,364.65);

	this.shape_1102 = new cjs.Shape();
	this.shape_1102.graphics.f("#FFFFFF").s().p("AgbA6IAAgtIgVAZIgIgJIANgPQAKgLAGgJIAAgMIgZAGIgCgLIAbgEIAAgeIAJAAQAFABgFADIAAAVIAJAFQAFACgHADIgHAIIAAAHQAWgSAVAAQAPAAAHAIQAKAKAAAOQAAAQgJAIQgKAMgWAHIgGgKQAUgHAIgIQAIgIgBgKQABgKgIgHQgFgFgJgBQgTAAgXAVIAAA1g");
	this.shape_1102.setTransform(328.1,364.8);

	this.shape_1103 = new cjs.Shape();
	this.shape_1103.graphics.f("#FFFFFF").s().p("AgpAvQgFgGAAgHQAAgIAHgHQAGgGAOAAIAPABIgFhCIAKAAQAEABgDADIABAZQANABAZgEIAAALQgSACgTABIABAcQATAEAXANIgFAKQgXgNgOgEQgBAOgEAFQgIAIgOAAQgMAAgHgGgAghAaQgDAEAAAEQAAADACADQAEADAIAAQAIAAAEgDQAFgFAAgLIgOgCQgKAAgEAEg");
	this.shape_1103.setTransform(316.225,364.825);

	this.shape_1104 = new cjs.Shape();
	this.shape_1104.graphics.f("#FFFFFF").s().p("AgKA1QgRAAgGgHQgHgGAAgJQAAgLAIgIQAGgGAOgIQgDgHAAgJIgCgiIAKAAQAGABgFADIABAZQABAKADAHQANgGAYgHIAFANQgvAIgQAQQgGAGAAAGQAAAFAEADQADAEALAAIAwAAIAAALg");
	this.shape_1104.setTransform(297.075,364.575);

	this.shape_1105 = new cjs.Shape();
	this.shape_1105.graphics.f("#FFFFFF").s().p("AgRAwQgGgHAAgJQAAgHAFgEQAEgFAHAAQAIAAAHAGQAGAHADAPQAIgBAGgFQAGgGAAgKQAAgLgHgHQgGgGgOAAQgQAAgKAGQgIAGgOAPIgIgHQAkgjASgZIghAEIgDgMQAZAAASgDIAEgCIAGAGQAGAFgJABIgdAiQAKgCAHAAQAUAAAIAJQAKAJgBAOQABAPgJAHQgMAMgSAAQgRAAgJgHgAgLAaQgDADAAAEQAAAEAEAEQAGAFAGAAIAFAAQgCgNgEgFQgCgDgFgBQgDAAgCACg");
	this.shape_1105.setTransform(286.15,364.75);

	this.shape_1106 = new cjs.Shape();
	this.shape_1106.graphics.f("#FFFFFF").s().p("AgMA7QgUAAgIgIQgGgGAAgKQAAgIAGgFQAIgJAbAAQAIAAAJACIgMgPQgXADgdAAIgBgKQAaABAXgDIgGgMQgTABgUAAIgBgKQAVABAQgCIgEgVIAMAAQAFABgFADIADAPQAMgBAOgEIADALIgbAEQACAGAEAHQAQgDAQgEIAEAKIgfAGQAIAJAMAJIgIAJQgTgEgJAAQgVAAgGAGQgDADAAAFQAAAFADADQAEAEATAAIAeAAIgDALgAAVgoIAFgHIAVAOIgFAIQgLgJgKgGgAAcgzIAFgHQALAHAKAIIgFAGQgLgJgKgFg");
	this.shape_1106.setTransform(275.025,364.425);

	this.shape_1107 = new cjs.Shape();
	this.shape_1107.graphics.f("#FFFFFF").s().p("AgXAzQAYgOAAgRQgFADgGAAQgJABgFgFQgGgGAAgIQAAgHAGgGQAGgGAKAAQAGAAAEABIAAgLIg3AEIgCgLIA5gCIAAgYIAJAAQAGABgFADIAAAUIAsgEIAAALIgsACIAAATQACAJAAAKQAAAagcASgAgRgCQgDACAAAFQAAAFADACQACADAGAAQAGAAADgEQACgDAAgEQAAgEgCgDQgCgCgFgBQgGABgEADg");
	this.shape_1107.setTransform(262.575,364.8);

	this.shape_1108 = new cjs.Shape();
	this.shape_1108.graphics.f("#FFFFFF").s().p("AgGA4QgUAAgIgIQgGgGAAgKQAAgIAGgFQAIgJAaAAIASACIgMgOQgXACgdAAIgBgKQAaABAWgDIgFgMQgTABgUAAIgBgKQAVAAAQgBIgEgVIALAAQAFABgFADIADAPQANgBAOgEIADALIgbAEQACAGAEAHQAQgDAQgEIAEAKIgfAGQAIAJAMAJIgIAJQgTgEgKAAQgUAAgGAGQgDADAAAFQAAAFADADQAEAEATAAIAeAAIgDALg");
	this.shape_1108.setTransform(250.975,364.625);

	this.shape_1109 = new cjs.Shape();
	this.shape_1109.graphics.f("#FFFFFF").s().p("AgvAyQgEgFAAgHQAAgPAJgJQAHgHALgFIAAgVIgYABIgCgKQAMAAAOgBIAAgaIAKAAQAEABgEADIAAAUQALgCAIgEIACALQgIADgNACIAAAUQANgEAHAAQAWAAALAKQAIAJAAAMQAAAMgGAGQgIAIgLAAQgLAAgGgGQgEgFgDgFIAIgHQACAFAFAEQADAEAGAAQAGAAAFgFQAEgDAAgIQgBgIgGgHQgHgHgPAAQgKAAgMAEIAAAbQgBAKgFAFQgGAGgIAAQgGAAgHgGgAgjAVQgGAGAAAKQAAAFABACQADACAEAAQAIAAABgOIAAgUIgLAJgAATghIAIgJQAQALAJAKIgIAIQgMgMgNgIg");
	this.shape_1109.setTransform(239.5,364.775);

	this.shape_1110 = new cjs.Shape();
	this.shape_1110.graphics.f("#FFFFFF").s().p("AguAyQgGgFAAgHQAAgPAKgJQAHgHAKgFIAAgVIgXABIgCgKQALAAAOgBIAAgaIAKAAQAFABgFADIAAAUQAMgCAIgEIADALQgJADgOACIAAAUQAOgEAIAAQAVAAAKAKQAJAJAAAMQAAAMgGAGQgIAIgLAAQgLAAgFgGQgGgFgBgFIAIgHQACAFADAEQAEAEAGAAQAHAAAEgFQADgDAAgIQABgIgIgHQgGgHgPAAQgKAAgNAEIAAAbQABAKgGAFQgGAGgIAAQgHAAgFgGgAgjAVQgGAGgBAKQAAAFACACQADACADAAQAKAAgBgOIAAgUIgKAJgAATghIAIgJQAQALAKAKIgJAIQgMgMgNgIg");
	this.shape_1110.setTransform(227.2,364.775);

	this.shape_1111 = new cjs.Shape();
	this.shape_1111.graphics.f("#FFFFFF").s().p("AgLAvQAhgQAAggQAAgjgCgTIAKAAQAGABgFAEQABAQAAAhQAAAlgjAUgAgcAPQgEgEAAgZQAAgVACgQIALAAQAEABgEACQgCAMAAAWQAAAUACAAIAEgCQADgCAIgLIAHAIQgIAKgHAFQgEAEgGAAQgDAAgDgDg");
	this.shape_1111.setTransform(216.0136,364.95);

	this.shape_1112 = new cjs.Shape();
	this.shape_1112.graphics.f("#FFFFFF").s().p("AgiAxQgFgFAAgHQAAgIAFgFQAHgHANABIANAAIAAgQIgmABIAAgJIAmgBIAAgRIgwABIAAgKIAwgCIAAgTIAIAAQAGABgFACIAAAPIAqgCIAAALIgqACIAAASIAhgBIAAAJIghABIAAASQAVAFAUAKIgGALQgSgMgRgFQAAAOgGAGQgFAHgOAAQgLgBgGgGgAgbAeQgCAEAAAEQAAADACACQAEADAHABQAGAAAFgFQAEgEAAgKIgMgBQgKAAgEADg");
	this.shape_1112.setTransform(205.325,364.7);

	this.shape_1113 = new cjs.Shape();
	this.shape_1113.graphics.f("#FFFFFF").s().p("AAGAvQAVgCAHgHQAFgFAAgLQAAgLgFgFQgHgGgMgBQgIAZgJALIACAHIgIAHIgDgGQgNALgJAAQgGAAgGgFQgFgFAAgKQAAgRAMgMQAHgGAHgEIABgTIgVABIgCgMIAYAAIABgWIAKAAQAFABgEADIgBARQAXgBARgDIACALQgVADgWABIgBAQQAHgDAMAAIABgIIAKABQAFABgEADIgBAEQAQABAJAJQAJAJAAAPQAAAOgIAJQgJAJgWADgAgfAMQgJAJAAAPQAAAEADADIAEABQAHAAAKgKQgFgPgBgOQgEACgFAFgAgMAAQABANAEAMQAHgLAEgQQgIAAgIACg");
	this.shape_1113.setTransform(193.475,364.775);

	this.instance_96 = new lib.橙作品１号の紙あけ();
	this.instance_96.setTransform(273.25,203.5,0.654,0.654,0,0,0,103.2,176);

	this.instance_97 = new lib.紫作品１号の紙だけ();
	this.instance_97.setTransform(103.8,203.5,0.654,0.654,0,0,0,103,176);

	this.instance_98 = new lib.緑作品１号の紙だけ();
	this.instance_98.setTransform(275.8,285.05,0.4509,0.4509,0,0,0,103.2,176);

	this.instance_99 = new lib.八つ切り半分サイズ();
	this.instance_99.setTransform(520.15,308.8,1.2406,1.2406,-23.463,0,0,136.8,195.1);
	this.instance_99._off = true;

	this.instance_100 = new lib.後の紙水色ひだり();
	this.instance_100.setTransform(101.65,227.85,1,1,0,0,0,42.2,121.8);

	this.shape_1114 = new cjs.Shape();
	this.shape_1114.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],5.7,-60.5,0,5.7,-60.5,371.2).s().p("Amby/INCBAMgAKAjzItDBMg");
	this.shape_1114.setTransform(102.725,219.625);

	this.shape_1115 = new cjs.Shape();
	this.shape_1115.graphics.rf(["#0BFFEA","#00A6F7","#008EFA","#0031F7"],[0.004,0.702,0.855,0.988],5.2,-61.5,0,5.2,-61.5,371.2).s().p("Amq0ZINWCGMgAKAjfItNDOg");
	this.shape_1115.setTransform(103.225,220.625);

	this.instance_101 = new lib.青作品２号の紙だけ反転用１();
	this.instance_101.setTransform(174.35,220.1,0.701,0.8811,0,0,0,0.5,176.2);

	this.instance_102 = new lib.青作品２号の紙だけ反転用２();
	this.instance_102.setTransform(174.4,220.1,0.5079,0.8811,0,0,1.4876,0.5,176.2);

	this.instance_103 = new lib.青作品２号の紙だけ反転用２５();
	this.instance_103.setTransform(174.45,220.1,0.1216,0.8811,0,0,4.4687,0.8,176.4);

	this.instance_104 = new lib.青作品２号の紙だけ反転用３();
	this.instance_104.setTransform(174.4,219.95,0.1365,0.8811,0,0,-152.4208,0.4,176);

	this.instance_105 = new lib.青作品２号の紙だけ反転用４();
	this.instance_105.setTransform(174.55,220.05,0.277,0.8811,0,0,168.1378,0.4,176);

	this.instance_106 = new lib.青作品２号の紙だけ反転用４５();
	this.instance_106.setTransform(174.55,220,0.4167,0.8811,0,0,175.3555,0.4,176);

	this.instance_107 = new lib.青作品2号の紙だけ反転用４５();
	this.instance_107.setTransform(116.55,221.7,1,1,0,0,0,58.1,158.8);

	this.instance_108 = new lib.青作品２号の紙だけ反転用５();
	this.instance_108.setTransform(174.65,220.15,0.7253,0.8811,0,0,178.7969,0.3,176.1);

	this.instance_109 = new lib.青作品２号の紙だけ反転完了();
	this.instance_109.setTransform(174.65,220.15,0.7253,0.8811,0,0,178.7969,0.3,176.1);

	this.instance_110 = new lib.青作品２号の紙だけ反転おさえつけ完了();
	this.instance_110.setTransform(174.65,220.15,0.7253,0.8811,0,0,178.7969,0.3,176.1);
	this.instance_110._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_64}]},12).to({state:[{t:this.instance_64}]},9).to({state:[]},1).to({state:[{t:this.instance_65}]},1).to({state:[{t:this.instance_65}]},5).to({state:[{t:this.instance_65}]},2).to({state:[{t:this.instance_66}]},2).to({state:[{t:this.instance_67}]},1).to({state:[{t:this.instance_67}]},1).to({state:[{t:this.instance_65}]},1).to({state:[{t:this.instance_65}]},3).to({state:[{t:this.instance_65}]},3).to({state:[{t:this.instance_65}]},1).to({state:[{t:this.instance_65}]},8).to({state:[]},1).to({state:[{t:this.instance_68}]},7).to({state:[{t:this.instance_68}]},6).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},3).to({state:[{t:this.instance_68}]},2).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_68}]},7).to({state:[{t:this.instance_68}]},1).to({state:[{t:this.instance_69,p:{y:339.55}}]},1).to({state:[{t:this.instance_70}]},15).to({state:[{t:this.instance_70}]},1).to({state:[{t:this.instance_70}]},10).to({state:[{t:this.instance_71}]},6).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_71}]},5).to({state:[{t:this.instance_71}]},3).to({state:[{t:this.instance_71}]},3).to({state:[{t:this.instance_71}]},3).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_71}]},1).to({state:[{t:this.instance_69,p:{y:336.55}}]},2).to({state:[{t:this.instance_75,p:{x:285.15,y:156.85}},{t:this.instance_74,p:{x:285.15,y:259.1}},{t:this.instance_73,p:{x:285.15,y:222.05}},{t:this.instance_72,p:{x:285.15,y:189.8}}]},1).to({state:[{t:this.instance_75,p:{x:416,y:160.45}},{t:this.instance_74,p:{x:416,y:262.7}},{t:this.instance_73,p:{x:416,y:225.65}},{t:this.instance_72,p:{x:416,y:193.4}}]},1).to({state:[{t:this.instance_76}]},1).to({state:[{t:this.instance_77}]},1).to({state:[{t:this.instance_78}]},1).to({state:[{t:this.instance_79,p:{regX:101.4,scaleX:1,scaleY:1,x:267.7,y:217.65}}]},1).to({state:[{t:this.shape_1096},{t:this.instance_80}]},1).to({state:[{t:this.instance_81}]},1).to({state:[{t:this.instance_82}]},1).to({state:[{t:this.instance_83}]},1).to({state:[{t:this.instance_84}]},1).to({state:[{t:this.instance_85,p:{regX:101.4,scaleX:1,scaleY:1,x:267.7,y:217.65}}]},1).to({state:[{t:this.instance_86}]},1).to({state:[{t:this.instance_87}]},1).to({state:[{t:this.instance_88,p:{regX:101.4,scaleX:1,scaleY:1,x:267.7,y:217.65}}]},1).to({state:[{t:this.instance_89}]},1).to({state:[{t:this.instance_90}]},1).to({state:[{t:this.instance_91,p:{regX:101.4,scaleX:1,scaleY:1,x:267.7,y:217.65}}]},1).to({state:[{t:this.instance_92}]},1).to({state:[{t:this.instance_93}]},1).to({state:[{t:this.instance_94,p:{regX:101.4,scaleX:1,scaleY:1,x:267.7,y:217.65}}]},1).to({state:[{t:this.instance_79,p:{regX:101.5,scaleX:0.8145,scaleY:0.8145,x:391.75,y:218.65}},{t:this.instance_95,p:{regX:103.1,regY:179.5,scaleX:0.8391,scaleY:0.8391,x:155.5,y:220}}]},1).to({state:[{t:this.instance_97,p:{regX:103,scaleX:0.654,scaleY:0.654,x:103.8,y:203.5}},{t:this.instance_96,p:{scaleX:0.654,scaleY:0.654,x:273.25,y:203.5}},{t:this.instance_94,p:{regX:103.2,scaleX:0.654,scaleY:0.654,x:447.8,y:203.5}},{t:this.shape_1113},{t:this.shape_1112},{t:this.shape_1111},{t:this.shape_1110},{t:this.shape_1109},{t:this.shape_1108},{t:this.shape_1107},{t:this.shape_1106},{t:this.shape_1105},{t:this.shape_1104},{t:this.shape_1103},{t:this.shape_1102},{t:this.shape_1101},{t:this.shape_1100},{t:this.shape_1099},{t:this.shape_1098},{t:this.shape_1097}]},1).to({state:[{t:this.instance_91,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:62.45,y:115.05}},{t:this.instance_88,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:168.7,y:115.05}},{t:this.instance_97,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:275.8,y:115.05}},{t:this.instance_79,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:381.2,y:115.05}},{t:this.instance_82},{t:this.instance_95,p:{regX:103.2,regY:176,scaleX:0.4509,scaleY:0.4509,x:62.45,y:285.05}},{t:this.instance_94,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:168.7,y:285.05}},{t:this.instance_98},{t:this.instance_85,p:{regX:103.2,scaleX:0.4509,scaleY:0.4509,x:381.2,y:285.05}},{t:this.instance_96,p:{scaleX:0.4509,scaleY:0.4509,x:489.15,y:285.05}}]},1).to({state:[{t:this.instance_82}]},1).to({state:[{t:this.instance_99}]},1).to({state:[{t:this.instance_99}]},7).to({state:[{t:this.instance_100}]},1).to({state:[{t:this.shape_1114}]},32).to({state:[{t:this.shape_1115}]},1).to({state:[{t:this.instance_82}]},2).to({state:[{t:this.instance_82}]},1).to({state:[{t:this.instance_82}]},16).to({state:[{t:this.instance_82}]},2).to({state:[{t:this.instance_82}]},1).to({state:[{t:this.instance_82}]},1).to({state:[{t:this.instance_101}]},1).to({state:[{t:this.instance_102}]},1).to({state:[{t:this.instance_103}]},1).to({state:[{t:this.instance_104}]},1).to({state:[{t:this.instance_105}]},1).to({state:[{t:this.instance_106}]},1).to({state:[{t:this.instance_107}]},1).to({state:[{t:this.instance_108}]},1).to({state:[{t:this.instance_109}]},1).to({state:[{t:this.instance_110}]},1).to({state:[{t:this.instance_110}]},62).to({state:[{t:this.instance_110}]},1).to({state:[{t:this.instance_110}]},6).to({state:[{t:this.instance_110}]},1).to({state:[]},2).wait(120));
	this.timeline.addTween(cjs.Tween.get(this.instance_65).wait(23).to({_off:false},0).to({x:358.6},5).wait(2).to({x:359.6},0).to({_off:true,scaleX:0.6794,skewY:-28.3245,y:229.2},2).wait(2).to({_off:false,regX:1.1,regY:123,scaleX:0.7139,skewY:-97.5127,x:360.45},1).to({regX:0.6,regY:122.8,scaleX:1.0047,skewY:-180,x:360.5,y:229.25},3).to({scaleX:0.896,skewY:-165.6831},3).wait(1).to({x:279.5},8).to({_off:true},1).wait(379));
	this.timeline.addTween(cjs.Tween.get(this.instance_66).wait(30).to({_off:false},2).to({_off:true,regX:0.7,regY:122.7,scaleX:0.5205,skewY:-42.567},1).wait(397));
	this.timeline.addTween(cjs.Tween.get(this.instance_67).wait(32).to({_off:false},1).wait(1).to({scaleX:0.6166,skewY:-70.1767,x:360.5},0).to({_off:true,regX:1.1,regY:123,scaleX:0.7139,skewY:-97.5127,x:360.45},1).wait(395));
	this.timeline.addTween(cjs.Tween.get(this.instance_68).wait(58).to({_off:false},0).to({regX:85.1,regY:121.4,scaleX:0.8627,scaleY:1.0638,skewY:-180.0861,x:215.95,y:216.7},6).to({regX:85,scaleX:1.1029,scaleY:1.0782,skewY:-182.7701,x:200.35,y:213.65},1).to({regX:84.9,regY:121.7,scaleX:1.3433,scaleY:1.0926,skewY:-185.5668,x:184.65,y:210.4},1).wait(1).to({regY:121.5,scaleX:0.9483,skewY:-192.6093,x:184.7,y:210.35},0).to({regX:84.8,scaleX:0.5856,skewY:-229.2761,x:185.7,y:210.4},1).to({regX:84.7,scaleX:0.5779,skewY:-310.5959,x:186.6,y:210.35},1).to({scaleX:1.3762,skewY:-358.4568,y:210.4},3).to({regX:84.9,regY:121.7,scaleX:1.3383,skewY:-362.4964,x:186.65},2).wait(1).to({regX:-2.6,regY:-0.3,x:69.65,y:82.2},0).to({regY:-0.4,scaleX:2.3967,scaleY:1.9973,skewY:-362.4966,x:155.6,y:107.6},7).wait(1).to({regX:85.6,regY:122.4,scaleX:2.4478,scaleY:1.9984,skewY:-362.4963,x:368.45,y:339.55},0).to({_off:true},1).wait(346));
	this.timeline.addTween(cjs.Tween.get(this.instance_70).wait(99).to({_off:false},0).wait(1).to({rotation:142.7648,x:236.6,y:412.5},10).to({_off:true},6).wait(314));
	this.timeline.addTween(cjs.Tween.get(this.instance_71).wait(116).to({_off:false},0).wait(1).to({y:199.05},0).to({scaleY:1.0185,skewX:10.9293,y:198.8},5).to({scaleY:1.0084,skewX:-7.3874},3).to({scaleY:1.0111,skewX:8.4731},3).to({scaleY:1.0058,skewX:-6.14},3).wait(1).to({scaleY:1.0089,skewX:7.6212},0).to({regX:115.9,scaleY:0.9716,skewX:46.3885,x:268.05,y:199.05},1).to({regX:116.8,regY:109.7,scaleY:0.9342,skewX:85.1579,x:267.9,y:200},1).to({scaleY:0.8969,skewX:123.9245,x:268.9,y:198.1},1).to({regX:115.8,regY:108.8,scaleY:0.8596,skewX:162.6943,x:267.5,y:198.7},1).to({_off:true},2).wait(292));
	this.timeline.addTween(cjs.Tween.get(this.instance_82).wait(147).to({_off:false},0).to({_off:true},1).wait(14).to({_off:false,regX:103.2,scaleX:0.4509,scaleY:0.4509,x:489.15,y:115.05},0).wait(1).to({regX:103.1,scaleX:0.6333,scaleY:0.6333,x:260.85,y:257.85},0).to({_off:true},1).wait(43).to({_off:false,regX:101.5,regY:176.1,scaleX:0.8811,scaleY:0.8811,x:393.35,y:220},0).wait(1).to({x:263.3},16).wait(2).to({x:263.35},0).wait(2).to({_off:true},1).wait(201));
	this.timeline.addTween(cjs.Tween.get(this.instance_99).wait(164).to({_off:false},0).to({regY:195,scaleX:1.2333,rotation:0.2558,x:227.15,y:348.7},7).to({_off:true},1).wait(258));
	this.timeline.addTween(cjs.Tween.get(this.instance_110).wait(238).to({_off:false},0).wait(63).to({x:250.9},6).wait(1).to({regX:-23.2,regY:172.6,x:267.9,y:216.75},0).to({_off:true},2).wait(120));

	// Ｌ４
	this.instance_111 = new lib.後紙あおの白();
	this.instance_111.setTransform(278.95,217.15,0.7946,0.7946,0,0,0,100.5,153.9);
	this.instance_111._off = true;

	this.instance_112 = new lib.白画用紙ひだり();
	this.instance_112.setTransform(543.65,227.85,1,1,0,0,0,42.2,121.8);
	this.instance_112._off = true;

	this.instance_113 = new lib.白画用紙ひだり15();
	this.instance_113.setTransform(317.65,227.85,1,1,0,0,0,42.2,121.8);

	this.instance_114 = new lib.白画用紙ひだり２();
	this.instance_114.setTransform(317.65,227.85,1,1,0,0,0,42.2,121.8);

	this.instance_115 = new lib.白画用紙ひだり３();
	this.instance_115.setTransform(317.65,227.85,1,1,0,0,0,42.2,121.8);
	this.instance_115._off = true;

	this.instance_116 = new lib.白い紙を切って開くムービー();
	this.instance_116.setTransform(237.25,219.05,1,1,0,0,0,42.8,131.2);

	this.instance_117 = new lib.青作品２号の紙だけそっくりさん();
	this.instance_117.setTransform(237.25,219.05,1,1,0,0,0,42.8,131.2);

	this.instance_118 = new lib.白画用紙説明用１();
	this.instance_118.setTransform(240.65,103.75,0.8345,1.0115,0,0,0.9607,42.1,-1.8);
	this.instance_118._off = true;

	this.instance_119 = new lib.説明４下();
	this.instance_119.setTransform(259.1,391.6,1,1,0,0,0,107,198.6);

	this.instance_120 = new lib.白画用紙説明用２();
	this.instance_120.setTransform(368.45,336,2.5444,2.0038,0,0,-1.4471,85.6,122.4);

	this.shape_1116 = new cjs.Shape();
	this.shape_1116.graphics.f().s("#FF3366").ss(3,1,1).p("ALKh7Qhiguh6hDQhqg6gtgSQiJg7kFAAQkRAAinA2Qh9AphdBUIAAAIQAagJB3gQQB8gRAvAAQBZAADbBZQDOBVBcBBQBUA8BzCCQA8BFBUBk");
	this.shape_1116.setTransform(441.8,183.475);

	this.shape_1117 = new cjs.Shape();
	this.shape_1117.graphics.f().s("#FF0066").ss(3,1,1).p("AHqhFQimi0h0hdQhzhdhugnQhhgjiLgHQg1gDkCAAQgzAAgpgVQgfgQggghIgKAAQBCBJCQA+QAwAUDoBSQC0A+BhA4QCKBOBABrAKUFyIiMAAQhFAXhPArQhTAwgpAVQh0A6iMgGQAfAFAoAIQBhAUBBAAQCTAABmgYQDCguA+gKAgIItQgigCglgF");
	this.shape_1117.setTransform(358.85,151);

	this.shape_1118 = new cjs.Shape();
	this.shape_1118.graphics.f().s("#FF3366").ss(3,1,1).p("ALKh7Qhiguh6hDQhqg6gtgSQiJg7kFAAQkRAAinA2Qh9AphdBUIAAAIQAagJB3gQQB8gRAvAAQBZAADbBZQDOBVBcBBQAUAOAWASQBFA6BYBkQA8BFBUBk");
	this.shape_1118.setTransform(399.8,183.475);

	this.shape_1119 = new cjs.Shape();
	this.shape_1119.graphics.f().s("#FF0066").ss(3,1,1).p("AJYrJQAmBMByArQBXAgBvAJIAAAKAJYq1QiYgziIhFQiLhNg8ghQhmg4hOgXQhogfiFAAQi5AAAAClQAABECKBQQBWAxDoBhQD2BnBnA3QCxBeA5BZAHrJkQANhZgkhKQgbgzhEhEQhShRgXggQgwhFAAhNQAAg5AUgIQAIgDAUABQAiACAIAAQCQAAB1DCQAjA7AnBaQAmBWAHALQAaAqAeBDQAbA9AbAoQANATBTAcQBUAdAKAOAAaLaQgMAEgDACQgEADgQARQiIAiiEAaQjOAohqAAQiaAAhqgoQiMg1AAhrQAAgjAKgZQAMgeAXAAQBDAAA5APQA4APBaAAQBfAABBgWQAsgPB5g1IBFAAQgqgYgvgQQhlgjgvgmQg+gzAAhMQAAg1AoglQArgoBIAAQBsAACeBLQCeBMB4BtQBnBdC+BXQAjARArATQAEACAFACIAKAAAkNH6IgLAAQAgATAeAXQCLBvAKAHQAzAjAsAdQAGgCAIgCAImOyQh0ARi/hlQhNgoiMhcAH0JoIgKAAQAAgCABgCAKUKkICWAAQAIAIANAGQAPAGAOAAAKUKuQhZgmhHggAIIO6QAhALBIAdQBHAeAiAK");
	this.shape_1119.setTransform(442.85,211.425);

	this.shape_1120 = new cjs.Shape();
	this.shape_1120.graphics.f().s("#FF0099").ss(3,1,1).p("Aq8GsIAWAHIVjGcAqjtOIVHGK");
	this.shape_1120.setTransform(467.725,210.425);

	this.shape_1121 = new cjs.Shape();
	this.shape_1121.graphics.f().s("#FFFF00").ss(3,1,1).p("AAkpNIJNkdIi6F9IgEAJAqYmAIAEgHIADgEIFXolIgUGGIGjmaIgxF3IgBAFAAkpNIgLAFAhKLLIgylAIE/gKIAAFeAnkGfIBaFeAqiN/IhulAAsaIrIEsiMAHHM4IAylnIEiAoIhhG+IgDAO");
	this.shape_1121.setTransform(464.45,163.5);

	this.shape_1122 = new cjs.Shape();
	this.shape_1122.graphics.f().s("#FF3366").ss(3,1,1).p("ALKoSQhhguh7hDQhCgkgqgVQgZgMgSgHQiJg7kFAAQkRAAinA2Qh7AohdBSQgBABgBACIAAACIAAAGALKMLQghgQglgSQhGgjhQgsQg2gdgmgUQglgSgWgJQiJg7kFAAQkRAAinA2QhzAmhYBKQgIAGgHAHIAAAI");
	this.shape_1122.setTransform(469.8,184.175);

	this.shape_1123 = new cjs.Shape();
	this.shape_1123.graphics.f().s("#FF0099").ss(3,1,1).p("AH5kQQhRh2iYg0QiZg0jQAAQjSABiVCmQiWCmAUDPQAVDQB/B5QB+B4DQAGQDPAFBEhvQA0hVAAikQAAibhVhcQhPhVh2AAQhrAAguAiQgzAnAABiQAABBAaAdQAXAaAsAAQAcAAAxgWQApgTALgMIAIAAQglBKgMAVQgRAigJAJQgLAJgUABQgggCgcAAQhyAAgthEQgig0AAhvQAAhvB4hLQBwhGCQAAQDDAAB5CbQBnCDAACdQAADhiaB/QiFBvi8AAQkyAAi4jWQhQhdgrh4QgohzAAh3QAAkLDNigQDNigENARQEMARB0A+QB0A9AHADQA3AUA9AAQAfAAAggNQAYgKAdgCQAIgBAJAAQgEAAgEAFQgEAEgFgI");
	this.shape_1123.setTransform(472.9625,134.6934);

	this.shape_1124 = new cjs.Shape();
	this.shape_1124.graphics.f().s("#FF0066").ss(3,1,1).p("AAAngQAyhSApgiQAEgDADgCQBMg3CNAAQCcAABtBNQCRBoAADZQAAC6hWB3QhVB5jnCNQh2BJg5A1QgjAhgWAjQgJAOgHAQQgHAQhEBoQhDhogHgQQgHgQgJgOQgWgjgjghQg5g1h2hJQjniNhVh5QhWh3AAi6QAAjZCRhoQBthNCcAAQCNAABMA3QADACAEADQAqAiAwBSgAACncQgBgCgBgCQAAACgBACAgCKRQACgDAAgBQABABACAD");
	this.shape_1124.setTransform(447.675,151.15);

	this.instance_121 = new lib.後紙あおの白おさえつけ完了();
	this.instance_121.setTransform(174.85,222.05,0.8851,0.8811,0,0,0,0.5,154);
	this.instance_121._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_111}]},12).to({state:[{t:this.instance_111}]},8).to({state:[{t:this.instance_111}]},1).to({state:[]},1).to({state:[{t:this.instance_112}]},1).to({state:[{t:this.instance_112}]},5).to({state:[{t:this.instance_113}]},3).to({state:[{t:this.instance_114}]},3).to({state:[{t:this.instance_115}]},3).to({state:[{t:this.instance_115}]},5).to({state:[{t:this.instance_115}]},8).to({state:[{t:this.instance_116}]},1).to({state:[{t:this.instance_117}]},1).to({state:[{t:this.instance_117}]},1).to({state:[{t:this.instance_118}]},5).to({state:[{t:this.instance_118}]},6).to({state:[{t:this.instance_118}]},1).to({state:[{t:this.instance_118}]},1).to({state:[{t:this.instance_118}]},1).to({state:[{t:this.instance_118}]},5).to({state:[{t:this.instance_118}]},2).to({state:[{t:this.instance_118}]},1).to({state:[{t:this.instance_118}]},7).to({state:[{t:this.instance_118}]},1).to({state:[]},1).to({state:[{t:this.instance_119}]},32).to({state:[{t:this.instance_120}]},22).to({state:[]},1).to({state:[{t:this.shape_1116,p:{x:441.8}}]},3).to({state:[{t:this.shape_1116,p:{x:441.8}}]},1).to({state:[]},1).to({state:[{t:this.shape_1116,p:{x:399.8}}]},1).to({state:[{t:this.shape_1118},{t:this.shape_1117}]},1).to({state:[]},1).to({state:[{t:this.shape_1119}]},1).to({state:[]},2).to({state:[{t:this.shape_1122},{t:this.shape_1121},{t:this.shape_1120}]},1).to({state:[]},2).to({state:[{t:this.shape_1123}]},1).to({state:[]},2).to({state:[{t:this.shape_1124}]},1).to({state:[]},2).to({state:[{t:this.instance_111}]},47).to({state:[{t:this.instance_111}]},1).to({state:[{t:this.instance_111}]},1).to({state:[{t:this.instance_111}]},16).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},1).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},8).to({state:[{t:this.instance_121}]},1).to({state:[{t:this.instance_121}]},62).to({state:[{t:this.instance_121}]},1).to({state:[{t:this.instance_121}]},6).to({state:[{t:this.instance_121}]},1).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},11).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},1).to({state:[{t:this.instance_111}]},2).to({state:[{t:this.instance_111}]},3).to({state:[{t:this.instance_111}]},5).to({state:[]},1).wait(93));
	this.timeline.addTween(cjs.Tween.get(this.instance_111).wait(12).to({_off:false},0).to({x:418.95},8).wait(1).to({_off:true},1).wait(184).to({_off:false,regY:154,scaleX:0.8811,scaleY:0.8811,x:142.95,y:222.05},0).wait(2).to({x:262.8},16).wait(2).to({regX:0.5,scaleX:0.8851,x:174.85},0).wait(11).to({_off:true},1).wait(72).to({_off:false,x:264.85},0).wait(11).to({regY:153.9,scaleX:0.8865,skewY:3.2276,y:221.9},0).to({regX:0.6,regY:154,scaleX:0.9699,skewY:0.3272,x:264.95,y:222.05},2).to({regX:0.7,scaleX:0.7961,skewY:-3.657,x:265},2).to({scaleX:0.7948,skewY:-1.5522,x:275,y:222.1},1).to({scaleX:0.7945,skewY:0.2883,y:222.05},2).to({regX:0.5,scaleX:0.8851,skewY:0,x:274.85},3).to({regY:153.9,scaleX:0.8849,skewY:0.0879,x:174.9,y:222},5).to({_off:true},1).wait(93));
	this.timeline.addTween(cjs.Tween.get(this.instance_112).wait(23).to({_off:false},0).to({x:317.65},5).to({_off:true},3).wait(399));
	this.timeline.addTween(cjs.Tween.get(this.instance_115).wait(37).to({_off:false},0).wait(5).to({x:236.65},8).to({_off:true},1).wait(379));
	this.timeline.addTween(cjs.Tween.get(this.instance_118).wait(58).to({_off:false},0).to({scaleX:1.1918,scaleY:1.0655,skewY:0.8025,x:165.85,y:85.05},6).to({scaleX:1.2811,scaleY:1.0791,skewY:0.7828,x:146.7,y:79.85},1).to({regX:85.4,regY:122.5,scaleX:1.3706,scaleY:1.0926,skewY:0.9607,x:187.15,y:211.4},1).wait(1).to({scaleX:1.3705,skewY:0.8032,y:210.8},5).to({scaleX:1.3706,skewY:0.9607,y:210.55},2).wait(1).to({regX:-0.1,regY:0.8,x:69.95,y:75.6},0).to({regX:0,scaleX:2.5102,scaleY:1.9712,skewY:0.9606,x:153.1,y:94.15},7).wait(1).to({regX:42.2,regY:121.7,scaleX:2.5069,scaleY:1.9984,skewY:0.9605,x:259.3,y:335.05},0).to({_off:true},1).wait(346));
	this.timeline.addTween(cjs.Tween.get(this.instance_121).wait(238).to({_off:false},0).wait(63).to({x:251.1},6).wait(1).to({_off:true},2).wait(120));

	// Ｌ５
	this.instance_122 = new lib.テーブル暗い_1();
	this.instance_122.setTransform(284.9,322.45,1.0838,1.2212,0,0,0,345.9,-0.7);

	this.instance_123 = new lib.テーブル();
	this.instance_123.setTransform(284.9,322.45,1,1.2212,0,0,0,345.9,-0.7);

	this.instance_124 = new lib.切りとり２();
	this.instance_124.setTransform(187.7,193.4,2.654,2.1649,0,0,-1.0212,14.2,7.8);
	this.instance_124._off = true;

	this.instance_125 = new lib.色画用紙３枚();
	this.instance_125.setTransform(375.65,255.75,1,1,0,0,0,162.6,179.9);
	this.instance_125._off = true;

	this.instance_126 = new lib.青作品２号の紙だけ();
	this.instance_126.setTransform(613.35,220,0.8811,0.8811,0,0,0,101.5,176.1);
	this.instance_126._off = true;

	this.instance_127 = new lib.矢印();
	this.instance_127.setTransform(140.3,327.95,0.3181,0.5532,0,-79.735,100.2648,15,62);

	this.instance_128 = new lib.矢印();
	this.instance_128.setTransform(140.3,282.7,0.3181,0.5532,0,-79.735,100.2648,15,62);

	this.instance_129 = new lib.矢印();
	this.instance_129.setTransform(140.3,194.7,0.3181,0.5532,0,-79.735,100.2648,15,62);

	this.instance_130 = new lib.矢印();
	this.instance_130.setTransform(140.3,158.7,0.3181,0.5532,0,-79.735,100.2648,15,62);

	this.instance_131 = new lib.矢印();
	this.instance_131.setTransform(140.3,91.05,0.3181,0.5532,0,-79.735,100.2648,15,62);

	this.instance_132 = new lib.矢印();
	this.instance_132.setTransform(386.8,327.95,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_133 = new lib.矢印();
	this.instance_133.setTransform(386.8,282.7,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_134 = new lib.矢印();
	this.instance_134.setTransform(386.8,194.7,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_135 = new lib.矢印();
	this.instance_135.setTransform(386.8,158.7,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_136 = new lib.矢印();
	this.instance_136.setTransform(386.8,91.05,0.3181,0.5532,79.735,0,0,15,62);

	this.instance_137 = new lib.ライト１();
	this.instance_137.setTransform(310.7,317.6,1.4541,1.4541,0,0,0,33.8,17.4);

	this.instance_138 = new lib.ライト２();
	this.instance_138.setTransform(310.7,317.6,1.4541,1.4541,0,0,0,33.8,17.4);

	this.instance_139 = new lib.感動前();
	this.instance_139.setTransform(278.8,206.95,0.4638,0.4638,0,0,0,541.8,294.7);
	this.instance_139.alpha = 0;
	this.instance_139._off = true;

	this.instance_140 = new lib.感動();
	this.instance_140.setTransform(278.8,206.95,0.4638,0.4638,0,0,0,541.8,294.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_122}]},3).to({state:[{t:this.instance_123}]},8).to({state:[]},1).to({state:[{t:this.instance_124}]},72).to({state:[{t:this.instance_124}]},14).to({state:[]},1).to({state:[{t:this.instance_125}]},65).to({state:[{t:this.instance_125}]},7).to({state:[]},1).to({state:[{t:this.instance_126}]},32).to({state:[{t:this.instance_126}]},2).to({state:[]},1).to({state:[{t:this.instance_136},{t:this.instance_135},{t:this.instance_134},{t:this.instance_133},{t:this.instance_132},{t:this.instance_131},{t:this.instance_130},{t:this.instance_129},{t:this.instance_128},{t:this.instance_127}]},19).to({state:[]},1).to({state:[{t:this.instance_137}]},111).to({state:[{t:this.instance_138}]},13).to({state:[]},21).to({state:[{t:this.instance_139}]},9).to({state:[{t:this.instance_139}]},8).to({state:[{t:this.instance_140}]},40).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_124).wait(84).to({_off:false},0).to({x:-58.75,y:190.25},14).to({_off:true},1).wait(331));
	this.timeline.addTween(cjs.Tween.get(this.instance_125).wait(164).to({_off:false},0).to({x:705.65},7).to({_off:true},1).wait(258));
	this.timeline.addTween(cjs.Tween.get(this.instance_126).wait(204).to({_off:false},0).to({x:393.35},2).to({_off:true},1).wait(223));
	this.timeline.addTween(cjs.Tween.get(this.instance_139).wait(381).to({_off:false},0).to({alpha:1},8).to({_off:true},40).wait(1));

	// Ｌ７
	this.instance_141 = new lib.切りとり１();
	this.instance_141.setTransform(326.1,190.65,2.5921,1.9437,0,0,-0.8179,15.2,8.6);
	this.instance_141._off = true;

	this.instance_142 = new lib.テーブル暗い();
	this.instance_142.setTransform(268.3,352.75,1,1,0,0,0,346.9,34.1);

	this.instance_143 = new lib.テーブル２明るい();
	this.instance_143.setTransform(268.3,352.75,1,1,0,0,0,346.9,34.1);

	this.instance_144 = new lib.テーブル２();
	this.instance_144.setTransform(268.3,352.75,1,1,0,0,0,346.9,34.1);
	this.instance_144._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_141}]},84).to({state:[{t:this.instance_141}]},14).to({state:[]},1).to({state:[{t:this.instance_142}]},239).to({state:[{t:this.instance_143}]},13).to({state:[{t:this.instance_144}]},21).to({state:[{t:this.instance_144}]},1).to({state:[{t:this.instance_144}]},6).to({state:[]},50).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_141).wait(84).to({_off:false},0).to({x:606.95,y:182.35},14).to({_off:true},1).wait(331));
	this.timeline.addTween(cjs.Tween.get(this.instance_144).wait(372).to({_off:false},0).wait(1).to({regY:63.9,scaleX:1.553,y:382.55},0).to({scaleY:0.5855,y:382.5},6).to({_off:true},50).wait(1));

	// Ｌ８
	this.instance_145 = new lib.白画用紙説明用２();
	this.instance_145.setTransform(368.45,335.95,2.5443,2.0038,0,0,-1.4468,85.6,122.4);

	this.instance_146 = new lib.白画用紙説明用３下();
	this.instance_146.setTransform(368.45,335.95,2.5443,2.0038,0,0,-1.4468,85.6,122.4);

	this.instance_147 = new lib.暗室背景();
	this.instance_147.setTransform(256.55,78.5,1,1,0,0,0,578.5,273.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_145}]},84).to({state:[{t:this.instance_146}]},15).to({state:[]},17).to({state:[{t:this.instance_147}]},259).to({state:[]},54).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(1.6,-72,1043.6000000000001,666.7);
// library properties:
lib.properties = {
	id: 'B6471D3F49A30F449C1CE7EFF9FC874B',
	width: 550,
	height: 400,
	fps: 12,
	color: "#000000",
	opacity: 1.00,
	manifest: [
		{src:"images/ビットマップ2.png", id:"ビットマップ2"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['B6471D3F49A30F449C1CE7EFF9FC874B'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;