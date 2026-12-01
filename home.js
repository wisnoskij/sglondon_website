// Check if device has dark theme
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
	let favicon = document.getElementById('icon');
	let favicon_href = favicon.href;

	//Check if already using the inverted dark theme icon, if not append 'i' at end.
	let index = favicon_href.lastIndexOf('.') - 1;
	if (favicon_href[index] !== 'i') { //if it is not already an inverted image
		//insert 'i' at index (right before the extention)
		favicon.href = favicon_href.slice(0, index + 1) 
			+ 'i' + favicon_href.slice(index + 1);
	}
}
function toggle_menu(element) {
	element = document.getElementById(element);
	if(element.style.display === 'none') {
		element.style.display = 'block';
	} else {
		element.style.display = 'none';
	}
	return(false);
}

//carousel functions
function scrollInit(carousel, interval) {
	return(setInterval(() => { scrollNext(carousel); }, interval));
// To stop the execution:
// clearInterval(intervalId);   
}
function scrollNext(carousel) {
	// Current Pos > Width of a single element(16px is half the gap) * (number of elements - 1) - 10(small saftey area)
	// Not using scrollLeftMax becuase only avaiallbe in Firefox
	if(carousel.scrollLeft > ((carousel.clientWidth - 16) * (carousel.children.length - 1)) - 10){
		carousel.scroll(0, 0);
	} else {
		carousel.scrollBy(carousel.clientWidth , 0)
	}
}
function scrollPrev(carousel) {
	if(carousel.scrollLeft < 10){ // The 10 is random
		carousel.scroll(999999, 0); // Go to end
	} else {
		carousel.scrollBy(-carousel.clientWidth, 0)
	}
}

var intervalId;
var intervalId_2;

document.addEventListener("DOMContentLoaded", function() {
	intervalId = scrollInit(document.getElementById('carousel'), 6000);
});

document.addEventListener("DOMContentLoaded", function() {
	intervalId_2 = scrollInit(document.getElementById('carousel_2'), 7000);
});