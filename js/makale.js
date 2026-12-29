document.querySelectorAll('.bib').forEach(function(b){b.onclick=function(){var t=b.nextElementSibling.textContent;function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy BibTeX'},2000)}
function el(){var r=document.createRange();b.nextElementSibling.style.display='block';r.selectNodeContents(b.nextElementSibling);var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Press Ctrl+C'}
navigator.clipboard?navigator.clipboard.writeText(t).then(ok,el):el()}});
