import { Button } from "@/components/ui/button";
import {
  TooltipProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import React from "react";

type Props = {
  title: string;
  description: string;
  icon: string; // Using string to represent emoji
  strategy: "INSTAGRAM" | "CRM";
};

const IntegrationCard = ({ title, description, icon, strategy }: Props) => {
  return (
    <Card className="flex-1 shadow-xl border-2 border-blue-400/40 bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <span className="text-3xl rounded-lg bg-blue-100 p-2">{icon}</span>
            <span className="text-blue-700">{title}</span>
          </span>
          <Badge variant="default" className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {strategy === "INSTAGRAM" ? "Instagram" : "CRM"}
          </Badge>
        </CardTitle>
        <CardDescription className="text-blue-700">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-end mt-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  className="h-10 text-base font-semibold rounded-lg shadow bg-gradient-to-r from-primary to-blue-500 hover:from-blue-600 hover:to-primary transition px-8"
                >
                  Connect
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top">
                Connect this integration
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardContent>
    </Card>
  );
};

export default IntegrationCard;
