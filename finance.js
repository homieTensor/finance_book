//elements to variables
const addButton = document.getElementById("addButton");
const deleteButton = document.querySelector('#deleteButton');
const editButton = document.querySelector("#editButton");
const addTransactionDialog = document.getElementById("addTransactionDialog");
const editTransactionDialog = document.querySelector("#editTransactionDialog");
const editDate = document.querySelector('#editDate');
const editAmount = document.querySelector('#editAmount');
const editDescription = document.querySelector('#editDescription');
const editAlert = document.querySelector('#editAlert');
const saveEditButton = document.querySelector('#saveEditButton');
const recordUnorderedList = document.querySelector('#recordList');
const totalDisplay = document.querySelector('#total');
const generalAlert = document.querySelector('#generalAlert');
const addTransactionButton = document.querySelector('#addTransactionButton');
const addDate = document.querySelector('#date');
const addAmount = document.querySelector('#amount');
const addDescription = document.querySelector('#description');
const addAlert = document.querySelector('#addAlert');

//global variables
let selectedId = 0;
let recordSelected = false;

//transaction data structure
function Transaction(id, recordDate, recordAmount, recordDescription) {
    this.id = id;
    this.recordDate = recordDate;
    this.recordAmount = recordAmount;
    this.recordDescription = recordDescription;
}

//check if the page is loaded the first time and if so set the array of transactions
if (!localStorage.getItem('haveLoaded')) {
    localStorage.setItem('recordList', JSON.stringify([]));
    localStorage.setItem('currentId', JSON.stringify(1));
    localStorage.setItem('haveLoaded', true);
}

//alert display function
const alert = (content, target) => {
    try {
        target.textContent = content;
    } catch (error) {
        console.error(error);
    }
};

//clear alert
const clearAlert = (target) => {
    try {
        target.textContent = '';
    }
    catch (error) {
        console.error(error);
    }
};

//arange the records and update the total
const arrange = () => {
    recordUnorderedList.innerHTML = "";
    const transactionList = JSON.parse(localStorage.getItem('recordList'));
    let total = 0;
    const printRecord = (recordObject) => {
        recordUnorderedList.innerHTML += `<li id="${recordObject.id}" class="record">${recordObject.recordDate}.......${recordObject.recordAmount}<br>description:${recordObject.recordDescription}</li>`
        total += parseFloat(recordObject.recordAmount);
    };
    transactionList.forEach(printRecord);
    totalDisplay.textContent = total.toFixed(2);

    //select a record
    const arrayOfRecords = document.querySelectorAll(".record");
    const removeSelection = (element) => {
        element.classList.remove('selectedRecord');
    };
    const clearSelection = () => {
        arrayOfRecords.forEach(removeSelection);
        recordSelected=false;
    };
    const selectCurrent = (event) => {
        clearAlert(generalAlert);
        clearSelection();
        event.target.classList.add('selectedRecord');
        selectedId = event.target.id;
        recordSelected = true;
    };
    const addClickListener = (recordElement) => {
        recordElement.addEventListener('click', selectCurrent);
    };
    arrayOfRecords.forEach(addClickListener);
};

//display the records when the page is loaded
//window.addEventListener('load',arrange);
arrange();

//addTransactionDialog setup
const confirmAddTransaction = () => {
    const dateNotFilled = addDate.valueAsDate === null;
    const amountNotFilled = addAmount.value === "";
    if (dateNotFilled) {
        alert("Please fill in the date.", addAlert);
    } else if (amountNotFilled) {
        alert("Please fill in the amount.", addAlert);
    } else {
        clearAlert(addAlert);
        const currentRecordList = JSON.parse(localStorage.getItem("recordList"));
        let currentId = JSON.parse(localStorage.getItem('currentId'));
        const currentRecord = new Transaction(currentId, addDate.value, addAmount.value, addDescription.value);
        currentId++;
        localStorage.setItem('currentId', JSON.stringify(currentId));
        currentRecordList.push(currentRecord);
        localStorage.setItem('recordList', JSON.stringify(currentRecordList));
        addTransactionDialog.close();
        arrange();
    }
};
addTransactionButton.addEventListener('click', confirmAddTransaction);

//addButton event listener
const addTransaction = () => {
    clearAlert(generalAlert);
    addTransactionDialog.showModal();
};
addButton.addEventListener("click", addTransaction);

//search for all the unselected records
const searchForUnselected = (recordElement) => {
    return recordElement.id + '' !== selectedId;
};

//search for the selected record
const searchForSelected = (recordElement) => {
    return recordElement.id + '' === selectedId;
};

//deleteButton event listener
const deleteTransaction = () => {
    if (recordSelected) {
        const nowRecordList = JSON.parse(localStorage.getItem('recordList'));
        const newRecordList = nowRecordList.filter(searchForUnselected);
        localStorage.setItem('recordList', JSON.stringify(newRecordList));
        arrange();
        recordSelected = false;
    } else {
        alert('Please select a record first', generalAlert);
    }
};
deleteButton.addEventListener('click', deleteTransaction);

//editTransactionDialog setup
const saveChanges = () => {
    const dateNotFilled = editDate.valueAsDate === null;
    const amountNotFilled = editAmount.value === "";
    if (dateNotFilled) {
        alert("Please fill in the date.", editAlert);
    } else if (amountNotFilled) {
        alert("Please fill in the amount.", editAlert);
    } else {
        clearAlert(editAlert);
        const theRecordList = JSON.parse(localStorage.getItem('recordList'));
        const currentTransaction = theRecordList.filter(searchForSelected)[0];
        const otherTransactions = theRecordList.filter(searchForUnselected);
        currentTransaction.recordDate=editDate.value;
        currentTransaction.recordAmount=editAmount.value;
        currentTransaction.recordDescription=editDescription.value;
        otherTransactions.push(currentTransaction);
        localStorage.setItem('recordList',JSON.stringify(otherTransactions));
        editTransactionDialog.close();
        arrange();
        recordSelected=false;
    }
};
saveEditButton.addEventListener('click', saveChanges);

//editButton event listener
const editTransaction = () => {
    if (recordSelected) {
        //clearAlert(generalAlert);
        const theRecordList = JSON.parse(localStorage.getItem('recordList'));
        const currentTransaction = theRecordList.filter(searchForSelected)[0];
        editTransactionDialog.showModal();
        editDate.value=currentTransaction.recordDate;
        editAmount.value=currentTransaction.recordAmount;
        editDescription.value=currentTransaction.recordDescription;
    } else {
        alert('Please select a record first', generalAlert);
    }
};
editButton.addEventListener('click', editTransaction);