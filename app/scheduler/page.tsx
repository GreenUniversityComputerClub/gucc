"use client"

import { useState, useCallback, useMemo } from "react"
import { type Course, type Courses, type SectionWithCourse, getCoursesArray } from "./data/courses"
import { generateCombinations } from "./lib/utils/combinations"
import CourseSearch from "./components/course-search"
import CourseList from "./components/course-list"
import CombinationsDialog from "./components/combinations-dialog"
import NoCombinationsDialog from "./components/no-combinations-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { generateAcronym } from "./lib/utils/acronym"
import { DaySelector } from "./components/day-selector"
import { BookOpen, CalendarDays, InfoIcon, SlidersHorizontal, Sparkles, WandSparkles } from "lucide-react"
import SelectedCoursesList from "./components/selected-courses-list"
import ContributorSection from "./components/contributor-section"
import CourseEditor from "./components/course-editor"
import LoadingDialog from "./components/loading-dialog"

interface SectionFilters {
  [courseCode: string]: string[]
}

import { courses } from "./data/courses"
const baseCourses = getCoursesArray(courses)
const CUSTOM_COURSES_KEY = "gucc-scheduler-custom-courses"

const mergeCourse = (base: Courses, course: Course): Courses => {
  const existing = base[course.formalCode]
  if (!existing) return { ...base, [course.formalCode]: course }

  const sectionKeys = new Set(existing.sections.map((section) => section.section))
  const newSections = course.sections.filter((section) => !sectionKeys.has(section.section))
  return {
    ...base,
    [course.formalCode]: {
      ...existing,
      sections: [...existing.sections, ...newSections],
    },
  }
}

