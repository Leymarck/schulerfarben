 const students = [
      { registration: "4083974", name: "ANA CECILIA DE ARAUJO SANTANA", grades: [10,"-","-","-"] },
      { registration: "4142192", name: "ANA LIA PEREIRA DO NASCIMENTO", grades: [10,"-","-","-"] },
      { registration: "4142098", name: "ANA SAMILA FERREIRA DO NASCIMENTO", grades: [6,"-","-","-"] },
      { registration: "4142208", name: "EMILLY LAVIGNE MOURA RODRIGUES", grades: [10,"-","-","-"] },
      { registration: "4082050", name: "EVELLYN CRISTILEN DE FREITAS BARROS", grades: [10,"-","-","-"] },
      { registration: "4202579", name: "FRANCISCO WESLEY DA SILVA SANTOS", grades: [7,"-","-","-"] },
      { registration: "4075210", name: "GUILHERME GOMES DE CARVALHO", grades: [7,"-","-","-"] },
      { registration: "4142140", name: "ITALO DE OLIVEIRA NASCIMENTO", grades: [10,"-","-","-"] },
      { registration: "4142250", name: "JOAO ERBERSON DOS SANTOS DE ARAUJO", grades: [9,"-","-","-"] },
      { registration: "4075452", name: "JOAO VICTOR MENDES DE SOUSA", grades: [10,"-","-","-"] },
      { registration: "4093925", name: "JULIA MARIA MOURA DE ASSIS", grades: [10,"-","-","-"] },
      { registration: "4463405", name: "MARIA CLARA ANASTACIO DUTRA", grades: [8,"-","-","-"] },
      { registration: "4143443", name: "MARIA LOHANNY DA SILVA FERREIRA", grades: [10,"-","-","-"] },
      { registration: "4339027", name: "RYAN NASCIMENTO TEIXEIRA" , grades: [9,"-","-","-"] },
      { registration: "4075442", name: "SUIANY DE ALMEIDA MAGALHAES" , grades: [10,"-","-","-"] },
      { registration: "3698492", name: "VITORIA DE MATOS SILVA", grades: [0,"-","-","-"]},
      { registration: "4081643", name: "ZACARIAS DE SOUSA VIEIRA", grades: [8,"-","-","-"] }
    ];

    /*
    ==================================================
    REGRAS DE NEGÓCIO
    ==================================================
    */

    function findStudentByRegistration(registration) {
      return students.find(student => {
        return student.registration === registration;
      });
    }

    function parseGrade(grade) {
      if (grade === "-" || grade === null || grade === undefined) {
        return null;
      }

      const numeric = Number(grade);
      return Number.isFinite(numeric) ? numeric : null;
    }

    function calculateAverage(grades) {
      const parsedGrades = grades.map(parseGrade);

      if (parsedGrades.some(grade => grade === null)) {
        return null;
      }

      const total = parsedGrades.reduce((sum, grade) => {
        return sum + grade;
      }, 0);

      return total / parsedGrades.length;
    }

    /*
    ==================================================
    CORES DAS MÉDIAS
    ==================================================
    */

    function getGradeColor(firstPeriodGrade) {
      const grade = parseGrade(firstPeriodGrade);

      if (grade === null) {
        return "#000000";
      }

      if (grade >= 1 && grade <= 2) {
        return "#ff0000";
      }

      if (grade >= 3 && grade <= 4) {
        return "#ff8800";
      }

      if (grade >= 5 && grade <= 6) {
        return "#ffd000";
      }

      if (grade >= 7 && grade <= 8) {
        return "#008000";
      }

      return "#0066ff";
    }

    /*
    ==================================================
    INTERFACE
    ==================================================
    */

    function renderStudent(student, container) {

      const average = calculateAverage(student.grades);
      const averageText = average === null ? "-" : average.toFixed(1);
      const backgroundColor = getGradeColor(student.grades[0]);

      container.innerHTML = `
        <div class="student-card">

          <div
            class="student-name"
            style="background:${backgroundColor}"
          >
            ${student.name}
          </div>

          <table>

            <thead>
              <tr>
                <th>Disciplina</th>
                <th>1° B</th>
                <th>2° B</th>
                <th>3° B</th>
                <th>4° B</th>
                <th>Média</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Língua Portuguesa</td>

                <td>${student.grades[0]}</td>
                <td>${student.grades[1]}</td>
                <td>${student.grades[2]}</td>
                <td>${student.grades[3]}</td>

                <td>${averageText}</td>
              </tr>
            </tbody>

          </table>

        </div>
      `;
    }

    function renderNotFound(container) {

      container.innerHTML = `
        <div class="not-found">
          Matrícula não encontrada
        </div>
      `;
    }

    /*
    ==================================================
    CONTROLE DA APLICAÇÃO
    ==================================================
    */

    const registrationInput =
      document.getElementById("registrationInput");

    const studentCard =
      document.getElementById("studentCard");

    function handleSearch(event) {

      if (event.key !== "Enter") {
        return;
      }

      const registration =
        registrationInput.value.trim();

      const student =
        findStudentByRegistration(registration);

      if (!student) {
        renderNotFound(studentCard);
        return;
      }

      renderStudent(student, studentCard);
    }

    registrationInput.addEventListener(
      "keydown",
      handleSearch
    );