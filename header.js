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