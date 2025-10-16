let register = ()=>{

    let fname = document.forms["regForm"]["fname"].value;         //Step1
    let arr1 = [];                                                //Step2
    if(/^$/.test(fname)){                                         //Step3
        arr1.push('First Name cant be empty');
    }else if(!/^[A-Za-z0-9]{4,8}$/.test(fname)){
        arr1.push('First Name must be between 4-8 characters');
    }
    document.getElementById("fname_errors").innerHTML = arr1.join('<br>');     //Step4

    let lname = document.forms["regForm"]["lname"].value;
    let arr2 = [];
    if(/^$/.test(lname)){
        arr1.push('Last Name cant be empty');
    }else if(!/^[A-Za-z0-9]{4,8}$/.test(lname)){
        arr2.push('Last Name must be between 4-8 characters');
    }
    document.getElementById("lname_errors").innerHTML = arr2.join('<br>');

    
        return false;
}