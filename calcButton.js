


function append( _v ) // 数字ボタンが押されたので数字を後ろに追加する
    {
        document.getElementById("inputForm").value += _v
    }

function update( _v ) // input tag を更新する関数
    {
        document.getElementById( 'inputForm' ).value = _v
    }

function runConversion(){
    var formula = document.getElementById("inputForm").value; //ボタン入力でも手入力でもOK！
    if(formula.includes("\neg")){
        formula = formula.replace("\neg" ,"\/neg");
    }
    if(formula.includes("P")){
        formula = formula.replace("P", true);
    }
    if(formula.includes("Q")){
        formula = formula.replace("Q", true);
    }
    if(formula.includes("R")){
        formula = formula.replace("R", true);
    }
    if(formula.includes("甲")){
        formula = formula.replace("甲", true);
    }
    if(formula.includes("乙")){
        formula = formula.replace("乙", true);
    }
    if(formula.includes("丙")){
        formula = formula.replace("丙", true);
    }
    if(formula.includes("丁")){
        formula = formula.replace("丁", true);
    }
    //document.write("入力: " + formula+ "<br>");
    var infix = splitFormula(formula);
    var RPN =  makeRPN(infix);
    //document.write("RPN: " + RPN.join(" ")+"<br>");
    //document.write("計算結果: " + calcRPN(RPN)+"<br>");
    alert(formula+" は "+RPN.join(" ")+" すなわち "+calcRPN(RPN));
}

// ココカラRPN関係
function splitFormula(formula){     //¬(true ∨ false)の場合、"¬", "(", true, "∨", false, ")"になる。infixも同様
    var BoxOfSplitFormula = [];
    formula = formula + " ";
    var buffer ="";
    for(let i = 0; i<formula.length; i++){
        var bufferOfChar = formula.charAt(i);
        if("∧∨→¬()（） 　".indexOf(bufferOfChar) != -1){
            if (buffer === "true") {
                BoxOfSplitFormula.push(true);
            } else if (buffer === "false") {
                BoxOfSplitFormula.push(false);
            } else if (buffer !== "") {
                BoxOfSplitFormula.push(buffer);
            }
            if (bufferOfChar.trim() !== "") BoxOfSplitFormula.push(bufferOfChar);
            buffer="";
        }else{
            buffer = buffer + bufferOfChar;
        }
    }
    if (buffer !== "") {
        if (buffer === "true") BoxOfSplitFormula.push(true);
        else if (buffer === "false") BoxOfSplitFormula.push(false);
        else BoxOfSplitFormula.push(buffer);
    }
    return BoxOfSplitFormula;
}

function makeRPN(infix){        //逆ポーランド記法の式をつくる関数。
/* infixは¬(true ∨ false)の場合、"¬", "(", true, "∨", false, ")"になる。*/
    var RPN = [];               //逆ポーランド記法の配列を空で作成。
    binaryOpr(infix, RPN);      //binaryOpr関数を実行する。
    return RPN;                 //逆ポーランド記法の配列を返す。
}

function binaryOpr(infix, RPN){     //二項演算子を取り扱う関数
    negation(infix, RPN);           /*まず、一回目のnegation関数を実行する。一回目のnegation関数では、"¬"が取り除かれる。"("がinfix[0]になる。
    一回目のnegation関数の再帰呼び出しのときには（まだ.push("¬")はされない）、一回目のfactor関数が実行される。"("が取り除かれる。trueがinfix[0]になる。
    そのなかで、binaryOpr関数が呼び出される。negation関数が実行され、elseの結果factor関数が実行される。
     elseの結果、配列RPNにinfix[0]すなわちtrueが格納される（RPN：true）。.shiftが実行されるため、infix[0]が"∨"になる（negation関数終了）。
     while文に入り、bufferOfCharに"∨"が格納される。if文の条件を満たす。.shiftの結果、infix[0]から"∨"が取り除かれる。falseがinfix[0]になる。
     negation関数が実行される。elseの結果、factor関数が実行され、これもelseであるため、配列RPNにfalseが格納される（RPN：true false）。
     .shiftの結果、infix[0]は")"になる。
     factor関数の実行が終了する。negation関数の実行も終了する。RPNにbufferOfChar、すなわち"∨"を格納する。（RPN：true false ∨）
     while文の二回目のループに入る。bufferOfCharにinfix[0]として")"が格納されるが、if文の条件を満たさないため、ループを止める。ここまでが一回目のbinaryOpr関数の実行である。
     factor関数に戻る。infix[0]が")"であるため、")"が取り除かれる。.shiftを実行するが、この時点でinfix[0]の配列は空になる。ここまでが一回目のfactor関数である。
     negation関数で.push("¬")され、最終的に配列RPNに"¬"が格納される。*/
    while(1){                       //以下、繰り返し処理を行う。
        var bufferOfChar =infix[0];     //bufferOfCharに、infixの最初の要素を格納する。¬(true ∨ false)の場合、"∨"が格納される。
        //繰り返し処理二回目。
        if(bufferOfChar=="∧" || bufferOfChar=="∨" || bufferOfChar=="→"){        //bufferOfCharが∧, ∨, →の場合には、以下を実行する。
            infix.shift();      //infixから配列の最初の要素を取り除く。"∨"を取り除くということ。falseがinfix[0]になる。
            negation(infix, RPN);       //negation関数を実行する。elseの結果、factor関数が実行される。
            // elseの結果、逆ポーランド記法の配列RPNに、infixから配列の最初の要素を取り除き、値を格納する。
        //今回の場合は、falseが格納される（イマ、"true false"の並びになっている）。infix[0]が")"になる（B）。
            RPN.push(bufferOfChar);    //逆ポーランド記法の配列RPNに、bufferOfCharを格納する。今回の場合は、∨が格納される（C）
            // (イマ、"true false ∨"の並びになっている)。
        }else{      //それ以外の場合は、以下を実行する。
            break;      //ループを止める。
        }
    }
}

