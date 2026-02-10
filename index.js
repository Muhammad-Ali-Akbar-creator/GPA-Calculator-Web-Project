function addSubject(){
  const div=document.createElement("div");
  div.className="subject";
  div.innerHTML=`
    <input type="text" placeholder="Subject Name (optional)">
    <input type="number" placeholder="Marks (out of 100)" min="0" max="100" required>
    <button type="button" class="remove-btn" onclick="removeSubject(this)">✕</button>
  `;
  document.getElementById("subjects").appendChild(div);
}

function removeSubject(btn){
  const subjects=document.querySelectorAll(".subject");
  if(subjects.length>1){
    btn.parentElement.remove();
  }
}

function clearAll(){
  document.getElementById("subjects").innerHTML=`
    <div class="subject">
      <input type="text" placeholder="Subject Name (optional)">
      <input type="number" placeholder="Marks (out of 100)" min="0" max="100" required>
      <button type="button" class="remove-btn" onclick="removeSubject(this)">✕</button>
    </div>`;
  document.getElementById("result").classList.remove("show");
}

function gradePoint(m){
  if(m>=85) return 4.0;
  if(m>=80) return 3.7;
  if(m>=75) return 3.3;
  if(m>=70) return 3.0;
  if(m>=65) return 2.7;
  if(m>=60) return 2.3;
  if(m>=55) return 2.0;
  if(m>=50) return 1.7;
  return 0.0;
}

document.getElementById("form").addEventListener("submit",function(e){
  e.preventDefault();

  let total=0,count=0;

  document.querySelectorAll("#subjects input[type='number']").forEach(i=>{
    let m=parseFloat(i.value);
    if(!isNaN(m)){
      total+=gradePoint(m);
      count++;
    }
  });

  if(count===0) return;

  let cgpa=(total/count).toFixed(2);
  document.getElementById("cgpa").innerText=cgpa;

  let msg="Keep Improving 💪";
  if(cgpa>=3.7) msg="Excellent Performance 🎉";
  else if(cgpa>=3.0) msg="Great Job 👏";

  document.getElementById("msg").innerText=msg;
  document.getElementById("result").classList.add("show");
});