export default function Page() {
  const [coursesData, setCoursesData] = useState<Courses>(courses)
  const coursesArray = useMemo(() => getCoursesArray(coursesData), [coursesData])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>(baseCourses)
  const [selectedCourses, setSelectedCourses] = useState<Set<string>>(new Set())
  const [combinations, setCombinations] = useState<SectionWithCourse[][]>([])
  const [currentCombinationIndex, setCurrentCombinationIndex] = useState<number>(0)
  const [showCombinations, setShowCombinations] = useState(false)
  const [showNoCombinationsError, setShowNoCombinationsError] = useState(false)
  const [sectionFilters, setSectionFilters] = useState<SectionFilters>({})
  const [maxDays, setMaxDays] = useState<number>(3)
  const [selectedDays, setSelectedDays] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [selectedBatch, setSelectedBatch] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_COURSES_KEY)
      if (!saved) return

      const customCourses = JSON.parse(saved) as Courses
      let merged = courses
      Object.values(customCourses).forEach((course) => {
        merged = mergeCourse(merged, course)
      })
      setCoursesData(merged)
    } catch {
      window.localStorage.removeItem(CUSTOM_COURSES_KEY)
    }
  }, [])

  const handleSaveCourse = (course: Course) => {
    setCoursesData((current) => {
      const updated = mergeCourse(current, course)

      const customSaved = (() => {
        try {
          return JSON.parse(window.localStorage.getItem(CUSTOM_COURSES_KEY) || "{}") as Courses
        } catch {
          return {}
        }
      })()

      const customUpdated = mergeCourse(customSaved, course)
      window.localStorage.setItem(CUSTOM_COURSES_KEY, JSON.stringify(customUpdated))
      return updated
    })
  }

  // Update the Page component to handle example data loading/clearing
  // First, add a state to track whether to show the example data button

  // Ref to track if combinations have been generated during the tour

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showCombinations || combinations.length === 0) return

      if (e.key === "ArrowLeft" && currentCombinationIndex > 0) {
        setCurrentCombinationIndex(currentCombinationIndex - 1)
      } else if (e.key === "ArrowRight" && currentCombinationIndex < combinations.length - 1) {
        setCurrentCombinationIndex(currentCombinationIndex + 1)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [showCombinations, combinations.length, currentCombinationIndex])

  // Apply all filters (search, department)
  const applyFilters = useCallback(() => {
    let filtered = coursesArray

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          course.formalCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          generateAcronym(course.title).toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply batch filter only if a batch is selected
    if (selectedBatch) {
      filtered = filtered.filter((course) => {
        // Check if the course's batch field matches the selected batch
        const batchMatch = course.batch.match(/(\d+)$/)
        const courseBatch = batchMatch ? batchMatch[1] : null

        // If the course's batch matches, include it
        if (courseBatch === selectedBatch) {
          return true
        }

        // Otherwise, check if any section is offered to the selected batch
        return course.sections.some((section) => {
          const sectionId = section.section
          // Extract batch from section ID (e.g., "251_D1" -> "251")
          const sectionBatchMatch = sectionId.match(/^(\d+)/)
          const sectionBatch = sectionBatchMatch ? sectionBatchMatch[1] : null
          return sectionBatch === selectedBatch
        })
      })
    }

    setFilteredCourses(filtered)
  }, [searchTerm, selectedBatch, coursesArray])

  // Apply filters when any filter changes
  React.useEffect(() => {
    applyFilters()
  }, [searchTerm, selectedBatch, applyFilters])

  // Update the handleSearch function to reset batch when searching
  const handleSearch = (searchTerm: string) => {
    // Update the handleSearch function to actually set the searchTerm state
    setSearchTerm(searchTerm)
  }

  const handleFilterChange = (batch: string | null) => {
    setSelectedBatch(batch)
  }

  const handleToggleCourse = (course: Course) => {
    const newSelected = new Set(selectedCourses)
    if (newSelected.has(course.formalCode)) {
      newSelected.delete(course.formalCode)
      const newSectionFilters = { ...sectionFilters }
      delete newSectionFilters[course.formalCode]
      setSectionFilters(newSectionFilters)
    } else {
      newSelected.add(course.formalCode)
      // Don't automatically select all sections - user must choose
    }
    setSelectedCourses(newSelected)
    setCombinations([])
    setCurrentCombinationIndex(0)
    setShowCombinations(false)
  }

  const handleGenerateCombinations = () => {
    setIsLoading(true)

    // Use setTimeout to allow the loading dialog to render before starting the computation
    setTimeout(() => {
      try {
        const selectedCoursesList = coursesArray.filter((course) => selectedCourses.has(course.formalCode))

        const coursesWithFilteredSections = selectedCoursesList.map((course) => {
          const selectedSections = sectionFilters[course.formalCode] || []

          let filteredSections = course.sections

          // Apply section filter if any
          if (selectedSections.length > 0) {
            filteredSections = filteredSections.filter((section) => selectedSections.includes(section.section))
          }

          return {
            ...course,
            sections: filteredSections,
          }
        })


        // You can optionally add a seed for reproducible results
        const seed = Date.now() // Use current timestamp as seed
        const newCombinations = generateCombinations(coursesWithFilteredSections, maxDays, selectedDays, { seed })


        const validCombinations = newCombinations.filter(
          (combination) => combination.length === selectedCoursesList.length,
        )

        setCombinations(validCombinations)
        setCurrentCombinationIndex(0)

        setShowCombinations(validCombinations.length > 0)

        if (validCombinations.length === 0 && selectedCoursesList.length > 0) {
          setShowNoCombinationsError(true)
        }
      } finally {
        setIsLoading(false)
      }
    }, 100)
  }

  // Get relationship explanation text
  const getRelationshipExplanation = () => {
    if (selectedDays.length === 0) {
      return `Schedules will use exactly ${maxDays} days.`
    }

    if (selectedDays.length >= maxDays) {
      return `Schedules will use exactly ${maxDays} days, prioritizing your preferred days.`
    } else {
      return `Schedules will use ${selectedDays.length} preferred days plus ${maxDays - selectedDays.length} additional days to reach exactly ${maxDays} days.`
    }
  }

  // Add a natural sort function to the page component
  const naturalSortSections = (a: string, b: string): number => {
    // Extract the numeric part after the underscore and D
    const getNumericPart = (str: string) => {
      const match = str.match(/_D(\d+)/)
      return match ? Number.parseInt(match[1], 10) : 0
    }

    // First compare by batch (the part before _)
    const batchA = a.split("_")[0]
    const batchB = b.split("_")[0]

    if (batchA !== batchB) {
      return batchA.localeCompare(batchB)
    }

    // Then compare by section number
    return getNumericPart(a) - getNumericPart(b)
  }

  // Modify the handleSectionFilter function to sort sections naturally
  const handleSectionFilter = (courseCode: string, sections: string[]) => {
    setSectionFilters((prevFilters) => ({
      ...prevFilters,
      [courseCode]: [...sections].sort(naturalSortSections),
    }))
  }

  return (
    <div className="dark-surface dark min-h-screen green-university-bg">
      <main className="scheduler-shell py-8 space-y-6">
        <section className="scheduler-hero">
          <div className="relative z-10 max-w-2xl">
            <div className="scheduler-eyebrow"><Sparkles className="h-4 w-4" /> Spring 2027 planner</div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">Build your perfect routine</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 md:text-base">
              Choose courses and sections, avoid conflicts, and explore schedules that fit the way you study.
            </p>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2 md:min-w-[360px]">
            <div className="scheduler-stat"><BookOpen className="h-4 w-4" /><strong>{coursesArray.length}</strong><span>Courses</span></div>
            <div className="scheduler-stat"><CalendarDays className="h-4 w-4" /><strong>6</strong><span>Weekdays</span></div>
            <div className="scheduler-stat"><WandSparkles className="h-4 w-4" /><strong>{combinations.length || "—"}</strong><span>Routines</span></div>
          </div>
        </section>
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
            <Card className="scheduler-panel" data-tour="search-filters">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg green-title"><SlidersHorizontal className="h-5 w-5 text-primary" />Course preferences</CardTitle>
              </CardHeader>  
              <CardContent className="space-y-4">
                <CourseSearch onSearch={handleSearch} />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-tour="schedule-preferences">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <label className="text-sm font-medium green-title">Batch</label>
                    </div>
                    <Select
                      value={selectedBatch || ""}
                      onValueChange={(value) => handleFilterChange(value === "reset" ? null : value || null)}
                    >
                      <SelectTrigger className="w-full bg-white">
                        <SelectValue placeholder="Select batch" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reset">All Batches</SelectItem>
                        {Array.from(
                          new Set(
                            coursesArray.flatMap((course) => {
                              const batchMatch = course.batch.match(/(\d+)$/)
                              const courseBatch = batchMatch ? batchMatch[1] : null

                              const sectionBatches = course.sections.map((section) => {
                                const match = section.section.match(/^(\d+)/)
                                return match ? match[1] : null
                              })

                              return [courseBatch, ...sectionBatches].filter(
                                (batch): batch is string => Boolean(batch),
                              )
                            }),
                          ),
                        )
                          .sort((a, b) => Number(b) - Number(a))
                          .map((batch) => (
                            <SelectItem key={batch} value={batch}>
                              Batch {batch}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <label className="text-sm font-medium green-title">Exact Days</label>
                    </div>
                    <Select value={maxDays.toString()} onValueChange={(value) => setMaxDays(Number.parseInt(value))}>
                      <SelectTrigger className="w-full bg-white">
                        <SelectValue placeholder="Exact days">
                          Exactly {maxDays} day{maxDays !== 1 ? "s" : ""}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            Exactly {num} day{num !== 1 ? "s" : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <label className="text-sm font-medium green-title">Preferred Days</label>
                    </div>
                    <DaySelector selectedDays={selectedDays} onChange={setSelectedDays} />
                  </div>
                </div>

                <div className="mt-2 text-xs text-muted-foreground flex items-center gap-1">
                  <InfoIcon size={14} />
                  <span>{getRelationshipExplanation()}</span>
                </div>
              </CardContent>
            </Card>

            <ContributorSection />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
            <div className="space-y-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Course library</p>
                  <h2 className="mt-1 text-2xl font-semibold green-title">Available Courses</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedBatch
                      ? `${filteredCourses.length} courses available for batch ${selectedBatch}`
                      : "Select a batch to enable course selection"}
                  </p>
                </div>
                <CourseEditor onSave={handleSaveCourse} />
              </div>
              <div className="h-[calc(100%-40px)] overflow-auto" data-tour="course-list">
                <CourseList
                  courses={filteredCourses}
                  selectedCourses={selectedCourses}
                  onToggleCourse={handleToggleCourse}
                  sectionFilters={sectionFilters}
                  onSectionFilter={handleSectionFilter}
                  selectedBatch={selectedBatch}
                />
              </div>
            </div>

            <div className="flex flex-col" data-tour="selected-courses">
              <div className="flex flex-col space-y-4 mb-4">
                <div className="flex flex-col gap-2 w-full">
                  {combinations.length > 0 && (
                    <Button variant="outline" onClick={() => setShowCombinations(true)} className="scheduler-secondary-button w-full">
                      View Combinations ({combinations.length})
                    </Button>
                  )}
                  <Button
                    onClick={() => handleGenerateCombinations()}
                    disabled={selectedCourses.size === 0 || isLoading}
                    data-tour="generate-button"
                    className="scheduler-primary-button w-full"
                  >
                    <WandSparkles className="mr-2 h-4 w-4" />
                    {isLoading ? "Generating…" : selectedCourses.size ? "Generate My Routines" : "Select courses to begin"}
                  </Button>
                </div>
              </div>
              <div className="flex-1">
                <SelectedCoursesList
                  selectedCourses={selectedCourses}
                  sectionFilters={sectionFilters}
                  courses={coursesArray}
                  selectedDays={selectedDays}
                  onGenerateCombinations={handleGenerateCombinations}
                  onRemoveCourse={(courseCode) => {
                    const newSelected = new Set(selectedCourses)
                    newSelected.delete(courseCode)
                    setSelectedCourses(newSelected)

                    // Also remove from section filters
                    const newSectionFilters = { ...sectionFilters }
                    delete newSectionFilters[courseCode]
                    setSectionFilters(newSectionFilters)

                    // Reset combinations when removing courses
                    setCombinations([])
                    setCurrentCombinationIndex(0)
                    setShowCombinations(false)
                  }}
                  onRemoveAll={() => {
                    setSelectedCourses(new Set())
                    setSectionFilters({})
                    setCombinations([])
                    setCurrentCombinationIndex(0)
                    setShowCombinations(false)
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <CombinationsDialog
          open={showCombinations}
          onOpenChange={setShowCombinations}
          combinations={combinations}
          courses={coursesArray}
          currentIndex={currentCombinationIndex}
          onIndexChange={setCurrentCombinationIndex}
          className="combinations-dialog"
        />

        <NoCombinationsDialog
          open={showNoCombinationsError}
          onOpenChange={setShowNoCombinationsError}
          errorMessage="No valid combinations found. Some courses may have schedule conflicts or don't fit your day preferences."
          selectedCourseCodes={Array.from(selectedCourses)}
          selectedDays={selectedDays}
          maxDays={maxDays}
        />
        <LoadingDialog open={isLoading} />
      </main>
    </div>
  )
}
