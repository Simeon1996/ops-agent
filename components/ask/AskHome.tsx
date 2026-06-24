import { Greeting } from "./Greeting";
import { Composer } from "./Composer";
import { ScenarioChips } from "./ScenarioChips";
import { RecentAnswers } from "./RecentAnswers";

export function AskHome() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 pb-24 pt-[8vh]">
      <Greeting />
      <div className="mt-7">
        <Composer />
      </div>
      <div className="mt-9">
        <ScenarioChips />
      </div>
      <div className="mt-9">
        <RecentAnswers />
      </div>
    </div>
  );
}
