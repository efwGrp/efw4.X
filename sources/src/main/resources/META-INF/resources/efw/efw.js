/**** efw4.X Copyright 2025 efwGrp ****/
/**
 * efw framework client library
 * @author Chang Kejun
 */
///////////////////////////////////////////////////////////////////////////////
//The classes of the framework
///////////////////////////////////////////////////////////////////////////////
/**
 * The Efw class
 * Efw(eventId)<br>
 * Efw(eventId,manualParams)<br>
 * Efw(eventId,sever)<br>
 * Efw(eventId,manualParams,sever)<br>
 * Efw(eventId,wsMode)<br>
 * Efw(eventId,manualParams,wsMode)<br>
 * Efw(eventId,sever,wsMode)<br>
 * Efw(eventId,manualParams,sever,wsMode)<br>
 */
var Efw = function(eventId,manualParams,server,wsMode) {
	if(eventId!=undefined){
		var eventParams={"eventId":eventId,wsMode:false};
		if(typeof manualParams =="string") {
			eventParams.server=manualParams;
			if (typeof server=="boolean"){
				eventParams.wsMode=server;
			}
		}else if(typeof manualParams =="boolean") {
			eventParams.wsMode=manualParams;
		}else{
			eventParams.manualParams=manualParams;
			if (typeof server=="boolean"){
				eventParams.wsMode=server;
			}else{
				eventParams.server=server;
				if (typeof wsMode=="boolean"){
					eventParams.wsMode=wsMode;
				}
			}
		}
		return (new EfwClient()).fire(eventParams);
	}
};

Efw.prototype.baseurl = ".";
Efw.prototype.mode = "";
Efw.prototype.theme = "";
Efw.prototype.major = "";
Efw.prototype.dialog = null;
Efw.prototype.messages = null;
Efw.prototype.lang = "en"; 
Efw.prototype.isDownloading = false; 

/**
 * To get the type of the object.
 */
Efw.prototype._type = function(obj){
	return Object.prototype.toString.call(obj).slice(8, -1).toLowerCase();
};

// /////////////////////////////////////////////////////////////////////////////
// The initialization of system.
// /////////////////////////////////////////////////////////////////////////////
/**
 * efw is an instance of Efw.<br>
 * all using of framework base functions in your program should be started from
 * it.
 */
var efw = new Efw();
/**
 * Add events for input behaviors.
 */
