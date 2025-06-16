import React from "react";

// @Author Baligh ZOGHLAMI
/*
 ??? StepsProgressionBar Component displays a progression bar with steps.
 *
 * @param {Array} props.steps - Array of steps
 * @param {number} props.currentStepIndex - Index of the current step
 * step object  : {title : String , icon : ReacComponent}
 * @returns {JSX.Element} - Rendered React component.
 */
const StepsProgressionBar = ({ steps, currentStepIndex }) => {
  return (
    <div className="flex w-fit gap-2 ">
      {steps.map((step, index) => {
        return (
          <div
            key={index}
            className={` flex items-center justify-center space-x-1 py-1 border-2 border-sushi-300  rounded-lg ${
              currentStepIndex === index + 1
                ? "bg-greenTW text-white border-none px-6"
                : "px-2.5"
            }`}
          >
            <div
              className={`
            ${
                currentStepIndex === index + 1
                  ? "bg-greenTW fill-white"
                  : "fill-gray-500"
              } ${
                currentStepIndex > index + 1 ? "bg-greenTW/20" : ""
              } p-2 rounded-lg`}
            >
              <step.icon
                className={`${
                  currentStepIndex === index + 1
                    ? "bg-greenTW fill-white"
                    : "fill-gray-500"
                } ${
                  currentStepIndex > index + 1 ? "fill-greenTW" : ""
                } md:h-6 md:w-6 w-4 h-4 box-content`}
              />
            </div>
            <div
              className={`${
                currentStepIndex === index + 1 ? "sm:flex hidden" : "hidden"
              } space-y-2 flex-col justify-start`}
            >
              <p className="text-[11px] w-full text-left leading-[9px] ">
                étape {currentStepIndex}/{steps?.length || 0}
              </p>
              <h4 className="text-[14px] w-full text-left font-semibold leading-[9px]">
                {step.title}
              </h4>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StepsProgressionBar;
