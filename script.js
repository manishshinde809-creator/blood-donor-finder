const $=i=>document.getElementById(i);
const D=[['Riya','O+','Pune'],['Karan','A+','Pune'],['Sana','B-','Mumbai'],['Arjun','O-','Nashik'],['Meera','AB+','Pune'],['Dev','B+','Mumbai']];
['A+','A-','B+','B-','O+','O-','AB+','AB-'].forEach(g=>$('g').add(new Option(g,g)));
function draw(){const g=$('g').value,c=$('c').value.toLowerCase();$('l').innerHTML='';
const r=D.filter(d=>(!g||d[1]===g)&&d[2].toLowerCase().includes(c));
if(!r.length){$('l').innerHTML='<li>No donors match. Try another group or city.</li>';return}
r.forEach(d=>{const li=document.createElement('li');li.innerHTML='<span>'+d[0]+'<small>'+d[2]+'</small></span><b>'+d[1]+'</b>';$('l').append(li)})}
$('g').onchange=$('c').oninput=draw;draw();
