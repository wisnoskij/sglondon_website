//Insert the sermon list
fetch('sermon_list.txt').then(res => res.text()).then(data => {
	const sermon_list = document.getElementById('sermon_list');
	for(let line of data.split('\n')) {
		let values = line.split('\t');
		if(values.length != 4) {
			console.log('Bad fetched data!:');
			console.log(values);
			continue;
		}
		
		if(values[0].length == 11 && !values[0].startsWith('http')) {
			values[0] = 'https://www.youtube.com/watch?v=' + values[0];
		}else if(!values[0].startsWith('http')) {
			console.log('Bad fetched href!:');
			console.log(values);
			continue;
		}
		
		sermon_list.insertAdjacentHTML('beforeend', '<div class="sermon"><a class="no-style" href="'
			+ values[0] + '"><h2>' + values[1] + '</h6></a><div class="sermon_details"><span>Pastor: <strong>'
			+ values[2] + '</strong></span><span>Date: <strong>' + values[3] + '</strong></span></div></div>');
	}
});