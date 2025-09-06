//강의 안보고 이미지와 기능만 본 후 만들어보기
// 유저는 할일을 추가할 수 있다.
// 각 할일에 삭제와 체크버튼이 있다.
// 삭제버튼을 클릭하면 할일이 리스트에서 삭제된다.
// 체크버튼을 누르면 할일이 끝난것으로 간주하고 밑줄이간다.
// 끝난 할일은 되돌리기 버튼을 클릭하면 다시 되돌릴 수 있다.
// 탭을 이용해 아이템들을 상태별로 나누어서 볼 수 있다.
// 모바일 버전에서도 확인할 수 있는 반응형 웹이다

//내 생각 정리본
//일단 버튼을 누르면 input타입에 밸류 값을 받아옴
//그 밸류 값을 새롭게 생성할 태그에 집어넣음
//이거에 대한 함수를 만들어놓고
//받아온 밸류 값을 버튼을 눌렀을 때
//아니다
//자 보자 밸류 값을 받아오는 변수를 만들어놓고
//그 밸류값을 받아서 div태그에 넣는 함수를 만들고
//그 함수 안에 확인버튼이랑 삭제버튼은 애초에 만들 수 있는거고 위치값은 그 div객체로 잡아넣음
//어떻게? 애초에 div태그가 생성될 때 스타일을 적용하면 됨. 즉 생성될 때 클래스를 주면서 생성
//그 후에 div태그가 생성되면 css에 써놓은 스타일 적용
//끝난것과 끝나지 않은것은 어떻게 구분하냐? 뭐 disabled로 비활성화만 시킨다고 구분이 되지함
//비활성화 시킬 때 즉 완료 버튼을 누르면 클래스를 추가해서 위의 내용과 마찬가지로 스타일 적용시켜놓고 완료했을 때의 스타일적용
//또한 되돌리기 버튼을 클릭하면 완료버튼 구현과 비슷한 개념으로 만들면되고
//삭제버튼은 그냥 display none을 때려버리면 되는데 문제는 클래스가 같을 수있음 이거는 조금 더 고민

//새롭게 알아본 상식들
//display none보다는 DOM객체에서 완전히 제거 remove()를 사용하는 것이 좋음.
//그리고 멍청했던 사실 html에 리스트를 추가할 공간을 만들지 않음 ㅋㅋㅋㅋ
//탭 기능 연동에대한 생각을 해봐야할듯 즉 모두 진행중 끝남을 눌렀을 때의 계획이없음
//지금 생각나는 대로 짜보면 애초에 처음 생성하면 기본적으로 진행중인거잖아?
//예를 들어 클래스를 처음 생성하는 애한테 ing 이런 클래스를 공통으로 주고
//완료 버튼을 누르면 ing가 사라지고 theend라는 클래스를 추가
//정리하면 모두에는 ing 클래스와 theend라는 클래스를 가진 놈들이 다 나타나고 나머지에는 그 두개가 안나타나게 하면 되는거 아닌가?
//눌렀을 때 dispaly none으로 왜? 어짜피 공통 클래스기 떄문에 관리 하기 편함

//데이터 구조 고려가 부족하다
//할 일들의 상태 관리를 위한 배열이나 객체 구조를 생각해봐야할듯
//버튼 이벤트 처리
//각 할 일마다 생성되는 여러 버튼들을 어떻게 구분해서 이벤트를 처리할지 구체적인 방법이 없음.

// 추가제안
// 고유 식별자- 각할일에 data-id속성이나 고유 클래스명 부여
// 이벤트 위임 부모 컨테이너에서 이벤트를 위임받아 처리
// 상태관리 전체 할 일 목록을 관리하는 배열 생성
// 필터링 함수 탭 클릭 시 상태에 따라 할일을 저장하는 함수

//인풋 태그의 밸류값을 저장
let inputBtn = document.querySelector(".todo-Add-Btn");
//진행 중 div태그
let ingDiv = document.querySelector(".In-progress");
//언더 바
let underBar = document.querySelector(".underBar");
//모두 div태그
let allDiv = document.querySelector(".All");
//끝남 div태그
let endDiv = document.querySelector(".End");
//삭제버튼
let trashBtn = document.querySelector(".trash");
//할일 모아놓는 곳
let listBox = document.querySelector(".todo-list-box");
//완료 버튼
let checkBtn = document.querySelector(".check");

let moveunderBar = document.querySelectorAll(".main-Text");