$(function() {
	//--behavior---------------------------------------------------------------
	window.onhelp = efwClientInputBehavior.prototype.unDohelp;
	$(document).on("keydown",efwClientInputBehavior.prototype.DoShortcut);
	var strSelectors=":text,:password,:radio,:checkbox,select,textarea"
		+",[type='search']"
		+",[type='tel']"
		+",[type='url']"
		+",[type='email']"
		+",[type='datetime']"
		+",[type='date']"
		+",[type='month']"
		+",[type='week']"
		+",[type='time']"
		+",[type='datetime-local']"
		+",[type='number']"
		+",[type='file']"
		+",[type='SEARCH']"
		+",[type='TEL']"
		+",[type='URL']"
		+",[type='EMAIL']"
		+",[type='DATETIME']"
		+",[type='DATE']"
		+",[type='MONTH']"
		+",[type='WEEK']"
		+",[type='TIME']"
		+",[type='DATETIME-LOCAL']"
		+",[type='NUMBER']"
		+",[type='FILE']"
//color range hidden submit image reset button
	;
	$(document).on("focus",strSelectors,efwClientInputBehavior.prototype.DoFocus);
	$(document).on("blur",strSelectors,efwClientInputBehavior.prototype.DoBlur);
	$(document).on("focus","[data-format]",efwClientInputBehavior.prototype.DoFormatFocus);
	$(document).on("blur","[data-format]",efwClientInputBehavior.prototype.DoFormatBlur);
	//--loading----------------------------------------------------------------
	$("body").append("<div id='efw_loading'>"+
		"<svg id='efw_bzicon' fill='none' height='100' width='100' viewBox='0 0 500 500' xmlns:xlink='http://w3.org' xmlns='http://w3.org'><defs><clipPath id='clip-viewbox'><rect height='500' width='500' y='0' x='0' /></clipPath><linearGradient id='grad-meter' gradientUnits='userSpaceOnUse' spreadMethod='pad' x2='238' y2='0' x1='-238' y1='0'><stop offset='0%' stop-color='#f63c92' /><stop offset='50%' stop-color='#fa5965' /><stop offset='100%' stop-color='#ff7638' /></linearGradient><filter id='filter-luminance-white'><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0' type='matrix' /></filter><mask height='20000' width='20000' y='-10000' x='-10000' maskContentUnits='userSpaceOnUse' maskUnits='userSpaceOnUse' style='mask-type: alpha' mask-type='alpha' id='mask-disappear-effect'><g transform='matrix(1,0,0,1,-250,-250)'><g filter='url(#filter-luminance-white)' opacity='0'><animate repeatCount='1' attributeName='opacity' dur='7s' begin='2s' fill='freeze' values='0; 0; 1; 1' keyTimes='0; 0.6; 0.655556; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250) scale(1,1) translate(0,0)'><g stroke-dasharray='100 0' pathLength='100' id='mask-circle-stroke' transform='matrix(0.882,0,0,0.882,0,0)' stroke-linejoin='round' stroke-linecap='round' stroke-width='35' stroke='#ffffff'><path d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.930556; 1' values='100 0; 100 0; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.930556; 1' values='0; 0; 0' attributeName='stroke-dashoffset' /></g></g></g></g></mask><g id='group-meter-effects'><g transform='matrix(1,0,0,1,250,250)' opacity='0.25' visibility='visible' id='bg-ring-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='visible; hidden; hidden' keyTimes='0; 0.692; 1' attributeName='visibility' /><g stroke-dasharray='0 100' pathLength='100' id='bg-ring-stroke' transform='matrix(0.882,0,0,0.882,0,0)'><path stroke-linejoin='round' stroke-linecap='round' stroke-width='40' stroke='#bfbfbf' d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.1; 0.125; 0.163889; 0.930556; 1' values='0 100; 0 100; 31.048 68.952; 97.985 2.015; 100 0; 100 0; 100 0; 100 0; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.1; 0.125; 0.163889; 0.930556; 1' values='0; 0; 0; 0; 0; 0; 0; 0; 0' attributeName='stroke-dashoffset' /></g></g><g mask='url(#mask-disappear-effect)' transform='matrix(1,0,0,1,250,250)' visibility='hidden' id='gradient-ring-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; visible' keyTimes='0; 0.583; 1' attributeName='visibility' /><g id='gradient-ring-path-group'><path fill='url(#grad-meter)' d='M0,-202C53.956,-202,104.683,-180.989,142.836,-142.836C180.989,-104.683,202,-53.956,202,0C202,53.956,180.989,104.683,142.836,142.836C104.683,180.989,53.956,202,0,202C-53.956,202,-104.683,180.989,-142.836,142.836C-180.989,104.683,-202,53.956,-202,0C-202,-53.956,-180.989,-104.683,-142.836,-142.836C-104.683,-180.989,-53.956,-202,0,-202M0,-238C-131.444,-238,-238,-131.444,-238,0C-238,131.444,-131.444,238,0,238C131.444,238,238,131.444,238,0C238,-131.444,131.444,-238,0,-238C0,-238,0,-238,0,-238Z' /></g></g><g display='none' opacity='0' visibility='hidden' id='white-flash-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.583; 0.997; 1' attributeName='visibility' /><animate repeatCount='1' attributeName='opacity' dur='7s' begin='2s' fill='freeze' values='0; 0; 1; 1' keyTimes='0; 0.6; 0.655556; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250) scale(1,1) translate(0,0)'><g stroke-dasharray='100 0' pathLength='100' id='white-flash-stroke' transform='matrix(0.882,0,0,0.882,0,0)' stroke-linejoin='round' stroke-linecap='round' stroke-width='35' stroke='#ffffff'><path d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.930556; 1' values='100 0; 100 0; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.930556; 1' values='0; 0; 0' attributeName='stroke-dashoffset' /></g></g></g><g opacity='0' visibility='hidden' id='num-zero-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.833; 0.961; 1' attributeName='visibility' /><animate repeatCount='1' attributeName='opacity' dur='7s' begin='2s' fill='freeze' values='0; 0; 1; 1; 0; 0' keyTimes='0; 0.85; 0.891667; 0.933333; 0.975; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250)'><g transform='scale(0,0)'><animateTransform repeatCount='1' type='scale' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='0 0; 0 0; 1.1 1.1; 1.1 1.1' keyTimes='0; 0.85; 0.891667; 1' keySplines='0 0 1 1; 0.503 0 0.106 1; 0 0 1 1' fill='freeze' /><g transform='translate(-1738.859,256.885)'><g id='num-zero-path-group'><path fill='#ffffff' d='M1668.261,-256.431C1668.261,-256.431,1668.261,-256.885,1668.261,-256.885C1668.261,-302.967,1696.864,-339.061,1739.087,-339.061C1781.083,-339.061,1809.458,-303.421,1809.458,-257.339C1809.458,-257.339,1809.458,-256.885,1809.458,-256.885C1809.458,-210.803,1781.083,-174.709,1738.633,-174.709C1696.183,-174.709,1668.261,-210.349,1668.261,-256.431ZM1773.592,-256.431C1773.592,-256.431,1773.592,-256.885,1773.592,-256.885C1773.592,-285.715,1759.518,-307.507,1738.633,-307.507C1717.748,-307.507,1704.128,-286.396,1704.128,-257.339C1704.128,-257.339,1704.128,-256.885,1704.128,-256.885C1704.128,-227.828,1717.976,-206.263,1739.087,-206.263C1760.198,-206.263,1773.592,-227.601,1773.592,-256.431Z' /></g></g></g></g></g><g transform='matrix(1,0,0,1,250,250)' visibility='hidden' id='final-shrink-ring-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='visible; hidden; hidden' keyTimes='0; 0.994; 1' attributeName='visibility' /><g id='final-shrink-ring-stroke' transform='matrix(0.882,0,0,0.882,0,0)'><path stroke-dasharray='0 100' pathLength='100' d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' stroke-linejoin='round' stroke-linecap='round' stroke-width='40' stroke='#ffffff'><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.125; 0.163889; 0.85; 0.927778; 0.969444; 1' values='0 100; 0 100; 3 97; 8 92; 13 87; 17.667 82.333; 100 0; 100 0; 0 100; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.125; 0.163889; 0.85; 0.927778; 0.969444; 1' values='0; 0; 0; 0; 0; 0; 0; 0; 0; 0' attributeName='stroke-dashoffset' /></g></g></g></g></defs><g id='main-render-stage'><g transform='translate(250,250)'><g transform='scale(1,1)'><animateTransform repeatCount='1' type='scale' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1; 1.02 1.02; 1 1; 1 1' keyTimes='0; 0.086111; 0.1; 0.113889; 0.169444; 0.183333; 0.197222; 0.252777; 0.266666; 0.280555; 0.336111; 0.35; 0.363889; 0.419445; 0.433333; 0.447222; 0.502778; 0.516667; 0.530555; 0.586111; 0.6; 0.613889; 0.669444; 0.683333; 0.697222; 0.752778; 0.766667; 0.780556; 0.836111; 0.85; 0.863889; 0.919444; 0.933333; 0.947222; 1' keySplines='0 0 1 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0.333 0 0.667 1; 0 0 1 1' fill='freeze' /><g transform='translate(-250,-250)'><g clip-path='url(#clip-viewbox)'><g transform='matrix(1,0,0,1,250,250)' opacity='0.25' visibility='hidden' id='stage-bg-ring-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='visible; hidden; hidden' keyTimes='0; 0.714286; 1' attributeName='visibility' /><g stroke-dasharray='0 100' pathLength='100' transform='matrix(0.882,0,0,0.882,0,0)' id='stage-bg-ring-stroke'>"
		+"<path stroke-linejoin='round' stroke-linecap='round' stroke-width='40' stroke='#bfbfbf' d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1' keyTimes='0; 0.028571; 0.071429; 0.142857; 0.171429; 0.214286; 0.280952; 0.880952; 1' values='0 100; 0 100; 31.048 68.952; 97.985 2.015; 100 0; 100 0; 100 0; 100 0; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1; 0.503 0 0.106 1' keyTimes='0; 0.028571; 0.071429; 0.142857; 0.171429; 0.214286; 0.280952; 0.880952; 1' values='0; 0; 0; 0; 0; 0; 0; 0; 0' attributeName='stroke-dashoffset' /></g></g><g mask='url(#mask-disappear-effect)' transform='matrix(1,0,0,1,250,250)' visibility='hidden' id='stage-gradient-ring-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; visible' keyTimes='0; 0.714286; 1' attributeName='visibility' /><g id='stage-gradient-ring-path-group'><path fill='url(#grad-meter)' d='M0,-202C53.956,-202,104.683,-180.989,142.836,-142.836C180.989,-104.683,202,-53.956,202,0C202,53.956,180.989,104.683,142.836,142.836C104.683,180.989,53.956,202,0,202C-53.956,202,-104.683,180.989,-142.836,142.836C-180.989,104.683,-202,53.956,-202,0C-202,-53.956,-180.989,-104.683,-142.836,-142.836C-104.683,-180.989,-53.956,-202,0,-202M0,-238C-131.444,-238,-238,-131.444,-238,0C-238,131.444,-131.444,238,0,238C131.444,238,238,131.444,238,0C238,-131.444,131.444,-238,0,-238C0,-238,0,-238,0,-238Z' /></g></g><g display='none' opacity='0' visibility='hidden' id='stage-white-flash-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.714286; 0.994857; 1' attributeName='visibility' /><animate repeatCount='1' attributeName='opacity' dur='7s' begin='2s' fill='freeze' values='0; 0; 1; 1' keyTimes='0; 0.714286; 0.75; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250) scale(1,1) translate(0,0)'><g stroke-dasharray='100 0' pathLength='100' transform='matrix(0.882,0,0,0.882,0,0)' stroke-linejoin='round' stroke-linecap='round' stroke-width='35' stroke='#ffffff' id='stage-white-flash-stroke'><path d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.880952; 1' values='100 0; 100 0; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1' keyTimes='0; 0.880952; 1' values='0; 0; 0' attributeName='stroke-dashoffset' /></g></g></g><g transform='matrix(1.1,0,0,1.1,429.422,533.073)' visibility='hidden' id='num-1-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.571429; 0.714286; 1' attributeName='visibility' /><g id='num-1-path-group'><path fill='#ffffff' d='M-178.11,-303.194C-178.11,-303.194,-190.369,-300.016,-190.369,-300.016C-192.185,-299.562,-194.682,-299.108,-196.498,-299.108C-204.67,-299.108,-211.707,-305.918,-211.707,-314.09C-211.707,-321.127,-207.167,-327.029,-200.13,-329.072C-200.13,-329.072,-177.656,-335.656,-177.656,-335.656C-171.073,-337.472,-166.079,-338.606,-161.312,-338.606C-161.312,-338.606,-160.858,-338.606,-160.858,-338.606C-151.324,-338.606,-143.605,-330.888,-143.605,-321.354C-143.605,-321.354,-143.605,-193.323,-143.605,-193.323C-143.605,-183.789,-151.324,-176.071,-160.858,-176.071C-170.392,-176.071,-178.11,-183.789,-178.11,-193.323C-178.11,-193.323,-178.11,-303.194,-178.11,-303.194Z' /></g></g><g transform='matrix(1.1,0,0,1.1,233.18,533.822)' visibility='hidden' id='num-2-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.428571; 0.571429; 1' attributeName='visibility' /><g id='num-2-path-group'><path fill='#ffffff' d='M-35.785,-211.484C-35.785,-211.484,9.389,-248.486,9.389,-248.486C29.139,-264.603,36.856,-273.456,36.856,-286.623C36.856,-300.016,28.003,-307.28,15.519,-307.28C5.531,-307.28,-1.507,-302.967,-10.36,-293.433C-12.63,-290.936,-16.717,-288.438,-22.165,-288.438C-31.019,-288.438,-38.055,-295.475,-38.055,-304.329C-38.055,-308.188,-36.466,-312.274,-33.969,-315.225C-21.257,-329.98,-6.275,-338.606,17.788,-338.606C50.704,-338.606,72.496,-319.311,72.496,-289.574C72.496,-289.574,72.496,-289.12,72.496,-289.12C72.496,-262.56,58.876,-249.393,30.728,-227.601C30.728,-227.601,4.849,-207.625,4.849,-207.625C4.849,-207.625,60.238,-207.625,60.238,-207.625C68.637,-207.625,75.447,-200.815,75.447,-192.416C75.447,-184.017,68.637,-177.433,60.238,-177.433C60.238,-177.433,-26.024,-177.433,-26.024,-177.433C-36.92,-177.433,-44.865,-183.562,-44.865,-194.004C-44.865,-200.814,-41.687,-206.717,-35.785,-211.484Z' /></g></g><g transform='matrix(1.1,0,0,1.1,2.713,531.075)' visibility='hidden' id='num-3-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.285714; 0.428571; 1' attributeName='visibility' /><g id='num-three-path-group'><path fill='#ffffff' d='M172.822,-192.87C169.643,-195.594,166.92,-200.36,166.92,-205.354C166.92,-214.435,174.638,-222.153,183.719,-222.153C188.713,-222.153,192.117,-220.11,194.842,-217.84C203.922,-210.122,213.456,-206.036,225.941,-206.036C239.107,-206.036,248.415,-213.527,248.415,-225.331C248.415,-225.331,248.415,-225.785,248.415,-225.785C248.415,-238.724,236.837,-245.989,217.315,-245.989C217.315,-245.989,211.867,-245.989,211.867,-245.989C203.694,-245.989,196.885,-252.799,196.885,-260.971C196.885,-265.739,198.928,-269.824,204.376,-275.272C204.376,-275.272,235.248,-306.372,235.248,-306.372C235.248,-306.372,186.442,-306.372,186.442,-306.372C178.27,-306.372,171.46,-313.182,171.46,-321.354C171.46,-329.526,178.27,-336.336,186.442,-336.336C186.442,-336.336,263.852,-336.336,263.852,-336.336C274.067,-336.336,281.558,-330.434,281.558,-320.9C281.558,-312.274,277.471,-307.507,271.115,-301.378C271.115,-301.378,240.016,-271.64,240.016,-271.64C261.581,-268.008,282.692,-256.658,282.692,-227.147C282.692,-227.147,282.692,-226.693,282.692,-226.693C282.692,-196.728,260.9,-174.709,225.487,-174.709C202.787,-174.709,185.761,-181.746,172.822,-192.87Z' /></g></g><g transform='matrix(1.1,0,0,1.1,-248.245,533.197)' visibility='hidden' id='num-4-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.142857; 0.285714; 1' attributeName='visibility' /><g id='num-4-path-group'><path fill='#ffffff' d='M454.298,-211.711C454.298,-211.711,388.921,-211.711,388.921,-211.711C379.613,-211.711,371.896,-218.521,371.896,-227.828C371.896,-235.092,374.846,-240.767,380.067,-246.896C380.067,-246.896,449.077,-327.029,449.077,-327.029C449.077,-327.029,487.668,-322.262,487.668,-322.262C487.668,-322.262,487.668,-240.086,487.668,-240.086C487.668,-240.086,496.067,-240.086,496.067,-240.086C504.012,-240.086,510.368,-233.73,510.368,-225.785C510.368,-217.84,504.012,-211.711,496.067,-211.711C496.067,-211.711,487.668,-211.711,487.668,-211.711C487.668,-211.711,487.668,-192.643,487.668,-192.643C487.668,-183.336,480.177,-176.071,470.869,-176.071C461.562,-176.071,454.298,-183.336,454.298,-192.643C454.298,-192.643,454.298,-211.711,454.298,-211.711ZM454.298,-240.086C454.298,-240.086,454.298,-289.574,454.298,-289.574C454.298,-289.574,412.075,-240.086,412.075,-240.086C412.075,-240.086,454.298,-240.086,454.298,-240.086Z' /></g></g><g opacity='0' visibility='hidden' id='num-5-container'><animate repeatCount='1' fill='freeze' begin='2s' calcMode='discrete' dur='7s' values='visible; hidden; hidden' keyTimes='0; 0.142857; 1' attributeName='visibility' /><animate repeatCount='1' fill='freeze' attributeName='opacity' dur='7s' begin='2s' values='0; 0; 1; 1' keyTimes='0; 0.005; 0.028571; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250)'><g transform='scale(0,0)'><animateTransform repeatCount='1' fill='freeze' type='scale' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='0 0; 0 0; 1.1 1.1; 1.1 1.1' keyTimes='0; 0.005; 0.028571; 1' keySplines='0 0 1 1; 0.503 0 0.833 1; 0 0 1 1' fill='freeze' /><g transform='matrix(1.1,0,0,1.1,-725.952,281.075)' id='num-5-path-group'><path fill='#ffffff' d='M608.88,-189.691C604.794,-192.642,601.843,-197.182,601.843,-203.084C601.843,-212.165,609.334,-219.883,618.414,-219.883C622.5,-219.883,625.223,-218.748,627.948,-216.705C637.709,-209.668,647.017,-206.49,658.14,-206.49C672.896,-206.49,683.791,-214.435,683.791,-228.509C683.791,-228.509,683.791,-228.963,683.791,-228.963C683.791,-242.583,672.214,-250.529,655.643,-250.529C642.249,-250.529,636.348,-246.442,631.58,-246.442C626.586,-246.442,622.726,-248.486,615.689,-253.48C610.922,-256.885,608.88,-261.652,609.334,-267.554C609.334,-267.554,612.512,-321.354,612.512,-321.354C612.966,-329.753,619.549,-336.336,627.948,-336.336C627.948,-336.336,696.958,-336.336,696.958,-336.336C705.356,-336.336,712.394,-329.299,712.394,-320.9C712.394,-312.501,705.356,-305.691,696.958,-305.691C696.958,-305.691,643.385,-305.691,643.385,-305.691C643.385,-305.691,641.568,-278.223,641.568,-278.223C647.924,-279.812,653.599,-280.947,662.453,-280.947C693.779,-280.947,718.069,-265.965,718.069,-230.098C718.069,-230.098,718.069,-229.644,718.069,-229.644C718.069,-196.047,693.779,-174.709,658.82,-174.709C636.801,-174.709,621.592,-180.611,608.88,-189.691Z' /></g></g></g></g><g opacity='0' visibility='hidden' id='num-0-container'><animate repeatCount='1' begin='2s' calcMode='discrete' dur='7s' values='hidden; visible; hidden; hidden' keyTimes='0; 0.714286; 0.961; 1' attributeName='visibility' />"
		+"<animate repeatCount='1' attributeName='opacity' dur='7s' begin='2s' fill='freeze' values='0; 0; 1; 1; 0; 0' keyTimes='0; 0.714286; 0.775; 0.85; 0.95; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1;0 0 1 1; 0 0 1 1' calcMode='spline' /><g transform='translate(250,250)'><g transform='scale(0,0)'><animateTransform repeatCount='1' type='scale' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='0 0; 0 0; 1.1 1.1; 1.1 1.1' keyTimes='0; 0.714286; 0.775; 1' keySplines='0 0 1 1; 0.503 0 0.106 1; 0 0 1 1' fill='freeze' /><g transform='translate(-1738.859,256.885)'><g id='i19'><path fill='#ffffff' d='M1668.261,-256.431C1668.261,-256.431,1668.261,-256.885,1668.261,-256.885C1668.261,-302.967,1696.864,-339.061,1739.087,-339.061C1781.083,-339.061,1809.458,-303.421,1809.458,-257.339C1809.458,-257.339,1809.458,-256.885,1809.458,-256.885C1809.458,-210.803,1781.083,-174.709,1738.633,-174.709C1696.183,-174.709,1668.261,-210.349,1668.261,-256.431ZM1773.592,-256.431C1773.592,-256.431,1773.592,-256.885,1773.592,-256.885C1773.592,-285.715,1759.518,-307.507,1738.633,-307.507C1717.748,-307.507,1704.128,-286.396,1704.128,-257.339C1704.128,-257.339,1704.128,-256.885,1704.128,-256.885C1704.128,-227.828,1717.976,-206.263,1739.087,-206.263C1760.198,-206.263,1773.592,-227.601,1773.592,-256.431Z' /></g></g></g></g></g><g transform='matrix(1,0,0,1,250,250)' visibility='hidden' id='final-shrink-ring-stage-container'><animate repeatCount='1' fill='freeze' begin='2s' calcMode='discrete' dur='7s' values='visible; hidden; hidden' keyTimes='0; 0.994; 1' attributeName='visibility' /><g transform='matrix(0.882,0,0,0.882,0,0)' id='final-shrink-ring-stage-stroke'><path stroke-dasharray='0 100' pathLength='100' d='M0,-250C138.071,-250,250,-138.071,250,0C250,138.071,138.071,250,0,250C-138.071,250,-250,138.071,-250,0C-250,-138.071,-138.071,-250,0,-250Z' stroke-linejoin='round' stroke-linecap='round' stroke-width='40' stroke='#ffffff'><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.125; 0.163889; 0.714286; 0.85; 0.95; 1' values='0 100; 0 100; 3 97; 8 92; 13 87; 17.667 82.333; 100 0; 100 0; 0 100; 0 100' attributeName='stroke-dasharray' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1; 0 0 1 1' keyTimes='0; 0.016667; 0.041667; 0.083333; 0.125; 0.163889; 0.714286; 0.85; 0.95; 1' values='0; 0; 0; 0; 0; 0; 0; 0; 0; 0' attributeName='stroke-dashoffset' /><animate repeatCount='1' fill='freeze' begin='2s' dur='7s' calcMode='spline' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' keyTimes='0; 0.714286; 0.95; 1' values='40; 40; 40; 0' attributeName='stroke-width' /></path></g></g><g opacity='0' visibility='hidden' id='stage-missile-container'><animate repeatCount='1' fill='freeze' begin='3.2s' calcMode='discrete' dur='7s' values='hidden; visible; visible' keyTimes='0; 0.714286; 1' attributeName='visibility' /><animate repeatCount='1' fill='freeze' attributeName='opacity' dur='7s' begin='3.2s' values='0; 0; 1; 1' keyTimes='0; 0.714286; 0.83; 1' /><g><animateTransform repeatCount='1' fill='freeze' type='translate' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='250 250; 250 250; 250 250; 250 250' keyTimes='0; 0.714286; 0.72; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' /><animateTransform repeatCount='indefinite' type='translate' attributeName='transform' dur='2.4s' begin='5.0s' calcMode='spline' values='0 0; 4 -6; -5 5; 3 -3; -2 4; 0 0' keyTimes='0; 0.25; 0.5; 0.7; 0.85; 1' keySplines='0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1' additive='sum' /><g><animateTransform repeatCount='1' fill='freeze' type='rotate' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='45 0 0; 45 0 0; 45 0 0; 45 0 0' keyTimes='0; 0.714286; 0.72; 1' keySplines='0 0 1 1; 0 0 1 1; 0 0 1 1' /><animateTransform repeatCount='indefinite' type='rotate' attributeName='transform' dur='1.8s' begin='5.0s' calcMode='spline' values='0 0 0; -2 0 0; 3 0 0; -1 0 0; 0 0 0' keyTimes='0; 0.3; 0.65; 0.85; 1' keySplines='0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1' additive='sum' /><g><animateTransform repeatCount='1' fill='freeze' type='scale' attributeName='transform' dur='7s' begin='2s' calcMode='spline' values='0 0; 0 0; 5.8 5.8; 5.3 5.3; 5.5 5.5' keyTimes='0; 0.714286; 0.76; 0.82; 1' keySplines='0 0 1 1; 0.12 1 0.3 1; 0.4 0 0.6 1; 0.4 0 0.6 1' /><g transform='translate(-25, -45)' id='lottie-rocket-graphic-restored'><g id='rocket-fire-group'><path fill='#ff7638' d='M14,56 C14,56 25,92 25,92 C25,92 36,56 36,56 Z'><animate repeatCount='indefinite' attributeName='d' dur='0.25s' values='M14,56 C14,56 25,92 25,92 C25,92 36,56 36,56 Z; M14,56 C14,56 25,82 25,82 C25,82 36,56 36,56 Z; M14,56 C14,56 25,96 25,96 C25,96 36,56 36,56 Z' /></path><path fill='#ffb838' d='M17,56 C17,56 25,80 25,80 C25,80 33,56 33,56 Z'><animate repeatCount='indefinite' attributeName='d' dur='0.18s' values='M17,56 C17,56 25,80 25,80 C25,80 33,56 33,56 Z; M17,56 C17,56 25,72 25,72 C25,72 33,56 33,56 Z; M17,56 C17,56 25,85 25,85 C25,85 33,56 33,56 Z' /></path><path fill='#ffffff' d='M20,56 L25,68 L30,56 Z' /></g><path fill='#fa5965' d='M10,38 C4,42 1,52 1,58 L12,56 Z' /><path fill='#fa5965' d='M40,38 C46,42 49,52 49,58 L38,56 Z' /><path fill='#ffffff' d='M12,20 C12,8 25,0 25,0 C25,0 38,8 38,20 L36,56 L14,56 Z' /><path fill='#fa5965' d='M12,20 C12,8 25,0 25,0 C25,0 38,8 38,20 L35,16 C35,10 25,4 25,4 C25,4 15,10 15,16 Z' /><circle fill='#bfbfbf' r='9' cy='26' cx='25' /><circle fill='#70d6ff' r='7' cy='26' cx='25' /><path fill='#ffffff' opacity='0.4' d='M20,24 C22,21 25,21 25,21 L25,23 C23,23 21,25 21,25 Z' /></g></g></g></g></g></g></g></g></g></g></svg>"+
		"</div>");
	$("#efw_loading").hide();
	$(document).bind("ajaxStart",function(){
		try{
			document.querySelector("#efw_bzicon").unpauseAnimations();
			document.querySelector("#efw_bzicon").setCurrentTime(0);
		}catch(e){}
		$("#efw_loading").show();
	});
	$(document).bind("ajaxStop",function(){
		$("#efw_loading").hide();
	});

	var cancelCheckTimer = null;
	$(window).on("beforeunload", function(){
		if (!efw.isDownloading){//downloadではない画面遷移の場合
			try{
				document.querySelector("#efw_bzicon").unpauseAnimations();
				document.querySelector("#efw_bzicon").setCurrentTime(0);
			}catch(e){}
			$("#efw_loading").show();
			// 過去のタイマーがあれば一度クリア
			if (cancelCheckTimer) clearInterval(cancelCheckTimer);
			var lastTime = Date.now();
			// 50ミリ秒ごとに、ダイアログが閉じられたかをチェックする高速タイマーを開始
			cancelCheckTimer = setInterval(function(){
				var currentTime = Date.now();
				var timePassed = currentTime - lastTime;
				// ダイアログが表示されている間は、この中の処理は実行されず止まります。
				// ユーザーがアクションを起こした瞬間に、この処理が再開されます。
				if (timePassed > 1000) {
					// 【判断】前回チェックから1秒以上経っている ＝ ダイアログが表示されていた証拠！
					// ダイアログが閉じた直後、さらに100ms待って画面が切り替わっていないか最終確認
					setTimeout(function(){
						// サーバーがsleep(10)で応答待ちの場合、ブラウザは「遷移処理中」となり
						// 現在のページのタイマー実行を後回しにするか、完全に停止させます。
						// もしここが即座に実行され、かつ画面がまだ目の前にある（!document.hidden）なら、
						// それは「確実にキャンセルボタンが押された」と判定できます。
						if (!document.hidden) {
						    $("#efw_loading").hide(); // キャンセルされたのでbziconを消す
						}
						clearInterval(cancelCheckTimer);
					}, 100);
					clearInterval(cancelCheckTimer);
				}
				lastTime = currentTime;
			}, 50);
		}
	});
	//戻るボタンの画面表示時、bzicon非表示の対応。
	$(window).on("pageshow", function(e){
		try{
			if (e.originalEvent && e.originalEvent.persisted){
				$("#efw_loading").hide();
			}
		}catch(e){}
	});
	//--dialog-----------------------------------------------------------------
	efw.dialog=new EfwDialog();
	//--messages---------------------------------------------------------------
	efw.messages=new EfwClientMessages();
});

