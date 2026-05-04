       IDENTIFICATION DIVISION.
       PROGRAM-ID. EMPLOYEE-SALARY.

       ENVIRONMENT DIVISION.

       DATA DIVISION.

       FILE SECTION.
       FD  EMP-FILE.
       01  EMP-RECORD.
           05 EMP-ID        PIC 9(5).
           05 EMP-NAME      PIC A(20).
           05 EMP-SALARY    PIC 9(7)V99.

       WORKING-STORAGE SECTION.
       01  WS-TOTAL-SALARY  PIC 9(9)V99 VALUE 0.
       01  WS-AVG-SALARY    PIC 9(9)V99 VALUE 0.
       01  WS-COUNT         PIC 9(5) VALUE 0.
       01  EOF              PIC A(1) VALUE 'N'.

       PROCEDURE DIVISION.

       MAIN-PARA.
           OPEN INPUT EMP-FILE
           PERFORM UNTIL EOF = 'Y'
               READ EMP-FILE
                   AT END
                       MOVE 'Y' TO EOF
                   NOT AT END
                       ADD EMP-SALARY TO WS-TOTAL-SALARY
                       ADD 1 TO WS-COUNT
               END-READ
           END-PERFORM

           IF WS-COUNT > 0
               COMPUTE WS-AVG-SALARY = WS-TOTAL-SALARY / WS-COUNT
           END-IF

           DISPLAY "TOTAL SALARY: " WS-TOTAL-SALARY
           DISPLAY "AVERAGE SALARY: " WS-AVG-SALARY

           CLOSE EMP-FILE
           STOP RUN.
