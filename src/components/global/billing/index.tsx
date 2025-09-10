import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Props = {};

const Billing = (props: Props) => {
  return (
    <div className="flex justify-center items-center min-h-[60vh] py-8 bg-transparent">
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-3xl">
        {/* Current Plan Card */}
        <Card className="flex-1 shadow-xl border-2 border-primary/30 bg-background">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Standard Free</span>
              <Badge variant="default" className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Active
              </Badge>
            </CardTitle>
            <CardDescription>
              Enjoy basic features with the Standard Free plan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <div className="text-muted-foreground text-sm">• 1 Workspace</div>
              <div className="text-muted-foreground text-sm">• Basic Automation</div>
              <div className="text-muted-foreground text-sm">• Community Support</div>
            </div>
          </CardContent>
        </Card>
        {/* Upgrade Plan Card */}
        <Card className="flex-1 shadow-xl border-2 border-blue-400/40 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-blue-700">Smart AI</span>
              <Badge variant="default" className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Upgrade
              </Badge>
            </CardTitle>
            <CardDescription className="text-blue-700">
              Unlock advanced AI features and premium support.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2">
              <div className="text-blue-700 text-sm">• Unlimited Workspaces</div>
              <div className="text-blue-700 text-sm">• Advanced Automation</div>
              <div className="text-blue-700 text-sm">• Priority Support</div>
              <div className="text-blue-700 text-sm">• AI-powered Insights</div>
            </div>
            <div className="flex items-end justify-between mt-6">
              <div>
                <div className="text-2xl font-bold text-blue-700">$99</div>
                <div className="text-xs text-blue-700">/month</div>
              </div>
              <Button className="h-11 text-base font-semibold rounded-lg shadow bg-gradient-to-r from-primary to-blue-500 hover:from-blue-600 hover:to-primary transition px-8">
                Upgrade to Smart AI
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Billing;