//어떤 탭을 눌렀는지 즉 boolean 문과 비슷하게 상태관리 용으로 사용하는 것
let currentTab = "all";

moveunderBar.forEach((menu) =>
  menu.addEventListener("click", (e) => moveUnderLine(e))
);

function moveUnderLine(e) {
  underBar.style.left = e.currentTarget.offsetLeft + "px";
  underBar.style.width = e.currentTarget.offsetWidth + "px";
}

//인풋 버튼에 이벤트를 추가한다 클릭이벤트를 추가하는데 클릭되면 익명함수를 호출해라
inputBtn.addEventListener("click", function () {
  //인풋밸류라는 변수를 만들고 그 안에  인풋창에 작성된 밸류값을 저장하는데 trim함수를 사용해 앞뒤 공백을 제거한다.
  const inputValue = document.querySelector(".todo-Input").value.trim();
  //만약에 인풋밸류에 값이 없으면!! false 상태이면
  if (!inputValue) {
    //alert 창을 띄어서 유저를 위협한다!
    alert("할 일을 입력해 주세요!");
    //그리고 밑에거는 실행안되게 리턴 함수 종료
    return;
  }
  //위에 내용이 없으면 div태그를 만들어라 그런데 어떤게 호출될 때? newElement라는 변수가 호출이 될 때 div태그를 만들어라!
  const newElement = document.createElement("div");
  //그리고 newElement에 클래스를 추가해라 어떤? ing라는 내용을 어디에? 상단에 새롭게 생성되는 div태그에
  newElement.classList.add("ing");
  //그런데 newElement에 내용을 써볼까? innerHTML 즉 내용을 백틱 안에 있는 내용을 써라
  newElement.innerHTML = `
    <span class="todo-text">${inputValue}</span>
    <div class='btn-group'>
      <button class="check-btn icon-btn"><i class="fa fa-check check "></i></button>
      <button class="delete-btn icon-btn"><i class="fa fa-trash trash "></i></button>
    </div>
  `; //이 백틱 안의 inputvalue값은 유저가 인풋창에 작성한 내용이 들어갈 것이다.

  //아까 리스트들이 생성될 묶음에 추가해라 어떤걸? ()이 안에 있는 newElement를
  //newElement는 div태그에 class는 ing를 가지고 있고 그 안에 innerHTML의 내용이 들어간 요소이다.
  listBox.appendChild(newElement);

  //선택해라 누구를 인풋창의 밸류값을 선택해서 그 안의 값을 비워라
  document.querySelector(".todo-Input").value = "";

  // 내가 모두를 선택했으면 sortTodos 라는 함수를 실행해라
  if (currentTab === "all") {
    sortTodos();
  }
});

function sortTodos() {
  //list box라는 div태그의 자식 요소(할일 아이템)을 배열로 복사해서 새로운 배열을 만드는 것
  //listBox.children은 유사배열 배열은 아님. 그런데 Array.from을 작성해서 진짜 배열로 번환
  //이 상태에서 item이라는 것을 쓰면 즉 listbox안의 내용 상단의 백틱태그로 준 자식들이 배열로 들어오는 것이다.
  const items = Array.from(listBox.children);
  // 모두 display를 ''로 복구 후 정렬
  //addEventListner랑 동일함 foreach라는 콜백함수를 사용하는 것.(익명함수)
  //화살표함수는 function을 생략할 수 있다.
  // 또한 매개변수가 한개인 경우 소괄호를 생략할 수 있다.즉 (item) => 이 부분을 item => 이렇게 바꿔서도 사용 가능하다.
  //그냥 item이라는 매개변수를 가졌고 forEach에서 실행되는 콜백함수
  //이곳의 매개변수에는 무엇이 들어가냐? 즉 foreach를 쓰는 콜백함수에서 매개변수 부분에는
  //상단의 items 즉 변수 items의 배열 값이 들어간다
  //forEach가 배열의 요소를 하나씩 꺼내서 item에 자동으로 넣어준다.
  items.forEach((item) => {
    //무엇이 실행되느냐?
    //배열에 아이템이 즉 items의 배열 안에 ing나 end라는 클래스 리스트가 있으면
    if (item.classList.contains("ing") || item.classList.contains("end")) {
      //그 아이템의 display를 기본값으로 돌려놓음.
      // '' 이 뜻이 기본값으로 돌려놓는다.
      //아 즉 삭제버튼을 클릭하면 ing end라는 클래스가 없을테니까
      //둘 중 하나라도 있으면 내 화면에 보여라
      item.style.display = "";
    }
  });
  //즉 filter는 배열의 요소를  필터링
  //할일 리스트를 필터링할건데 어떤걸? 내 할일리스트에서 클래스 이름이 ing인 요소를 필터링한다. 이말임
  //하단도 똑같이 작동
  //ingItems 라는 변수를 만들고 할일 리스트에서 ing클래스를 가진 요소를 픽
  const ingItems = items.filter((item) => item.classList.contains("ing"));
  //이곳에서는 endItems를 만들고 할일 리스트에서 end클래스를 가진 요소를 픽
  const endItems = items.filter((item) => item.classList.contains("end"));
  //스프레드 문법 두 배열을 펼쳐서 하나의 배열로 만들어주는 역할임
  //즉 진행중인 아이템을 위로 끝난 아이템은 밑으로 순서로 배치 어디서? 새로운 배열에서
  //foreach로 계속해서 아이템들을 확인해서 위치를 맞춤. 누구를?
  //리스트박스에 자식 요소들의 아이템들을
  [...ingItems, ...endItems].forEach((item) => listBox.appendChild(item));
}

