

/* VISITOR FORM OPEN */
document.getElementById("openFormBtn").onclick =
document.getElementById("openFormBtn2").onclick =
()=> visitorForm.style.display="flex";

closeForm.onclick = ()=> visitorForm.style.display="none";

/* SAVE VISITOR (FIXED FULL CODE) */
saveVisitor.onclick = ()=>{

    let name_val = document.getElementById("name").value.trim();
    let phone_val = document.getElementById("phone").value.trim();
    let purpose_val = document.getElementById("purpose").value.trim();
    let address_val = document.getElementById("address").value.trim();

    if(!name_val || !phone_val || !purpose_val || !address_val){
        alert("All fields required!");
        return;
    }

    let data = JSON.parse(localStorage.getItem("visitors")) || [];

    data.push({
        name: name_val,
        phone: phone_val,
        purpose: purpose_val,
        address: address_val,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("visitors", JSON.stringify(data));

    loadVisitors();
    visitorForm.style.display = "none";
};

/* LOAD VISITORS */
function loadVisitors(list=null){
    let visitors = list || JSON.parse(localStorage.getItem("visitors")) || [];
    let out="";

    if(visitors.length===0){
        out = `<tr><td colspan="6">No visitors found</td></tr>`;
    } else {
        visitors.forEach((v,i)=>{
            out+=`
                <tr>
                    <td>${v.name}</td>
                    <td>${v.phone}</td>
                    <td>${v.purpose}</td>
                    <td>${v.address}</td>
                    <td>${v.time}</td>
                    <td><button class="delete-btn" onclick="deleteVisitor(${i})">Delete</button></td>
                </tr>`;
        });
    }
    visitorData.innerHTML = out;
}
loadVisitors();

/* DELETE VISITOR */
function deleteVisitor(i){
    let visitors = JSON.parse(localStorage.getItem("visitors"))||[];
    visitors.splice(i,1);
    localStorage.setItem("visitors",JSON.stringify(visitors));
    loadVisitors();
}

/* SEARCH */
searchBtn.onclick = ()=>{
    let q = searchInput.value.toLowerCase();
    let data = JSON.parse(localStorage.getItem("visitors"))||[];

    let f = data.filter(v =>
        v.name.toLowerCase().includes(q) ||
        v.phone.toLowerCase().includes(q) ||
        v.purpose.toLowerCase().includes(q) ||
        v.address.toLowerCase().includes(q)
    );

    loadVisitors(f);
};

clearSearch.onclick = ()=>{searchInput.value="";loadVisitors();};

/* LOGIN / SIGNUP POPUP */
loginBtn.onclick = ()=> loginBox.style.display="flex";
signupBtn.onclick = ()=> signupBox.style.display="flex";

function closeLogin(){loginBox.style.display="none";}
function closeSignup(){signupBox.style.display="none";}

/* SIGNUP */
doSignup.onclick = ()=>{
    localStorage.setItem("user", JSON.stringify({
        email: signEmail.value,
        pass: signPass.value
    }));

    alert("Signup successful!");
    closeSignup();
};

/* LOGIN */
doLogin.onclick = ()=>{
    let u = JSON.parse(localStorage.getItem("user"));
    if(!u){
        alert("No user found. Signup first.");
        return;
    }

    if(loginEmail.value===u.email && loginPass.value===u.pass){
        alert("Login successful!");
        localStorage.setItem("userLogged", "true");
        closeLogin();
    } else {
        alert("Invalid credentials!");
    }
};

/* LOGOUT */
logoutBtn.onclick = ()=>{
    localStorage.removeItem("userLogged");
    alert("Logout Successful!");
};

/* SCROLL */
function goToSection(id){
    document.getElementById(id).scrollIntoView({
        behavior:"smooth", block:"center"
    });
}

const sections = document.querySelectorAll('.info-section');

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
        if(e.isIntersecting){
            e.target.classList.add("active");
        }
    });
},{threshold:0.3});

sections.forEach(s=>observer.observe(s));

