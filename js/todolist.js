let todoList = [];

function addtodo(){
            const inputElement = document.querySelector('.js-input');
            const name = inputElement.value;
            todoList.push(name);
            console.log(todoList);
            inputElement.value = '';

         }

 let todoList2 = [];
 function addtodo2(){
               const inputElement = document.querySelector('.js-input2');
               const name = inputElement.value;
               todoList2.push(name);
               console.log(todoList2);
               inputElement.value = '';

            renderTodoList();
         }
      

 function renderTodoList(){
      let todoListHTML = '';
         for(let i=0;i<todoList2.length;i++){
            const todo = todoList2[i];
            const html = `<p>${todo} </p>`;
            todoListHTML += html;
                     
         }
         document.querySelector('.js-todo-list').innerHTML =   todoListHTML;
      }
      
let todoList3 = [{
          name : '',
          dueDate:''
       }];

function addtodo3(){
         const inputElement= document.querySelector('.js-input3');
         const name =inputElement.value;
         const dateinputElement= document.querySelector('.js-due-date-input');
         const dueDate = dateinputElement.value;
               
         todoList3.push({ name,dueDate});
               
               inputElement.value = '';
               dateinputElement.value = '';

            renderTodoList2();
         }

 

                
 function renderTodoList2(){
   let todoListHTML = '';
   todoList3.forEach(function(todoObject,index){
  
            const name = todoObject.name;
            const dueDate = todoObject.dueDate;
         const html = `
         <div> ${name}</div>
         <div> ${dueDate}</div>
         <button class = "delete-button" onclick = "todoList3.splice(${index},1);
         renderTodoList2();">Delete
         </button>
      `;
   todoListHTML += html;
   });
    
/*for(let i=0;i<todoList3.length;i++){
            const todoObject = todoList3[i];
            const name = todoObject.name;
            const dueDate = todoObject.dueDate;
         const html = `
         <div> ${name}</div>
         <div> ${dueDate}</div>
         <button class = "delete-button" onclick = "todoList3.splice(${i},1);
         renderTodoList2();">Delete
         </button>
      `;
   todoListHTML += html;
                  
         }*/
   
         document.querySelector('.js-todo-list2').innerHTML =   todoListHTML;
      }



  
document.querySelector('.js-add-button').addEventListener('click',()=>{
         addtodo();
      });
     
document.querySelector('.js-add-button2').addEventListener('click',()=>{
         addtodo2();
      });
document.querySelector('.js-add-button3').addEventListener('click',()=>{
         addtodo3();
      });
      
            