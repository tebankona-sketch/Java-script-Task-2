 const form = document.querySelector('form');
 const studentNameInput = document.querySelector('#Studentname');
 const submit = document.querySelector('button[type="submit"]');
 const studentGradeInput = document.querySelector('#studentGrade');
 const studentList = document.querySelector('#studentList');
 const studentMarkInput = document.querySelector('#studentMark');

 submit.style.backgroundColor = 'blue';
 submit.style.color = 'white';
 submit.style.cursor = 'pointer';   

 form.addEventListener('submit', function(event) {
     event.preventDefault();
        const studentName = studentNameInput.value;
        const studentMark = parseFloat(studentMarkInput.value);
        const studentGrade = studentGradeInput.value;
        const li = document.createElement('li');
        li.textContent = `${studentName} - Mark: ${studentMark} - Grade: ${studentGrade}`;
        studentList.appendChild(li);   
       
        console.log('Student Name:', studentName);
        console.log('Student Mark:', studentMark);
        console.log('Student Grade:', studentGrade);
        
        let calculatedGrade = '';
        
        if (studentMark >= 80  && studentMark <= 100) 
            {
            calculatedGrade = 'Distinction'; 
        }
         else if (studentMark >= 65 && studentMark < 79) 
            {
            calculatedGrade = 'Merit';
           
        } 
        else if (studentMark >= 50 && studentMark < 64)
             {
            calculatedGrade = 'Pass';
        }
         else if (studentMark <= 49 && studentMark >0) 
            {
            calculatedGrade = 'Fail';
        }
            
         else {
          calculatedGrade = 'Invalid, please enter a mark between 0 and 100.';
        
           
        }
         console.log('calculated Grades:', calculatedGrade);
         
         studentGradeInput.value = calculatedGrade;

         const listItems = document.querySelectorAll('#studentList li');
         
             li.innerHTML = `${studentName} - Mark: ${studentMark} - Grade: ${calculatedGrade} `;
            li.style.color = calculatedGrade === 'Distinction' ? 'green' : calculatedGrade === 'Merit' ? 'green' 
            : calculatedGrade === 'Pass' ?  'green': 'red';
            
            studentList.appendChild(li);

            
            
            studentNameInput.value = '';
            studentMarkInput.value = '';
            studentGradeInput.value = '';
         form.reset();
         
    });
    
