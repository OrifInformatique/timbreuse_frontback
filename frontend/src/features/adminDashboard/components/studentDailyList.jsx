import React, { useEffect, useState } from "react";
import PresenceTableLine from "./presenceTableLigne";

// Get the necessary variables
// - titleList      --> Title of the list
// - listStudent    --> List of students
// - typeList       --> The type of list (0 for present, 1 for absent, 2 for excused)
const StudentDailyList = ({
    titleList = "Nom de la liste",
    listStudent = [],
    typeList = 0
}) => {

    return (<>
        <div className="py-2 font-bold text-xl text-blue-600 text-center md:text-left">{titleList}</div>
        <table className="flex flex-row justify-center bg-gray-300 border border-gray-400">
            <tbody className="">
                {listStudent.map((student) =>(
                    <tr
                        key={student.id}
                    >
                        {typeList === 0 ?
                            student.presence === 0 ? 
                                <PresenceTableLine 
                                    id={student.id} 
                                    surname={student.surname} 
                                    name={student.name} 
                                    presence={student.presence} 
                                    reason={student.reason}
                                />
                            : ""
                        
                        : typeList === 1 ?
                            student.presence === 1 && student.reason === "" ? 
                                <PresenceTableLine 
                                    id={student.id} 
                                    surname={student.surname} 
                                    name={student.name} 
                                    presence={student.presence} 
                                    reason={student.reason}
                                />
                            : ""
                        
                        : typeList === 2 ?
                            student.presence === 1 && student.reason !== "" ? 
                                <PresenceTableLine 
                                    id={student.id} 
                                    surname={student.surname} 
                                    name={student.name} 
                                    presence={student.presence} 
                                    reason={student.reason}
                                />
                            : ""
                        
                        : ""}
                    </tr>
                ))}
            </tbody>
        </table>
    </>);
}

export default StudentDailyList;

