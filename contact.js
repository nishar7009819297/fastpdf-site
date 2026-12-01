const e=document.getElementById("cform");e&&e.addEventListener("submit",o=>{o.preventDefault();const t=e.name.value.trim(),n=e.email.value.trim(),m=e.message.value.trim(),a=e.getAttribute("action").replace(/^mailto:/,""),c=encodeURIComponent(`FASTPDF contact form \u2014 ${t||"message"}`),s=encodeURIComponent(`${m}

\u2014 ${t} (${n})`);location.href=`mailto:${a}?subject=${c}&body=${s}`});
