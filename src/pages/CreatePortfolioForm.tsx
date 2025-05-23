import * as React from "react";
import { useRouter } from "next/router";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CreatePortfolioForm = () => {
  const [selectedCustomer, setSelectedCustomer] = React.useState<string | null>(null);
  const router = useRouter();

  const handleCreate = () => {
    if (!selectedCustomer) {
      alert("Please select a customer before proceeding!");
      return;
    }
    router.push(`/portfolio/${selectedCustomer}`);
  };

  return (
    <Card className="w-[400px] h-[430px] pt-6">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Create Portfolio Template</CardTitle> {/* Increased font size and weight */}
        <CardDescription className="text-lg font-semibold">Create your new dynamic report.</CardDescription> {/* Increased font size and weight */}
      </CardHeader>
      <CardContent>
        <form>
          <div className="grid w-full items-center gap-6"> {/* Increased gap between items */}
            <div className="flex flex-col space-y-2">
              <Label htmlFor="name" className="text-xl font-semibold">Statement Name</Label> {/* Increased font size and weight */}
              <Input id="name" placeholder="Name of your statement" className="text-xlg" /> {/* Increased input text size */}
            </div>
            <div className="flex flex-col space-y-2">
              <Label htmlFor="customer" className="text-xl font-semibold">Customer</Label> {/* Increased font size and weight */}
              <Select onValueChange={(value) => setSelectedCustomer(value)}>
                <SelectTrigger id="customer">
                  <SelectValue placeholder="Select" className="text-lg" />
                </SelectTrigger>
                <SelectContent position="popper">
                  <SelectItem value="1" className="text-lg">Shivam</SelectItem>
                  <SelectItem value="2" className="text-lg">Ritik</SelectItem>
                  <SelectItem value="3" className="text-lg">Yogendra</SelectItem>
                  <SelectItem value="4" className="text-lg">Samuel</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between mt-5">
        <Button variant="outline" className="text-lg font-semibold">Cancel</Button> {/* Increased font size and weight */}
        <Button onClick={handleCreate} className="text-lg font-semibold">Create</Button> {/* Increased font size and weight */}
      </CardFooter>
    </Card>
  );
};

export default CreatePortfolioForm;
