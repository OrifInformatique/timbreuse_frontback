import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAdminData } from "/src/common/services/dataService";
import TableDailyHour from "./components/tableDailyHour";
import LabelPresence from "./components/labelPresence";
import { Button, Title } from "@orif-informatique/react-components-library";

/****************************************************/
/*      ADMINDASHBOARD-STUDENT_PRESENCE_PAGE        */
/****************************************************/

const AdminDashboardStudentPresentPage = () => {

    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [idUser] = useState(() => {
        return Number(localStorage.getItem("idUser")) || 1});
    const [dateDisplayed, setDateDisplayed] = useState(() => {
        return localStorage.getItem("selectedDate") || "2026-01-19"});
  

    //////////////////
    //  USE_EFFECT  //
    //////////////////

    useEffect(() => {
        getAdminData(dateDisplayed, idUser).then(setData);
    }, [dateDisplayed]);

    useEffect(() => {
        localStorage.setItem("selectedDate", dateDisplayed);
    }, [dateDisplayed]);

    useEffect(() => {
        localStorage.setItem("idUser", idUser);
    }, [idUser]);

    // Get the ID used in the URL route and go search for the corresponding beneficiary in the data
    const {id} = useParams();
    

    /////////////////////
    //  NO DATA FOUND  //
    /////////////////////

    // If no data was found, it displays a loading
    if (!data) {
        return (<>
            <div>Loading...</div>
        </>);
    }

    const student = data.listStudent.find(
        (s) => s.id === Number(id)
    );

    // If no beneficiary corresponds to the id, it displays that the beneficiary is not found
    if (!student) {
        return(<>
            <div>Beneficiary not found</div>
        </>);
    }


    ////////////////
    //  FRONTEND  //
    ////////////////

    return (<>
        <div className="flex flex-row justify-center my-10 items-center">
            <Title>{"Présence : " + student.name + " " + student.surname}</Title>
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Présence du jour" 
                onClick={() => navigate("/admin-dashboard-daily")}
            />
        </div>   

        <div className="flex flex-col md:flex-row items-center md:justify-center my-20 md:py-20 md:contend-around gap-5">

            {/*Show the state of the user's presence, whether they are present, absent, or excused*/}
            <LabelPresence 
                studentPresence={student.presence} 
                studentReason={student.reason}
            />

            {/*This div contains a component that displays the requested working hours for the day and the actual working time in real-time*/}
            <div className="flex mx-5">
                <TableDailyHour 
                    dailyHourNeeded={student.dailyHourNeeded} 
                    dailyLogs={student.dailyLogs}
                />
            </div>
        </div>
    </>);
}

export default AdminDashboardStudentPresentPage;
