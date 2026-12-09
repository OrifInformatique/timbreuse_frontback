import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@orif-informatique/react-components-library";

// Get the necessary variables :
// - id         --> Id of the user
// - surname    --> Surname of the user
// - name       --> Name of the user
// - presence   --> If the user is present or not ('0' for present, '1' for absent)
// - reason     --> The reason if the user is absent (used if the user is absent and the field is not empty)

const PresenceTableLine = ({
    id = 0,
    surname = "nom",
    name = "prénom",
    presence = null,
    reason = ""
}) => {

    let content;
    let edit = <>   
            <Icon name="meatballs" size="8" />  
        </>

    if (presence === 0) {
        content = <>
            <Icon color="primary" name="check" size="8" />
        </>
    } else if (presence === 1 && reason === "") {
        content = <>
            <Icon color="danger" name="cross" size="8" />
        </>
    } else if (presence === 1 && reason !== "") {
        content = <>
            <Icon color="primary" name="history" size="8" />
        </>
    }

    return (<>

        <div className="flex flex-row">
            <td className="py-4 font-bold text-lg">
                {content}
            </td>
            <td className="py-4 font-bold text-lg">
                {name} {surname}
            </td>
            <Link to={`/admin-dashboard-student/${id}`} className="p-4 text-right">
                {edit}
            </Link>
        </div>
    </>);
}

export default PresenceTableLine;

