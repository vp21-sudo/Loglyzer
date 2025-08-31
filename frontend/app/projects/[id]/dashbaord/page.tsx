"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Page = () => {
  const params = useParams();
  const projectId = params["id"];

  const [logs, setLogs] = useState("");
  const types = ["INFO", "DEBUG", "WARN", "ERROR"];
  const [typeFilter, setTypeFilter] = useState("");

  useEffect(() => {
    if (!projectId) return;

    const getLogData = async () => {
      try {
        const res = await axios.get("http://localhost:4000/logs/data");
        setLogs(res.data?.logs || "");
      } catch (err) {
        console.error(err);
      }
    };

    getLogData();
  }, [projectId]);

  if (!projectId) return null;

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Card className="w-2/3 h-2/3">
        <CardHeader>
          <div className=" w-full flex justify-between items-center">
            <h1 className="text-xl font-bold">Project {projectId}</h1>
            <div>
              <Select
                defaultValue="none"
                onValueChange={(value) => setTypeFilter(value)}
              >
                <SelectTrigger className="">
                  <SelectValue placeholder="Log Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">All</SelectItem>
                  {types.map((type, i) => (
                    <SelectItem key={i} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="font-mono text-sm space-y-2 w-full max-w-full overflow-y-auto">
          {logs
            .split("\n")
            .filter((line) => {
              // if "none" or empty, show all logs
              if (!typeFilter || typeFilter === "none") return true;
              // match lines containing the type
              return line.includes(`[${typeFilter}]`);
            })
            .map((line, i) => (
              <div key={i} className="flex gap-2">
                {line.split(" ").map((s, j) => (
                  <span
                    key={j}
                    className={
                      s === "[INFO]"
                        ? "text-blue-500 font-semibold"
                        : s === "[ERROR]"
                          ? "text-red-500 font-semibold"
                          : s === "[DEBUG]"
                            ? "text-yellow-600 font-semibold"
                            : s === "[WARN]"
                              ? "text-orange-500 font-semibold"
                              : s.startsWith("[")
                                ? "text-gray-500"
                                : ""
                    }
                  >
                    {s}
                  </span>
                ))}
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Page;
