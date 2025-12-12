function store(){
  let brand=document.getElementById("brand").value;
  let prize=document.getElementById("price").value
  let key = document.getElementById("key").value
  const record={
    brand:brand,
    price:Number(prize)
  }
  localStorage.setItem(key,JSON.stringify(record))
  alert("Record Saved")
}


function retrive(){
  let key=document.getElementById("retrivekey").value;
  let record=localStorage.getItem(key);
  if(record){
    let car=JSON.parse(record);
    alert(`Brand: ${car.brand} \nPrize: ${car.price}`);
  }else{
    alert("No record found for the given key");
  }
}

function remove(){
  let key=document.getElementById("removekey").value;
  localStorage.removeItem(key);
  alert("Record Removed");
}


function deleteall(){
  localStorage.clear();
  alert("All Records Cleared");
}

function reset(){
  document.getElementById("brand").value="";
  document.getElementById("price").value="";
  document.getElementById("key").value="";
}