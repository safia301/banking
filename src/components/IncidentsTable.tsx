"use client";

import { useState } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, CheckCircle, Clock, Loader } from "lucide-react";
import type { Incident } from "@/lib/data";
import { cn } from "@/lib/utils";

type Status = Incident["status"];

const statusConfig: Record<
  Status,
  { label: string; icon: React.ElementType; className: string }
> = {
  Pending: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-500 text-white",
  },
  "In Progress": {
    label: "In Progress",
    icon: Loader,
    className: "bg-blue-500 text-white",
  },
  Resolved: {
    label: "Resolved",
    icon: CheckCircle,
    className: "bg-emerald-600 text-white",
  },
};

export function IncidentsTable({
  initialIncidents,
}: {
  initialIncidents: Incident[];
}) {
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);

  const handleStatusChange = (incidentId: string, newStatus: Status) => {
    setIncidents((prevIncidents) =>
      prevIncidents.map((incident) =>
        incident.id === incidentId
          ? { ...incident, status: newStatus }
          : incident
      )
    );
  };

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Incident ID</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Date Reported</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {incidents.map((incident) => {
            const config = statusConfig[incident.status];
            return (
              <TableRow key={incident.id}>
                <TableCell className="font-medium">{incident.id}</TableCell>
                <TableCell>{incident.title}</TableCell>
                <TableCell>{incident.location}</TableCell>
                <TableCell>
                  {new Date(incident.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge
                    className={cn(
                      "transition-colors",
                      config.className,
                      "hover:" + config.className
                    )}
                  >
                    <config.icon className="mr-1 h-3 w-3" />
                    {config.label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                      {Object.keys(statusConfig).map((status) => (
                        <DropdownMenuItem
                          key={status}
                          onClick={() =>
                            handleStatusChange(incident.id, status as Status)
                          }
                          disabled={incident.status === status}
                        >
                          {status}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
