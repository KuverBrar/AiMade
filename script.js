(function(){
  var zone=document.getElementById('dropzone'),
      input=document.getElementById('file'),
      preview=document.getElementById('preview'),
      prompt=document.getElementById('prompt'),
      chooseBtn=document.getElementById('chooseBtn'),
      editBtn=document.getElementById('editBtn'),
      status=document.getElementById('status'),
      current=null;

  chooseBtn.addEventListener('click',function(){input.click();});
  input.addEventListener('change',function(){handle(input.files[0]);});

  ['dragenter','dragover'].forEach(function(e){
    zone.addEventListener(e,function(ev){ev.preventDefault();zone.classList.add('drag');});
  });
  ['dragleave','drop'].forEach(function(e){
    zone.addEventListener(e,function(ev){ev.preventDefault();zone.classList.remove('drag');});
  });
  zone.addEventListener('drop',function(ev){handle(ev.dataTransfer.files[0]);});

  function handle(file){
    if(!file) return;
    if(!file.type.startsWith('image/')){status.textContent='Please choose an image file.';return;}
    if(file.size>10*1024*1024){status.textContent='File is too large (max 10 MB).';return;}
    current=file;
    var reader=new FileReader();
    reader.onload=function(e){
      preview.src=e.target.result;
      preview.style.display='block';
      prompt.style.display='none';
      editBtn.style.display='inline-block';
      chooseBtn.textContent='Change photo';
      status.textContent='';
    };
    reader.readAsDataURL(file);
  }

  editBtn.addEventListener('click',function(){
    if(!current) return;
    status.textContent='Editing your photo…';
    // TODO: connect to your backend. Example:
    // var fd=new FormData(); fd.append('image',current);
    // fetch('/api/edit',{method:'POST',body:fd})
    //   .then(function(r){return r.blob();})
    //   .then(function(b){preview.src=URL.createObjectURL(b);status.textContent='Done!';});
    setTimeout(function(){status.textContent='Demo only: connect this button to your AI backend.';},1200);
  });
})();
