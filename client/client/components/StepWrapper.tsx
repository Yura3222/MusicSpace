
import {
  Box,
  Card,
  Step,
  StepLabel,
  Stepper,
} from "@mui/material";

import { FC, ReactNode } from "react";

interface StepWrapperProps {
  activeStep: number;
  children: ReactNode;
}

const steps = [
  "Track Information",
  "Upload Image",
  "Upload Track",
];

const StepWrapper: FC<StepWrapperProps> = ({
  activeStep,
  children,
}) => {
  return (
    <Box className="step-wrapper">
      <Stepper activeStep={activeStep} className="custom-stepper">
        {steps.map((step, index) => (
          <Step
            key={index}
            completed={activeStep > index}
          >
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card className="create-card">
        {children}
      </Card>
    </Box>
  );
};

export default StepWrapper;
