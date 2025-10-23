import React from "react";
import "./Charts.scss";
import Chartbox from "../ChartBox/Chartbox";
import {
  chartBoxUser,
  chartBoxProduct,
  chartBoxConversion,
  chartBoxRevenue,
  bigchartboxData,
} from "../data";
import { barchartboxData } from "../data/BarchartboxData";
import { smailchartboxData } from "../data/SmailchartboxData";
import Barchartbox from "../Barchartbox/Barchartbox";
import Bigchartbox from "../Bigchartbox/Bigchartbox";
import Smailchartbox from "../Smailchartbox/Smailchartbox";

const Charts = () => {
  return (
    <div className="container">
      <div className="grid-layout">
        <div className="box box2">
          <Chartbox {...chartBoxUser} />
        </div>
        <div className="box box3">
          <Chartbox {...chartBoxProduct} />
        </div>
        <div className="box box4">
          <Barchartbox {...barchartboxData} />
        </div>
        <div className="box box5">
          <Chartbox {...chartBoxConversion} />
        </div>
        <div className="box box6">
          <Chartbox {...chartBoxRevenue} />
        </div>
        <div className="box box7">
          <Bigchartbox {...bigchartboxData} />
        </div>
        <div className="box box9">
          <Smailchartbox {...smailchartboxData} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
