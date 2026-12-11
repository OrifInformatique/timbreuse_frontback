import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getAdminData, getUserAdminData } from "/src/common/services/dataService";
import StudentDailyList from "./components/studentDailyList";
import { Button, Title, InputDate } from "@orif-informatique/react-components-library";

/**********************************/
/*      ADMINDASHBOARD-DAILY      */
/**********************************/

const AdminDashboardDaily = () => {
    
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState(false);
    const [idUser] = useState(() => {
        return Number(localStorage.getItem("idUser")) || 2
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
                const result = await getUserAdminData(idUser);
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

    // If no data was found, it displays a result no data
    if (!data || !userData) {

        let date = new Date(dateDisplayed).toLocaleDateString("ch-CH", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric" 
        });

        return (<>
            <div className="flex flex-col md:flex-row justify-items-center md:justify-center md:min-w-4xl my-10 items-center">
                <Title>
                    {userData ? `${userData.name} ${userData.surname}` : "Loading..."}
                </Title>
                <InputDate 
                    stringDate={date} 
                    decrementDate={() => decrementDate(dateDisplayed)} 
                    incrementDate={() => incrementDate(dateDisplayed)} 
                />
                <Button 
                    className="p-3 md:ml-10" 
                    variant="secondary" 
                    label="Voir les bénéficiaires" 
                    onClick={() => navigate("/admin-dashboard")} 
                />
            </div>
            <div>No data found</div>
        </>)
    }

    //////////////////////////////
    //  FUNCTIONS / CONSTANTES  //
    //////////////////////////////

    const nom = userData.surname;
    const prenom = userData.name;
    const listStudent = data.listStudent;
    const days = data.date;
    const readingDate = new Date(days).toLocaleDateString("ch-CH", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Add one day to the date given and return it in the format YYYY-MM-DD
    function addOneDay(dateString) {
        const date = new Date(dateString);
        date.setDate(date.getDate() + 1);

        return reformatDate(date);
    }

    // Remove one day to the date given and return it in the format YYYY-MM-DD
    function removeOneDay(dateString) {
        const date = new Date(dateString);
        date.setDate(date.getDate() - 1);

        return reformatDate(date);
    }

    // Reformat the date to the format YYYY-MM-DD
    function reformatDate(dateToReform) {
        const year = dateToReform.getFullYear();
        const month = String(dateToReform.getMonth() + 1).padStart(2, "0");
        const day = String(dateToReform.getDate()).padStart(2, "0");
        const dateFormated = `${year}-${month}-${day}`;

        return dateFormated;
    }

    // Setter that allows to increment the date displayed by one day
    function incrementDate(stringDate) {
        setDateDisplayed(addOneDay(stringDate));
    }

    // Setter that allows to decrement the date displayed by one day
    function decrementDate(stringDate) {
        setDateDisplayed(removeOneDay(stringDate));
    }

    ////////////////
    //  FRONTEND  //
    ////////////////

    return (<>
        <div className="flex flex-col md:flex-row justify-items-center md:justify-center md:min-w-4xl my-10 items-center">

            {/*Name of the administrator*/}
            <Title>{prenom + " " + nom}</Title>

            {/*Display the day selected (navigation between days is not yet implemented)*/}
            <InputDate 
                stringDate={readingDate} 
                decrementDate={() => decrementDate(dateDisplayed)} 
                incrementDate={() => incrementDate(dateDisplayed)}
            />

            {/*Button that allows navigation to the page containing the list of beneficiaries*/}
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Voire les bénéficiaires" 
                onClick={() => navigate("/admin-dashboard")}
            />
        </div>

        <div className="flex flex-col md:flex-row justify-center py-10 items-center md:items-stretch">

            {/*Display the column of present beneficiaries*/}
            <div className="flex flex-col w-full w-1/6 max-w-3xs min-w-3xs mx-5">
                <StudentDailyList 
                    titleList="Bénéficiaires présents" 
                    listStudent={listStudent} 
                    typeList={0}
                />
            </div>

            {/*Display the column of absent beneficiaries*/}
            <div className="flex flex-col w-full w-1/6 max-w-3xs min-w-3xs mx-5">
                <StudentDailyList 
                    titleList="Bénéficiaires absents" 
                    listStudent={listStudent} 
                    typeList={1}
                />
            </div>

            {/*Display the column of excused beneficiaries*/}
            <div className="flex flex-col w-full w-1/6 max-w-3xs min-w-3xs mx-5">
                <StudentDailyList 
                    titleList="Bénéficiaires excusés" 
                    listStudent={listStudent} 
                    typeList={2}
                />
            </div>
        </div>
        
    </>);
}

export default AdminDashboardDaily;