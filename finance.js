//elements to variables
const addButton=document.getElementById("addButton");
const addTransactionDialog=document.getElementById("addTransactionDialog");
const recordList=document.querySelector('#recordList');

//transaction data structure
function Transaction(recordDate,recordAmount,recordDescription){
    this.recordDate=recordDate;
    this.recordAmount=recordAmount;
    this.recordDescription=recordDescription;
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
    const printRecord=(recordObject)=>{};
    transactionList.forEach(printRecord);
};

//addTransactionDialog setup
const addTransactionButton=document.querySelector('#addTransactionButton');
const addDate=document.querySelector('#date');
const addAmount=docusment.querySelector('#amount');
const addDescription=document.querySelector('#description');
const addAlert=document.querySelector('#addAlert');

const confirmAddTransaction=()=>{
    if(dateNotFilled){
        alert("Please fill in the date.",addAlert);
    }else if(amountNotFilled){
        alert("Please fill in the amount.",addAlert);
    }else{
        const currentRecordList=JSON.parse(localStorage.getItem("recordList"));
        const currentRecord=new addTransaction(addDate.value,addAmount.value,addDescription.value);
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