// 모두 탭 클릭 시 정렬 적용
//allDiv 모두탭에서 클릭 이벤트가 생길 경우
allDiv.addEventListener("click", function () {
  //언더바의 스타일을 left -1px 옮김
  //이거는 왜 지시했냐?
  //결국에 underBar가 다른 곳으로 가면 이쪽으로 와야하기에
  moveUnderLine({ currentTarget: allDiv });
  //allDiv DOM객체가 눌렸다는건 애초에 모두 라는 div태그를 눌렀기에 all로 변경 밑 확인 작업
  currentTab = "all";

  //쿼리셀렉터올은 CSS 선택자와 일치하는 '모든 요소'를 반환합니다.
  //결국에 todolistbox 클래스를 가진 요소의 직계 자식인 모든 div태그를 선택해서 forEach 돌림.
  //여기서 매개변수 item은 쿼리셀럭터올로 선택된 div 요소 하나하나를 의미함.
  document.querySelectorAll(".todo-list-box > div").forEach((item) => {
    //그래서 익명함수 => 화살표함수로 만들었는데
    //만약에 item(내 div)클래스 리스트에 ing 또는 end 가 있으면
    if (item.classList.contains("ing") || item.classList.contains("end")) {
      //아 item(선택된 div)에 스타일 디스플레이를 기본으로 만들어라.
      //여기서 기본이라 함은 none이 아니라 미리 설정해둔값이 block이라면 block일것이고 inline 이면 inline으로 설정
      item.style.display = "";
    } else {
      //그게 아니면 없애
      item.style.display = "none";
    }
  });
  //그리고 나서 이 함수를 실행하는데 얘는 요약하면
  //아이템들을 배열로 만들어서 쳐박혀있는거를 정리하는 함수이다.
  sortTodos();
});
//자 위랑 비슷합니다.
//이거는 진행중 버튼을 눌렀을 때 마찬가지로 클릭이벤트가 일어나면
ingDiv.addEventListener("click", function () {
  //언더바 위치 지정해둔 곳으로 이동해주고
  moveUnderLine({ currentTarget: ingDiv });
  //currentTab 즉 기존에 All이였던 파트를 ing로 변환을 해서 현재 이친구는 진행중 파트에 있다 라는거를 증명할 요소를 하나 더 만들어줘서 선언해주고
  currentTab = "ing";
  //선택합니다 위랑 똑같이 div태그를 그리고 foreach로 아이템들을 하나하나 확인을 해서 item이라는 매개변수에 집어넣고
  document.querySelectorAll(".todo-list-box > div").forEach((item) => {
    //여기 조건문과 수식에 사용합니다
    //여기는 다른 부분이 상단은 전체 요소를 보여줘야 되기 때문에 어쩔 수 없이 ing나 end 둘 중 하나라도 있으면 보여라인데
    //여기서는 진행중 즉 ing라는 클래스를 가진 요소만 들어올 수 있기에 ing요소를 가지고 있는 애들은 보여주고
    if (item.classList.contains("ing")) {
      item.style.display = "";
    } else {
      //그게 아니다 즉 이 부분에서는 end 클래스만 가지고 있으면 얘는 보이지마라 라는 것임.
      item.style.display = "none";
    }
  });
});
//그러면? end 이 친구는 어떨까?
//똑같은데 아이템만 ing에서 end로 바꾸면 끝
endDiv.addEventListener("click", function () {
  moveUnderLine({ currentTarget: endDiv });
  currentTab = "end";
  document.querySelectorAll(".todo-list-box > div").forEach((item) => {
    if (item.classList.contains("end")) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});

//자 리스트박스에 클릭 이벤트가 생길건데
listBox.addEventListener("click", function (e) {
  //이곳에서의 매개변수는 클릭 했을 때의 이벤트값이 자동으로 들어오는 것임.

  //내 클릭된 개체의 아이템을(e.target)
  //타고 올라갔더니 그 아이템이 삭제버튼이거나, 그 자식 요소 일 경우
  //부모 방향으로 올라가면서 deletebtn을 찾아라
  //즉 삭제버튼을 클릭했을 때만 아래 코드가 실행
  //내가 딜리트버튼을 눌렀으니까 삭제가 되는건데 왜 부모요소를 찾냐?
  //그 이유는 부모요소를 클릭한게 아니라 그 안에 들어있는 아이콘을 클릭했을 가능성이 있기 때문이다.
  //그렇게 부모 방향으로 올라가 찾으면 결국 삭제버튼을 찾게 되는 것이고
  //그래서 조건식이 저렇게 써져있으면 삭제버튼을 누르거나, 그 자식요소를 눌렀을 때 모두 참이 됨.
  //클릭 위치가 다양할 수 있어 이렇게 처리
  if (e.target.closest(".delete-btn")) {
    //클릭된 요소에서 부모방향으로 올라가면서 ing클래스를 가진 div를 찾아서 todoItem에 집어넣고
    const todoItem = e.target.closest(".ing");

    //만약 투두아이템이 있으면
    //그 아이템을 삭제해라
    if (todoItem) {
      todoItem.remove();
    }
  }
});

//리스트 박스에 클릭 이벤트를 넣을건데
//e라는 매개변수는 클릭 이벤트가 생겼을 때에 객체가 전달되니 동일하고
listBox.addEventListener("click", function (e) {
  //todoItem에 값을 집어넣을건데 어떤걸 집어넣을거냐?
  //클릭한 e라는 객체의 DOM 요소를 선택해서(여기까지가 e.target)
  //그래서 그 e.target요소로부터 위로(부모방향) 거슬러 올라가 클래스 ing,end 라는 클래스를 가진 요소를 찾아낸다.
  const todoItem = e.target.closest(".ing, .end");
  //그 아이템이 없으면 리턴
  if (!todoItem) return;

  //만약 리턴이 안되면 아래 코드를 실행하는데
  // 체크버튼 클릭
  //만약에 내가 누른 타겟이 체크버튼이나 그 자식 요소를 선택해 그것을 타고 체크버튼으로 가서 결국 그게 눌렸을 때
  if (e.target.closest(".check-btn")) {
    //그 그 아이템에 클래스 리스트에서 ing삭제
    todoItem.classList.remove("ing");
    // end 추가
    todoItem.classList.add("end");
    // 그 아이템의 백그라운드 컬러 회색으로 변경
    todoItem.style.backgroundColor = "#1a1a19";
    // 글자색 변경
    todoItem.style.color = "#fffcfb";
    //그 아이템의 텍스트데코레이션을 가운데 줄 긋기로 변경
    todoItem.querySelector(".todo-text").style.textDecoration = "line-through";

    // 체크버튼 완전히 제거, 되돌리기버튼 체크버튼 자리에 추가
    //그리고 나서 버튼 그룹이라는 변수를 만들고 그 안에 버튼 두개다 집어넣고(클래스 버튼그룹은 버튼을 묶어둔 div태그이다)
    const btnGroup = todoItem.querySelector(".btn-group");
    //체크버튼은 따로 빼서 체크버튼을 선택한 다음
    const checkBtn = btnGroup.querySelector(".check-btn");
    //만약에 체크버튼이 있으면 체크버튼을 리무브하고 왜? 여기는 체크버튼이 눌렸을 때니까
    if (checkBtn) checkBtn.remove();

    //새로운 변수에다가 언도버튼을 집어넣고나서(여기서 언도버튼이란 새로고침버튼이 아니라 되돌리기 버튼)
    let undoBtn = btnGroup.querySelector(".undo-btn");
    //만약에 언도 버튼이 없으면
    if (!undoBtn) {
      //버튼이라는걸 새로만들고
      undoBtn = document.createElement("button");
      //클래스를 추가해준 후
      undoBtn.className = "undo-btn icon-btn";
      //안에 폰트어썸에서 받아온 i태그를 집어넣는다.
      undoBtn.innerHTML = '<i class="fa fa-undo"></i>';
      //insertBefore을 사용해서 btnGroup은 새로운 노드를 삽입할 부모노드
      //되돌리기버튼을 넣을건데 어디에? 버튼그룹에 퍼스트차일드 즉 체크버튼 자리에 되돌리기버튼 삽입
      btnGroup.insertBefore(undoBtn, btnGroup.firstChild); // 체크버튼 자리에 넣기
    }

    // 진행중 탭일 때 end로 바뀐 아이템 바로 숨김
    // 진행중 탭이면
    if (currentTab === "ing") {
      //아이템숨기기
      todoItem.style.display = "none";
      //왜 숨겨야되냐?
      //이 코드가 체크버튼을 클릭했을 때 실행되는 부분에 존재
      //즉, 할 일을 완료 처리할 때의 로직이기에
      //완료버튼을 눌렀는데 진행중 탭이 보이면 이상하니 없애버림
    }
    //모두 탭이면
    // 모두 탭일 때 정렬 즉시 적용
    if (currentTab === "all") {
      //정렬 적용
      //마찬가지로 여기서는 모두 탭이니까 만약 완료하면
      //완료 된 아이템은 밑으로 내려가게 정렬해주는 함수 적용
      sortTodos();
    }
  }

  // 되돌리기버튼 클릭
  //만약에 클릭된 버튼이 되돌리기 버튼이거나, 그 자식 요소 즉 i태그일 경우
  if (e.target.closest(".undo-btn")) {
    //end 클래스를 지우고
    todoItem.classList.remove("end");
    //ing 클래스를 추가
    //왜 ? 되돌리기버튼을 눌렀다는건 다시 진행중인 것으로 돌아가기 때문
    todoItem.classList.add("ing");
    //백그라운드 컬러 스타일을 기본값으로 변경
    //즉 완료했을 때 회색으로 변화는걸 바꾸기 위해
    todoItem.style.backgroundColor = "";
    //이것 또한 다시 기존 상태로 되돌리기
    todoItem.querySelector(".todo-text").style.textDecoration = "";
    //글자색 되돌리기
    todoItem.style.color = "";

    // 되돌리기버튼 제거, 체크버튼 다시 추가
    //버튼 그룹을 다시 선택
    const btnGroup = todoItem.querySelector(".btn-group");
    //되돌리기버튼을 선택
    const undoBtn = btnGroup.querySelector(".undo-btn");
    //만약에 되돌리기버튼이 있으면 지워라
    if (undoBtn) undoBtn.remove();

    //체크버튼이라는 변수를 만들어서 체크버튼을 넣는다.
    let checkBtn = btnGroup.querySelector(".check-btn");
    //만약 체크버튼이 없으면
    if (!checkBtn) {
      //체크버튼이라는 변수에 버튼을만들고
      checkBtn = document.createElement("button");
      //그 버튼에 클래스넣고
      checkBtn.className = "check-btn icon-btn";
      //그 버튼에 폰트어썸 코드넣고
      checkBtn.innerHTML = '<i class="fa fa-check check "></i>';
      //버튼 그룹이라는 부모 요소에서 체크버튼을 넣을건데 어디에? 버튼그룹 퍼스트차일드(현재 상단의 if문때문에 이곳에서는
      //새로고침 버튼이 들어가있음, 즉 새로고침을 없애고 체크버튼 삽입
      btnGroup.insertBefore(checkBtn, btnGroup.firstChild); // 항상 첫번째 위치
    }

    // 끝남 탭일 때 ing로 바뀐 아이템 바로 숨김
    //현재 코드의 위치가 되돌리기버튼을 눌렀을 때 일어나는 코드이기 때문에
    if (currentTab === "end") {
      //끝남 탭에 있다면 할일 리스트가 보이면 안되기에 사라져라!
      todoItem.style.display = "none";
    }
    // 모두 탭일 때 정렬 즉시 적용
    if (currentTab === "all") {
      //이곳에서는 끝남에서 진행중으로 바뀌었기에 모두 탭에서
      //상단으로 정렬
      sortTodos();
    }
  }

  // 삭제버튼 클릭 (진행중/완료 모두 삭제)
  if (e.target.closest(".delete-btn")) {
    const todoItem = e.target.closest(".ing, .end");
    if (todoItem) {
      todoItem.remove();
      if (currentTab === "all") {
        sortTodos();
      }
    }
  }
});

document.querySelector(".todo-Input").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    inputBtn.click();
  }
});
