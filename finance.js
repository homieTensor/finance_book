//elements to variables
const addButton=document.getElementById("addButton");
const addTransactionDialog=document.getElementById("addTransactionDialog");
const recordUnorderedList=document.querySelector('#recordList');

//transaction data structure
function Transaction(recordDate,recordAmount,recordDescription){
    this.recordDate=recordDate;
    this.recordAmount=recordAmount;
    this.recordDescription=recordDescription;
}

//check if the page is loaded the first time and if so set the array of transactions
if(!localStorage.getItem('haveLoaded')){
    localStorage.setItem('recordList',JSON.stringify([]));
    localStorage.setItem('haveLoaded',true);
}

//alert display function
const alert=(content,target)=>{
    try{
        target.textContent=content;
    }catch(error){
        console.error(error);
    }
};

//arange the records and update the total
const arrange=()=>{
    const transactionList=JSON.parse(localStorage.getItem('recordList'));
    const printRecord=(recordObject)=>{
        recordUnorderedList.innerHTML+=`<li>${recordObject.recordDate}.......${recordObject.recordAmount}<br>description:${recordObject.recordDescription}</li>`
    };
    transactionList.forEach(printRecord);
};

//addTransactionDialog setup
const addTransactionButton=document.querySelector('#addTransactionButton');
const addDate=document.querySelector('#date');
const addAmount=document.querySelector('#amount');
const addDescription=document.querySelector('#description');
const addAlert=document.querySelector('#addAlert');

const confirmAddTransaction=()=>{
    const dateNotFilled=addDate.valueAsDate===null;
    const amountNotFilled=addAmount.value==="";
    if(dateNotFilled){
        alert("Please fill in the date.",addAlert);
    }else if(amountNotFilled){
        alert("Please fill in the amount.",addAlert);
    }else{
        const currentRecordList=JSON.parse(localStorage.getItem("recordList"));
        const currentRecord=new Transaction(addDate.value,addAmount.value,addDescription.value);
        currentRecordList.push(currentRecord);
        localStorage.setItem('recordList',JSON.stringify(currentRecordList));
        addTransactionDialog.close();
        arrange();
    }
};
addTransactionButton.addEventListener('click',confirmAddTransaction);

//addButton event listener
const addTransaction=()=>{
    addTransactionDialog.showModal();
};
addButton.addEventListener("click",addTransaction);