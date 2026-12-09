//Insert the header and footers
fetch('header.html').then(res => res.text()).then(data => {
    document.getElementById('header').innerHTML = data;

	//	Highlight the current page
	let items = document.getElementById('header').querySelectorAll('a');
	let page = location.pathname.split("/").pop();
	if(page === "") { page = "index.html" }
	for(let item of items) {
		if(item.href.endsWith(page)) {
			item.classList.add("current_page");
		}
	}
});
fetch('footer.html').then(res => res.text()).then(data => {
    document.getElementById('footer').innerHTML = data;
});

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

// Toggles the dropdown menu
function toggle_menu(element) {
	element = document.getElementById(element);
	if(element.style.display === 'none') {
		element.style.display = 'block';
	} else {
		element.style.display = 'none';
	}
	return(false);
}