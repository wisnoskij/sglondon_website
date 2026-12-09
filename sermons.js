//Insert the sermon list
fetch('https://raw.githubusercontent.com/wisnoskij/sglondon_website/refs/heads/master/sermons_list.txt').then(res => res.text()).then(data => {
	for(let line of data.split('\n')) {
		let values = line.split('\t');
		if(values.length != 4) {
			console.log(values);
		}
	}
});