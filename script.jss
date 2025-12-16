const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const closeSidebar = document.getElementById('closeSidebar');
const overlay = document.getElementById('overlay');

menuBtn.addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
});

closeSidebar.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});
.login-section{
  background:#1b1547;
  margin:16px;
  padding:16px;
  border-radius:12px;
}

.login-section label{
  display:block;
  margin-top:8px;
  font-size:13px;
}

.login-section input{
  width:100%;
  padding:8px;
  margin-top:4px;
  border-radius:6px;
  border:none;
}

.login-section .btn{
  margin-top:12px;
  width:100%;
  padding:10px;
  
  border-radius:20px;
  background:#bf922a;
  color:#fff;
  font-weight:600;
}

.login-msg{
  margin-top:8px;
  font-size:13px;
}
.login-section{
  background:#1b1547;
  margin:16px;
  padding:16px;
  border-radius:12px;
}

.login-section label{
  display:block;
  margin-top:8px;
  font-size:13px;
}

.login-section input{
  width:100%;
  padding:8px;
  margin-top:4px;
  border-radius:6px;
  border:none;
}

.login-section .btn{
  margin-top:12px;
  width:100%;
  padding:10px;
  
  border-radius:20px;
  background:#bf922a;
  color:#fff;
  font-weight:600;
}

.login-msg{
  margin-top:8px;
  font-size:13px;
}