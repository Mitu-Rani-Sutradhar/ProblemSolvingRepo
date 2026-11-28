// Problem 8: Check Palindrome
function checkPalindrome(str){
    let reverse = str.split('').reverse().join('');
    return str === reverse;
}
console.log(checkPalindrome('hihihi'));
console.log(checkPalindrome('hihih'));