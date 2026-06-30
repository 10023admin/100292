import { supabase } from "./supabase.js";

/* ===== 登录 ===== */
window.login = function(){
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;

  if(u === "admin" && p === "1001"){
    document.getElementById("loginPage").style.display="none";
    document.getElementById("mainPage").classList.remove("hidden");
    loadData();
  } else {
    alert("账号或密码错误");
  }
}

/* ===== 新增 ===== */
window.addData = async function(){
  const data = {
    name: name.value,
    gender: gender.value,
    age: age.value,
    games: games.value,
    rank: rank.value,
    is_student: student.value
  };

  await supabase.from("players").insert(data);
  loadData();
}

/* ===== 读取 ===== */
async function loadData(){
  const { data } = await supabase.from("players").select("*").order("created_at",{ascending:false});

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(item=>{
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.gender}</td>
      <td>${item.age}</td>
      <td>${item.games}</td>
      <td>${item.rank}</td>
      <td>${item.is_student}</td>
      <td>
        <button onclick="delData('${item.id}')">删</button>
        <button onclick="editData('${item.id}')">改</button>
      </td>
    `;

    list.appendChild(tr);
  });
}

/* ===== 删除 ===== */
window.delData = async function(id){
  await supabase.from("players").delete().eq("id",id);
  loadData();
}

/* ===== 修改（简化版） ===== */
window.editData = async function(id){
  const newName = prompt("修改姓名");
  if(!newName) return;

  await supabase.from("players").update({name:newName}).eq("id",id);
  loadData();
}

/* ===== 导出CSV ===== */
window.exportCSV = async function(){
  const { data } = await supabase.from("players").select("*");

  let csv = "姓名,性别,年龄,游戏,段位,上学\n";

  data.forEach(i=>{
    csv += `${i.name},${i.gender},${i.age},${i.games},${i.rank},${i.is_student}\n`;
  });

  const blob = new Blob([csv],{type:"text/csv"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "data.csv";
  a.click();
}

loadData();