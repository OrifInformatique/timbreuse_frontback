import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAdminData } from "/src/common/services/dataService";
import { Button, Title } from "@orif-informatique/react-components-library";

/*********************************************/
/*      ADMINDASHBOARD-STUDENT_ERROR_PAGE    */
/*********************************************/

const AdminDashboardStudentErrorPage = () => {

    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState(false);  
    const [idUser] = useState(() => {
        return Number(localStorage.getItem("idUser")) || 1
    });
    const [dateDisplayed, setDateDisplayed] = useState(() => {
        return localStorage.getItem("selectedDate") || "2026-01-19"
    });     
    
    //////////////////
    //  USE_EFFECT  //
    //////////////////
  
    useEffect(() => {
        localStorage.setItem("selectedDate", dateDisplayed);

        // Load all the data for the selected date and the admin user ID
        async function loadData() {
            try {
                const result = await getAdminData(dateDisplayed, idUser);
                setData(result);
                setError(false);
            } catch(err) {
                setError(true);
                setData(null);
            }
        }

        loadData();

    }, [dateDisplayed, idUser]);

    useEffect(() => {
        localStorage.setItem("idUser", idUser);

        // Load all the data for the admin user ID (JSON affiliated only contains the ID, name and surname of the admin user)
        async function loadDataUser() {
            try {
                const result = await getUserData(idUser);
                setError(false);
                setUserData(result);
            } catch(err) {
                setError(true);
                setUserData(null);
            }              
        }

        loadDataUser();

    }, [idUser]);  
  

    /////////////////////
    //  NO DATA FOUND  //
    /////////////////////

    // If no data was found, it displays a loading message
    if (!data) {
        return (<>
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Retour" 
                onClick={() => navigate("/admin-dashboard")}
            />
            <div>Loading...</div>
        </>);
    }

    // Get the ID used in the URL route and go search for the corresponding beneficiary in the data
    const { id } = useParams();
    const student = data.listStudent.find(
        (s) => s.id === Number(id)
    );

    // If no beneficiary corresponds to the ID, it displays that the beneficiary is not found
    if (!student) {
        return (<>
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Retour" 
                onClick={() => navigate("/admin-dashboard")}
            />
            <div>Beneficiary not found</div>
        </>); 
    }

    
    ////////////////
    //  FRONTEND  //
    ////////////////

    return (<>

        {/*Title of the page*/}
        <div className="flex flex-row justify-center my-10 items-center">
            <Title>{student.name + " " + student.surname}</Title>
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Retour" 
                onClick={() => navigate("/admin-dashboard")}
            />
        </div>    
        
        <div className="flex justify-center w-full mt-20">
            <div className="flex flex-col text-2xl bg-gray-300 min-w-1/3 max-w-2/3 border border-gray-500">
                
                {/*Show if the balance of the beneficiary is positive or negative*/}
                <div className="flex flex-row justify-between p-5">
                    <div>{student.errorFound === 0 ? "✅" : "⚠️"}</div>
                    <div className="flex flex-row">
                        <div className="mr-2">
                            Balance :    
                        </div> 
                        <div className={student.workTime.startsWith("+") ? "text-green-500" : "text-red-500"}>
                            {student.workTime}
                        </div>
                    </div>
                </div>

                {/*Show if there is an anomaly in the beneficiary's account*/}
                <div className="p-5">
                    Anomalie : {student.whatError !== "" ? student.whatError : "-"}
                </div>

                {/*If a anomaly was found, it show at what day she was found*/}
                <div className="p-5">
                    Quand : {student.whenError ? 
                                new Date(student.whenError).toLocaleDateString("fr-CH", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                }) : "-"}
                </div>
            </div>
        </div>

    </>);
}

export default AdminDashboardStudentErrorPage;