function negation(infix, RPN){          //単項演算としての否定操作を取り扱う関数。
    if(infix[0] == "¬" || infix[0] =="N" || infix[0]=="\/neg"){                //infixの最初の文字が"¬"であるときには、以下を行う。¬(true ∨ false)の場合、ここにまずたどりつく。
        infix.shift();         //②infixから配列の最初の要素を取り除く。"¬"を取り除くということ。¬(true ∨ false)の場合、"("がinfix[0]になる！
        negation(infix, RPN);      // 関数の再帰呼び出し。結果としてfactor関数を呼び出す。
        RPN.push("¬");         // 逆ポーランド記法の配列に"¬"を格納する（D）。
    } else {                    //それ以外の場合は、以下を行う。
        factor(infix, RPN);     //③factor関数を実行する。
    }
}

function factor(infix, RPN){        //括弧の処理を取り扱う関数。
    if(infix[0]=="("){      //④配列infixの最初の要素が"("であるときには、以下を実行する。
        infix.shift();      // infixから配列の最初の要素を取り除く。
        /* "("を取り除くということ。¬(true ∨ false)の場合、trueがinfix[0]になる。*/
        binaryOpr(infix, RPN); //binaryOpr関数を実行する。
        /*同関数のなかのnegation関数のなかで指定されているfactor関数を実行し、infixから配列の最初の要素を取り除く。
        // すなわち、else以下が実行され、trueを取り除くということ。結果として逆ポーランド記法の配列にtrueを格納する(A)。
         while(1)以下の処理に移行する。infix[0]は"∨"である。*/
        if(infix[0]==")")infix.shift(); //配列infixの最初の要素が")"であるときには、infixから配列の最初の要素を取り除く。
    }else{      //それ以外の場合は、以下を実行する。
        RPN.push(infix.shift());    //⑤逆ポーランド記法の配列RPNに、infixから配列の最初の要素を取り除き、その要素の値を格納する。
        /*今回の場合は、trueが格納される。¬(true ∨ false)の場合、"∨"がinfix[0]になる。*/
    }
}

function calcRPN(formula) {     //引数formulaを計算する関数
    const stack = [];           //まず空の配列stackを用意する
    for (const token of formula) {
        if (typeof token === "boolean") {
            stack.push(token);
        } else {
            switch (token) {
		    case "¬":               //tokenが"¬", "\/neg", "N"の場合（否定の場合）
            case "\/neg" :          
            case "N":{              
            const n = stack.pop();
		    stack.push(lNot(n));
		    break;
            }
            case "∧":{
            const b = stack.pop();
            const a = stack.pop();
            stack.push(lAnd(a, b));
            break;
            }
		    case "∨":{
            const b = stack.pop();
            const a = stack.pop();            
            stack.push(lOr(a, b));
            break;
            }
            case "→":{
            const b = stack.pop();
            const a = stack.pop();
            stack.push(lImp(a, b));
            break;
            }
            }
        }
    }
    return stack.pop();
}

//ココカラ論理演算
function lNot(n){
    return (!n);//否定の操作を処理する。本プログラムでは基本的に"¬"で出力される。
}
function lAnd(a, b) {
    return a && b; // 論理積の操作を処理する。本プログラムでは基本的に"∧"で出力される。
}
function lOr(a, b){
   return a || b; //論理和の操作を処理する。本プログラムでは基本的に"∨"で出力される。
}
function lImp(a, b) {
    return (!a) || b; // 含意の操作を処理する。本プログラムでは基本的に"→"で出力される。
}

