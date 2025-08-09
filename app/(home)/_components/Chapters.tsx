import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Chapters() {
  return (
    <>
      <div className="pt-25 text-center">
        {/* <Button size="lg">OUR CHAPTERS</Button> */}
        <div>OUR CHAPTERS</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 w-full">
          <Card className="w-full h-40 flex items-center justify-center text-xl rounded-sm bg-background">
            What We Believe
          </Card>
          <Card className="w-full h-40 flex items-center justify-center text-xl rounded-sm bg-background">
            What We Do
          </Card>
          <Card className="w-full h-40 flex items-center justify-center text-xl rounded-sm bg-background">
            Beyond Research
          </Card>
          <Card className="w-full h-40 flex items-center justify-center text-xl rounded-sm bg-background">
            Established Alumni Network
          </Card>
        </div>
      </div>
    </>
  );
}
