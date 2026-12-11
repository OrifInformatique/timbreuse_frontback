import React, { useEffect, useState } from "react";
import TableLigneResumeLog from "./tableLigneResumeLog";

// Get the necessary variable
// - listStudent    --> List of students
const ListAllStudent = ({
    listStudent = []
}) => {

    return (<>
        <table className="py-3 border sm:min-w-2xl max-w-4xl">
            <tbody className="divide-y-1 divide-gray-500">
                {listStudent.map((student) => (
                    <tr
                        key={student.id}
                        className={"bg-gray-200"}
                    >
                        {/*Component representing a row in the list*/}
                        <TableLigneResumeLog 
                            id={student.id} 
                            surname={student.surname} 
                            name={student.name} 
                            errorFound={student.errorFound} 
                            workTime={student.workTime}
                        />
                    </tr>
                ))}
            </tbody>
        </table>
    </>);
}

export default ListAllStudent;

