function greet(name) {
  let message = '';
  switch (name) {
    case 'taro':
      message = 'こんにちは';
      break;
    case 'jhon':
      message = 'hello';
      break;
    default:
      console.log('登録なし');
      break;
  }
  console.log(message)
  //return message;
}
greet('taro');
greet('jhon');
greet('nono');