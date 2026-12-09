import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { getAdminData, getUserAdminData } from "/src/common/services/dataService";
import ListAllStudent from "./components/listAllStudent";
import { Button, Title, SubTitle } from "@orif-informatique/react-components-library";


/****************************/
/*      ADMINDASHBOARD      */
/****************************/

const AdminDashboard = () => {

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
        async function loadDataAdmin() {
            try {
                const result = await getAdminData(dateDisplayed, idUser);
                setData(result);
                setError(false);
            } catch(err) {
                setError(true);
                setData(null);
            }
        }

        loadDataAdmin();
  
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

    // If no data was found, it displays a loading state
    if (!data) {
        return (<>
            <div className="flex flex-row justify-around">
                <div className="flex flex-col">
                    <Title>{userData ? `${userData.name} ${userData.surname}` : "Loading..."}</Title>
                    <SubTitle>Liste des bénéficiaires</SubTitle>
                </div>
                <Button 
                    className="p-3 md:ml-10" 
                    variant="secondary" 
                    label="Présence du jour" 
                    onClick={() => navigate("/admin-dashboard-daily")}
                />
            </div>         
            <div>Loading...</div>
        </>);
    }

    const nom = userData.surname;
    const prenom = userData.name;
    const listStudent = data.listStudent;


    ////////////////
    //  FRONTEND  //
    ////////////////

    return (<>

        <div className="flex flex-row justify-around">
            <div className="flex flex-col">
                <Title>{nom + " " + prenom}</Title>
                <SubTitle>Liste des bénéficiaires</SubTitle>
            </div>
            
            <Button 
                className="p-3 md:ml-10" 
                variant="secondary" 
                label="Présence du jour" 
                onClick={() => navigate("/admin-dashboard-daily")}
            />
        </div>
    
        <div className="flex justify-center my-8 text-2xl">
            <ListAllStudent 
                listStudent={listStudent}
            />
        </div>

    </>);
}

export default AdminDashboard;