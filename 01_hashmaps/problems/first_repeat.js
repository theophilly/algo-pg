rray = [2, 5, 1, 2, 3, 5, 1, 2, 41];
//It should return 2;

arr = [2, 1, 1, 2, 3, 5, 1, 2, 4];
//It should return 1

findFirstRepeat = (arr) => {
  const checkedMap = new Map();
  val = undefined;
  arr.some((element) => {
    if (checkedMap.has(element)) {
      val = element;
      return element;
    } else {
      checkedMap.set(element, true);
      return false;
    }
  });
  console.log(val);
};

findFirstRepeat(rray);
