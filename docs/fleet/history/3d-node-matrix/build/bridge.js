<script>
/* Added by the 3D Node Matrix build. It only reads the NODES number on screen and tells the outer page, so a new node can play a bubble. No app code is changed. */
(function(){var el=null,last=null;
function find(){var d=document.querySelectorAll('div');for(var i=0;i<d.length;i++){if(d[i].children.length===0&&d[i].textContent.trim()==='NODES'&&d[i].nextElementSibling)return d[i].nextElementSibling}return null}
setInterval(function(){if(!el||!el.isConnected)el=find();if(!el)return;var n=parseInt(el.textContent,10);if(isNaN(n)||n===last)return;last=n;try{parent.postMessage({nm:'nodes',app:'__APP__',n:n},'*')}catch(e){}},300)})();
</script>
