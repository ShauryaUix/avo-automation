"use client";

import { useState } from "react";
import Expression from "@/component/Expression/Expression";
import { Control } from "@/component/Control/Control";
import { TextStep } from "@/components/text-step";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [selectedOption, setSelectedOption] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl space-y-8">
        <div className="space-y-4 p-6 bg-white rounded-lg">
          <div className="space-y-4">
            <div>
              <Control
                variant="input"
                label="Order ID"
                placeholder="Enter order ID"
                value={inputValue}
                onChange={setInputValue}
              />
            </div>

            <div>
              <Control
                variant="button"
                label="Save"
                onClick={() => console.log("Save clicked", inputValue)}
              />
            </div>

            <div>
              <Control
                variant="dropdown"
                label="Select Option"
                placeholder="Select value..."
                options={[
                  { label: "Option 1", value: "option1" },
                  { label: "Option 2", value: "option2" },
                  { label: "Option 3", value: "option3" },
                ]}
                selectedOption={selectedOption}
                onOptionSelect={setSelectedOption}
              />
            </div>
          </div>
        </div>
        <TextStep className="w-48" />

        <Expression />
      </div>
    </div>
  );
}
