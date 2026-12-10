import React, { useEffect, useState } from "react";
import PlanningComponent from "./components/planning";
import { getPlanningData, getPlanningDefaultData } from "./dataService";


/************************/
/*      PLANNING        */
/************************/

const Planning = () => {

    const [planningData, setPlanningData] = useState(null);


    //////////////////
    //  USE_EFFECT  //
    //////////////////

    useEffect(() => {
        async function loadPlanningData() {
            try {
                // getPlanningData() If it's a modification of an existing planning, getPlanningDefaultData() if it's a new planning
                // const data = await getPlanningDefaultData(); 
                const data = await getPlanningData();
                setPlanningData(data);
                console.log("Planning data loaded:", data);
            } catch (error) {
                console.error("Error loading planning data:", error);
            }
        }

        loadPlanningData();
    
    }, []);


    ////////////////
    //  FRONTEND  //
    ////////////////

    return (<>
        <div className="justify-items-center md:justify-center md:min-w-4xl my-10 items-center">
            <PlanningComponent 
                id={planningData?.id_planning || 1} 
                name={planningData?.userName || ""} 
                surname={planningData?.userSurname || ""}
                titlePlanning={planningData?.planningName || ""}
                startingDatePlanning={planningData?.planningDateStart || ""}
                endingDatePlanning={planningData?.planningDateEnd || ""}
                dataPlanning={planningData} 
            />
        </div>
    </>);
}

export default Planning;
