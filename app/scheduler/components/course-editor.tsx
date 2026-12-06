"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import type { Course, CourseSection, ScheduleItem } from "../data/courses"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const DAYS = ["SAT", "SUN", "MON", "TUE", "WED", "THU", "FRI"]

const normalizeTime = (value: string): string => {
  const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i)
  if (!match) return value.trim()
  const [, startHour, startMinute, startPeriod, endHour, endMinute, endPeriod] = match
  return `${startHour.padStart(2, "0")}:${startMinute}:${startPeriod.toUpperCase()} - ${endHour.padStart(2, "0")}:${endMinute}:${endPeriod.toUpperCase()}`
}

interface CourseEditorProps {
  onSave: (course: Course) => void
}

const emptySchedule = (): ScheduleItem => ({
  day: "SAT",
  time: "08:30 AM - 10:00 AM",
  room: "TBA",
})

export default function CourseEditor({ onSave }: CourseEditorProps) {
  const [open, setOpen] = useState(false)
  const [formalCode, setFormalCode] = useState("")
  const [title, setTitle] = useState("")
  const [program, setProgram] = useState("CSE(Regular)")
  const [batch, setBatch] = useState("")
  const [credits, setCredits] = useState("3")
  const [sectionName, setSectionName] = useState("")
  const [teachers, setTeachers] = useState("")
  const [schedule, setSchedule] = useState<ScheduleItem[]>([emptySchedule()])

  const updateSchedule = (index: number, field: keyof ScheduleItem, value: string) => {
    setSchedule((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: field === "room" && value.trim() === "" ? null : value }
          : item,
      ),
    )
  }

  const reset = () => {
    setFormalCode("")
    setTitle("")
    setProgram("CSE(Regular)")
    setBatch("")
    setCredits("3")
    setSectionName("")
    setTeachers("")
    setSchedule([emptySchedule()])
  }

  const handleSave = () => {
    const code = formalCode.trim().toUpperCase()
    const name = title.trim()
    const section = sectionName.trim()
    const batchValue = batch.trim()

    if (!code || !name || !section || !batchValue) return

    const validSchedule = schedule
      .filter((item) => item.day && item.time.trim())
      .map((item) => ({ ...item, time: normalizeTime(item.time) }))
    if (validSchedule.length === 0) return

    const courseSection: CourseSection = {
      section,
      schedule: validSchedule,
      teachers: teachers.trim() || null,
    }

    onSave({
      formalCode: code,
      title: name,
      program: program.trim(),
      batch: batchValue,
      credits: Number(credits) || 0,
      sections: [courseSection],
    })

    reset()
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus className="mr-2 h-4 w-4" />
          Add Course
        </Button>
      </DialogTrigger>
      <DialogContent className="scheduler-course-editor max-h-[90vh] overflow-y-auto border-emerald-900/60 bg-slate-950 text-slate-100 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add a course and section</DialogTitle>
          <DialogDescription>
            Saved courses are stored in this browser and become available in the scheduler.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="course-code">Course code</Label>
            <Input id="course-code" value={formalCode} onChange={(event) => setFormalCode(event.target.value)} placeholder="CSE-101" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="course-title">Course title</Label>
            <Input id="course-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Introduction to Programming" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="program">Program</Label>
            <Input id="program" value={program} onChange={(event) => setProgram(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="batch">Batch / semester</Label>
            <Input id="batch" value={batch} onChange={(event) => setBatch(event.target.value)} placeholder="2027, Spring - 271" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="credits">Credits</Label>
            <Input id="credits" type="number" min="0" step="1" value={credits} onChange={(event) => setCredits(event.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="section-name">Section</Label>
            <Input id="section-name" value={sectionName} onChange={(event) => setSectionName(event.target.value)} placeholder="252_D1" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="teacher">Teacher</Label>
            <Input id="teacher" value={teachers} onChange={(event) => setTeachers(event.target.value)} placeholder="Optional" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Class schedules</Label>
            <Button type="button" variant="outline" size="sm" onClick={() => setSchedule((current) => [...current, emptySchedule()])}>
              <Plus className="mr-1 h-3.5 w-3.5" />
              Add time
            </Button>
          </div>
          {schedule.map((item, index) => (
            <div key={index} className="grid gap-2 rounded-md border p-3 sm:grid-cols-[120px_1fr_120px_36px]">
              <Select value={item.day} onValueChange={(value) => updateSchedule(index, "day", value)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DAYS.map((day) => <SelectItem key={day} value={day}>{day}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input value={item.time} onChange={(event) => updateSchedule(index, "time", event.target.value)} placeholder="08:30 AM - 10:00 AM" />
              <Input value={item.room ?? ""} onChange={(event) => updateSchedule(index, "room", event.target.value)} placeholder="Room" />
              <Button type="button" variant="ghost" size="icon" aria-label="Remove schedule" disabled={schedule.length === 1} onClick={() => setSchedule((current) => current.filter((_, itemIndex) => itemIndex !== index))}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={!formalCode.trim() || !title.trim() || !sectionName.trim() || !batch.trim()}>
            Save Course
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
