function checkVowels(){
    
    var text = document.getElementById("inputtext").value;
    var VowelCount =0;
    //convert it into a lowercase
    text = text.tolowercase();
    for(var i=0;i<text.length;i++){
        var char =text.charAt(i);
        if(isVowel(char))
            {
                VowelCount++;
        }

    }
    var Result= document.getElementById("Result");
    Result.textContent="Total vowels :"+ VowelCount;

}
function isVowel(char){
    var vowels =['a','e','i','o','u'];
    return vowels.include(char);
}
