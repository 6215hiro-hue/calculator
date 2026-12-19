function 数字を追加(Number){
    let Display = document.getElementById("display");
    Display.value += Number;
}

function 四則演算を追加(operations){
    let Display = document.getElementById("display");
    Display.value += operations;
}

function クリア(){
    let Display = document.getElementById("display");
    Display.value = "";
}

function 計算する(){
    let subnum = 0;
    let num = 0;
    let Display = document.getElementById("display");
    let arrayList = Display.value.match(/\d+|[-+*/\[\]]/g);
    while(arrayList.includes('[') || arrayList.includes(']')){
        let Index2 = arrayList.indexOf(']');
        let Index1 = arrayList.lastIndexOf('[', Index2);
        let SubarrayList = arrayList.slice(Index1 + 1,Index2);  //配列の取り出し
        let SubarraylistLength = SubarrayList.length;
        let subNum = 0;
        let Num = 0;
        for(let i = 1;i <= (SubarrayList.length-1)/2;i++){
            if(SubarrayList[2*i-1] == '*'){
                subNum = Number(SubarrayList[2*i-2]) * Number(SubarrayList[2*i])
                SubarrayList.splice(2*i-2,3,subNum);
                i -= 1;
            }else if(SubarrayList[2*i-1] == '/'){
                subNum = Number(SubarrayList[2*i-2]) / Number(SubarrayList[2*i])
                SubarrayList.splice(2*i-2,3,subNum);
                i -= 1;
            }
        }   //掛け算わり算
        for(let i = 1;i <= (SubarrayList.length-1)/2;i++){
            if(SubarrayList[2*i-1] == '+'){
                Num = Number(SubarrayList[2*i-2]) + Number(SubarrayList[2*i]);
                SubarrayList.splice(0,3,Num);
                i -= 1;
            }else if(SubarrayList[2*i-1] == '-'){
                Num = Number(SubarrayList[2*i-2]) - Number(SubarrayList[2*i]);
                SubarrayList.splice(0,3,Num);
                i -= 1;
            }
        }
        arrayList.splice(Index1,SubarraylistLength + 2,Num);    //足し算引き算
    }
    for(let i = 1;i <= (arrayList.length-1)/2;i++){
        if(arrayList[2*i-1] == '*'){
            subnum = Number(arrayList[2*i-2]) * Number(arrayList[2*i])
            arrayList.splice(0,3,subnum);
            i -= 1;
        }else if(arrayList[2*i-1] == '/'){
            subnum = Number(arrayList[2*i-2]) / Number(arrayList[2*i])
            arrayList.splice(0,3,subnum);
            i -= 1;
        }if(arrayList.length == 1){
            num = arrayList[0];
        }
    }   //掛け算わり算

    for(let i = 1;i <= (arrayList.length-1)/2;i++){
        if(arrayList[2*i-1] == '+'){
            num = Number(arrayList[2*i-2]) + Number(arrayList[2*i]);
            arrayList.splice(0,3,num);
            i -= 1;
        }else if(arrayList[2*i-1] == '-'){
            num = Number(arrayList[2*i-2]) - Number(arrayList[2*i]);
            arrayList.splice(0,3,num);
            i -= 1;
        }
    }   //足し算引き算
    Display.value = num;
}