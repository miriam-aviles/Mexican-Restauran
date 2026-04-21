"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Download, FileText, Printer, Mail } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export function ReportsDashboard() {
  const [reportType, setReportType] = useState("sales")
  const [date, setDate] = useState(new Date())
  const [loading, setLoading] = useState(false)

  const generateReport = (format) => {
    setLoading(true)

    // Simulate report generation
    setTimeout(() => {
      setLoading(false)
      alert(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report would be generated in ${format} format`)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">Reports</h3>
          <p className="text-muted-foreground">Generate and download restaurant reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Settings</CardTitle>
              <CardDescription>Configure your report parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales Report</SelectItem>
                    <SelectItem value="inventory">Inventory Report</SelectItem>
                    <SelectItem value="customers">Customer Report</SelectItem>
                    <SelectItem value="staff">Staff Performance</SelectItem>
                    <SelectItem value="taxes">Tax Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Format</label>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => generateReport("pdf")} disabled={loading}>
                    <FileText className="mr-2 h-4 w-4" />
                    PDF
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => generateReport("csv")} disabled={loading}>
                    <Download className="mr-2 h-4 w-4" />
                    CSV
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => generateReport("print")} disabled={loading}>
                    <Printer className="mr-2 h-4 w-4" />
                    Print
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => generateReport("email")} disabled={loading}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white"
                onClick={() => generateReport("pdf")}
                disabled={loading}
              >
                {loading ? "Generating..." : "Generate Report"}
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Saved Reports</CardTitle>
              <CardDescription>Access your previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { name: "Monthly Sales - April 2025", date: "May 1, 2025", type: "Sales Report" },
                  { name: "Quarterly Tax Report - Q1 2025", date: "April 15, 2025", type: "Tax Report" },
                  { name: "Inventory Status", date: "April 30, 2025", type: "Inventory Report" },
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md">
                    <div>
                      <p className="font-medium text-sm">{report.name}</p>
                      <p className="text-xs text-muted-foreground">{report.date}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>{reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report Preview</CardTitle>
              <CardDescription>
                Preview of your {reportType} report for {format(date, "MMMM d, yyyy")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-md p-4 h-[500px] flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">
                    {reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report
                  </h3>
                  <p className="text-muted-foreground mb-4">For the period ending {format(date, "MMMM d, yyyy")}</p>
                  <p className="text-sm text-muted-foreground">
                    Select report parameters and click "Generate Report" to create your report
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
