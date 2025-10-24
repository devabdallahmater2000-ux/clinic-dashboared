"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"
import { Download, Calendar, Users, DollarSign, FileText } from "lucide-react"
import { DateRangePicker } from "@/components/ui/date-range-picker"
import { motion } from "framer-motion"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

export default function Reports() {
  const [filterDate] = useState("")
  const [filterType] = useState("all")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })

  const stats = [
    { title: "Total Patients", value: "1,234", change: "+12%", icon: Users, color: "text-blue-600 bg-blue-50" },
    {
      title: "Appointments This Month",
      value: "567",
      change: "+5%",
      icon: Calendar,
      color: "text-green-600 bg-green-50",
    },
    { title: "Revenue", value: "$45,231", change: "+18%", icon: DollarSign, color: "text-emerald-600 bg-emerald-50" },
    { title: "Active Bookings", value: "89", change: "-2%", icon: FileText, color: "text-orange-600 bg-orange-50" },
  ]

  const [reportsData] = useState([
    { id: 1, month: "January 2025", patients: 120, appointments: 45, revenue: 5200 },
    { id: 2, month: "February 2025", patients: 130, appointments: 52, revenue: 5800 },
    { id: 3, month: "March 2025", patients: 145, appointments: 60, revenue: 6500 },
    { id: 4, month: "April 2025", patients: 150, appointments: 58, revenue: 6200 },
    { id: 5, month: "May 2025", patients: 140, appointments: 55, revenue: 5900 },
    { id: 6, month: "June 2025", patients: 155, appointments: 62, revenue: 6700 },
    { id: 7, month: "July 2025", patients: 160, appointments: 65, revenue: 7000 },
    { id: 8, month: "August 2025", patients: 170, appointments: 70, revenue: 7500 },
    { id: 9, month: "September 2025", patients: 165, appointments: 68, revenue: 7200 },
    { id: 10, month: "October 2025", patients: 175, appointments: 72, revenue: 7800 },
    { id: 11, month: "November 2025", patients: 180, appointments: 75, revenue: 8100 },
    { id: 12, month: "December 2025", patients: 185, appointments: 78, revenue: 8400 },
  ])

  const filteredData = reportsData
    .filter((report) => {
      if (!filterDate && !dateRange.from && !dateRange.to) return true
      const matchesMonth = filterDate === "" || report.month.includes(filterDate)
      const matchesRange =
        (!dateRange.from && !dateRange.to) ||
        (dateRange.from &&
          dateRange.to &&
          (() => {
            const reportMonth = new Date(report.month + " 1")
            return reportMonth >= dateRange.from && reportMonth <= dateRange.to
          })())
      return matchesMonth && matchesRange
    })
    .map((report) => {
      if (filterType === "patients") {
        return { ...report, appointments: report.patients, revenue: report.patients * 10 }
      } else if (filterType === "revenue") {
        return { ...report, appointments: report.revenue, revenue: report.revenue * 1.2 }
      }
      return report
    })

  const chartData = {
    labels: reportsData.map((r) => r.month.split(" ")[0]),
    datasets: [
      {
        label: "Appointments",
        data: reportsData.map((r) => r.appointments),
        borderColor: "hsl(175 77% 26%)",
        backgroundColor: "rgba(105, 240, 224, 0.1)",
        tension: 0.4,
        fill: true,
        yAxisID: "y",
      },
      {
        label: "Revenue ($K)",
        data: reportsData.map((r) => r.revenue / 1000),
        borderColor: "hsl(142 76% 36%)",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        tension: 0.4,
        yAxisID: "y1",
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    interaction: { mode: "index" as const, intersect: false },
    plugins: {
      legend: { position: "top" as const },
      title: { display: false },
      tooltip: {
        mode: "index" as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        type: "linear" as const,
        display: true,
        position: "left" as const,
        beginAtZero: true,
        grid: { color: "rgba(0,0,0,0.1)" },
      },
      y1: {
        type: "linear" as const,
        display: true,
        position: "right" as const,
        beginAtZero: true,
        grid: { drawOnChartArea: false },
      },
      x: {
        grid: { color: "rgba(0,0,0,0.1)" },
      },
    },
  }

  const exportReport = (format: "csv" | "pdf") => {
    if (format === "csv") {
      let csv = filteredData.map((r) => `${r.month},${r.patients},${r.appointments},${r.revenue}`).join("\n")
      csv = "Month,Patients,Appointments,Revenue\n" + csv
      const blob = new Blob([csv], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "reports.csv"
      a.click()
    } else {
      alert("PDF export coming soon!")
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary">Reports</h1>
        <div className="flex space-x-2">
          <DateRangePicker date={dateRange} setDate={setDateRange} />
          <Button onClick={() => exportReport("csv")}>
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
          <Button variant="outline" onClick={() => exportReport("pdf")}>
            <Download className="mr-2 h-4 w-4" /> Export PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div key={index} whileHover={{ y: -2 }} className="cursor-pointer">
            <Card className="bg-card text-card-foreground shadow-sm border-0 hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className={`text-xs ${stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="bg-card text-card-foreground shadow-sm border-0">
        <CardHeader>
          <CardTitle>Appointments & Revenue Trend</CardTitle>
          <CardDescription>Monthly overview for 2025 from dual axes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <Line data={chartData} options={chartOptions} />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground shadow-sm border-0">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              Monthly Reports
            </CardTitle>
            <Button variant="outline" onClick={() => exportReport("csv")} size="sm">
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Month</TableHead>
                <TableHead>Patients</TableHead>
                <TableHead>Appointments</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((report) => (
                <TableRow key={report.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">{report.month}</TableCell>
                  <TableCell>{report.patients}</TableCell>
                  <TableCell>{report.appointments}</TableCell>
                  <TableCell>${report.revenue.toLocaleString()}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-6 px-2">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
