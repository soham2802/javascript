function checkPalindrome() {
  let s = document.getElementById("text").value;
  let reverse = s.split("").reverse().join("");

  if (s == reverse) {
    document.getElementById("result").innerHTML = "✅ It's a Palindrome";
  } else {
    document.getElementById("result").innerHTML = "❌ Not a Palindrome";
  }
}
