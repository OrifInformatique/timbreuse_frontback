import React, { useEffect, useState } from "react";

// Get the necessary variables
// - titre      --> text to display
const Subtitle = ({
    sousTitre = "sous-titre"
}) => {

    return (<>
        <p className="font-bold text-2xl">{sousTitre}</p>
    </>);
}

export default Subtitle;

