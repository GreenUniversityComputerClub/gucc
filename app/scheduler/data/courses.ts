export interface ScheduleItem {
  day: string
  time: string
  room: string | null
}

export interface CourseSection {
  section: string
  schedule: ScheduleItem[]
  teachers: string | null
}

export interface Course {
  sections: CourseSection[]
  formalCode: string
  program: string
  batch: string
  title: string
  credits: number
}

export interface Courses {
  [courseCode: string]: Course
}

export interface SectionWithCourse extends CourseSection {
  courseCode: string
}

export type Schedule = ScheduleItem[]

export function getCoursesArray(courses: Courses): Course[] {
  return Object.values(courses)
}

export function getCourseByCode(courses: Courses, code: string): Course | undefined {
  return courses[code]
}

// Replaced from CSE_Class-Routine_-Spring-27_StudentCopy.xlsx.pdf
export const courses: Courses = {
    "MAT101": {
        "sections": [
            {
                "section": "271_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H105"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K105"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "MAT101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 271",
        "title": "Calculus for Computing",
        "credits": 3
    },
    "PHY101": {
        "sections": [
            {
                "section": "271_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K105"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B207"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K105"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K104"
                    },
                    {
                        "day": "MON",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "PHY101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 271",
        "title": "Physics",
        "credits": 3
    },
    "PHY102": {
        "sections": [
            {
                "section": "271_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D5",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "PHY102",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 271",
        "title": "Physics Lab",
        "credits": 1.5
    },
    "CSE100": {
        "sections": [
            {
                "section": "271_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "J103"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE100",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 271",
        "title": "Computational Thinking and Problem Solving",
        "credits": 1.5
    },
    "CSE101": {
        "sections": [
            {
                "section": "271_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K105"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "B207"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K105"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K104"
                    }
                ],
                "teachers": null
            },
            {
                "section": "271_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 271",
        "title": "Discrete Mathematics",
        "credits": 3
    },
    "ESP101": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K103"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K104"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "K104"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "ESP101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Academic English I",
        "credits": 3
    },
    "CHE101": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H103"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "B206"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K111"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B207"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CHE101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Chemistry",
        "credits": 3
    },
    "CHE102": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "H109"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "H111"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H109"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D4",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H111"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "H109"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CHE102",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Chemistry Lab",
        "credits": 1
    },
    "CSE103": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H103"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B206"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B207"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K108"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE103",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Structured Programming",
        "credits": 3
    },
    "CSE104": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D5",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D6",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE104",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Structured Programming Lab",
        "credits": 1.5
    },
    "GED103": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H103"
                    },
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B206"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "B207"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K104"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "GED103",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Functional Bengali",
        "credits": 2
    },
    "ESD102": {
        "sections": [
            {
                "section": "262_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "262_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "ESD102",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 262",
        "title": "Communication and Self-Development",
        "credits": 0
    },
    "MAT103": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K103"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A603"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H105"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H105"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "MAT103",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Linear Algebra and Vector Analysis",
        "credits": 3
    },
    "PHY103": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B206"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B207"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K103"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K104"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A605"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B206"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "PHY103",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Physics II",
        "credits": 3
    },
    "PHY104": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D6",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D7",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A405"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D8",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A407"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "PHY104",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Physics Lab",
        "credits": 1.5
    },
    "CSE205": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K103"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A603"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H103"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K104"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A605"
                    },
                    {
                        "day": "MON",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D6",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K112"
                    },
                    {
                        "day": "MON",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE205",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Data Structures",
        "credits": 3
    },
    "CSE206": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D6",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D7",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D8",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D9",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE206",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Data Structures Lab",
        "credits": 1.5
    },
    "ESD104": {
        "sections": [
            {
                "section": "260_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "J103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "J108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "L106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "J103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "J108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "260_D6",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "L106"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "ESD104",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 260",
        "title": "Digital and AI Competency",
        "credits": 0
    },
    "CSE201": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A606"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "K103"
                    },
                    {
                        "day": "MON",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H103"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "H103"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE201",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Object Oriented Programming",
        "credits": 3
    },
    "CSE202": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D4",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE202",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Object Oriented Programming Lab",
        "credits": 1.5
    },
    "CSE203": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H107"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H103"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE203",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Digital Logic Design",
        "credits": 3
    },
    "CSE204": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A204"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A204"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A204"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE204",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Digital Logic Design Lab",
        "credits": 1
    },
    "EEE101": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A606"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "K103"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "H103"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K104"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "EEE101",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Introduction to Electrical Engineering",
        "credits": 3
    },
    "EEE102": {
        "sections": [
            {
                "section": "261_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "261_D5",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "EEE102",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 261",
        "title": "Introduction to Electrical Engineering Lab",
        "credits": 1
    },
    "CSE207": {
        "sections": [
            {
                "section": "252_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A605"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B206"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A602"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B207"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE207",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 252",
        "title": "Algorithms",
        "credits": 3
    },
    "CSE208": {
        "sections": [
            {
                "section": "252_D1",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D2",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "J108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "J103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D4",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "J103"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE208",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 252",
        "title": "Algorithms Lab",
        "credits": 1.5
    },
    "MAT201": {
        "sections": [
            {
                "section": "252_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "H107"
                    },
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A606"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "MAT201",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 252",
        "title": "Differential Equations and Coordinate Geometry",
        "credits": 3
    },
    "CSE211": {
        "sections": [
            {
                "section": "252_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H107"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H107"
                    },
                    {
                        "day": "TUE",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H107"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE211",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 252",
        "title": "Computer Architecture",
        "credits": 3
    },
    "GED201": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K112"
                    },
                    {
                        "day": "WED",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "B206"
                    },
                    {
                        "day": "WED",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B207"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B206"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "252_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B207"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K105"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "GED201",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 252,250",
        "title": "Financial and Managerial Accounting",
        "credits": 3
    },
    "CSE209": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "B206"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K106"
                    },
                    {
                        "day": "WED",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE209",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 250",
        "title": "Database",
        "credits": 3
    },
    "CSE210": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D4",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE210",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 250",
        "title": "Database Lab",
        "credits": 1.5
    },
    "MAT203": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A606"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A606"
                    },
                    {
                        "day": "WED",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "MAT203",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 250",
        "title": "Probability and Statistics for Computing",
        "credits": 3
    },
    "EEE201": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K112"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B206"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K105"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B207"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "B207"
                    },
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "EEE201",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 250",
        "title": "Electrical Devices, Circuits and Pulse Techniques",
        "credits": 3
    },
    "EEE202": {
        "sections": [
            {
                "section": "250_D1",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D2",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D4",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D5",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "G107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "250_D6",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A607"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "EEE202",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 250",
        "title": "Electrical Devices, Circuits and Pulse Techniques Lab",
        "credits": 1
    },
    "CSE301": {
        "sections": [
            {
                "section": "251_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A602"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A605"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE301",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Web Programming",
        "credits": 3
    },
    "CSE302": {
        "sections": [
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D4",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE302",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Web Programming Lab",
        "credits": 1.5
    },
    "CSE303": {
        "sections": [
            {
                "section": "251_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B206"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "B207"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K106"
                    },
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A605"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE303",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Microprocessors, Microcontrollers and Embedded Systems",
        "credits": 3
    },
    "CSE304": {
        "sections": [
            {
                "section": "251_D1",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D2",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D4",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE304",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Microprocessors, Microcontrollers and Embedded Systems Lab",
        "credits": 1
    },
    "CSE313": {
        "sections": [
            {
                "section": "251_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A605"
                    },
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE313",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Software Engineering",
        "credits": 3
    },
    "CSE308": {
        "sections": [
            {
                "section": "251_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "09:00:AM - 11:00:AM",
                        "room": "J108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "251_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE308",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 251",
        "title": "Design Project I",
        "credits": 1
    },
    "CSE320": {
        "sections": [
            {
                "section": "241_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A501"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:30:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D4",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "02:00:PM - 04:00:PM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "OLD_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE320",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242,241,232,OLD",
        "title": "Design Project II",
        "credits": 1
    },
    "CSE305": {
        "sections": [
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K108"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K106"
                    },
                    {
                        "day": "MON",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K104"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE305",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242",
        "title": "Information System Design",
        "credits": 3
    },
    "CSE315": {
        "sections": [
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A602"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A605"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K106"
                    },
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K103"
                    },
                    {
                        "day": "MON",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K106"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE315",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242",
        "title": "Artificial Intelligence",
        "credits": 3
    },
    "CSE316": {
        "sections": [
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D5",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D6",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE316",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242",
        "title": "Artificial Intelligence Lab",
        "credits": 1.5
    },
    "CSE317": {
        "sections": [
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A603"
                    },
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K108"
                    },
                    {
                        "day": "SAT",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A606"
                    },
                    {
                        "day": "SUN",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D4",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K103"
                    },
                    {
                        "day": "SUN",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE317",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242",
        "title": "Computer Networking",
        "credits": 3
    },
    "CSE318": {
        "sections": [
            {
                "section": "242_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A502"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A503"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D4",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "A508"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D5",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K101"
                    }
                ],
                "teachers": null
            },
            {
                "section": "242_D6",
                "schedule": [
                    {
                        "day": "SUN",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K107"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE318",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 242",
        "title": "Computer Networking Lab",
        "credits": 1.5
    },
    "CSE321": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "H103"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A606"
                    }
                ],
                "teachers": null
            },
            {
                "section": "MERGED",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "with"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "with"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE321",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241,232",
        "title": "Human Computer Interaction",
        "credits": 3
    },
    "CSE323": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K103"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A602"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K106"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE323",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241,232",
        "title": "Cryptography and Cybersecurity",
        "credits": 3
    },
    "CSE413": {
        "sections": [
            {
                "section": "241_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K112"
                    },
                    {
                        "day": "WED",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "H103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K111"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE413",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241",
        "title": "Natural Language Processing",
        "credits": 3
    },
    "CSE414": {
        "sections": [
            {
                "section": "241_D1",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "09:00:PM - 11:00:PM",
                        "room": "L106"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D2",
                "schedule": [
                    {
                        "day": "MON",
                        "time": "01:30:PM - 03:30:PM",
                        "room": "K102"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D3",
                "schedule": [
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "L106"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE414",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241",
        "title": "Natural Language Processing Lab",
        "credits": 1
    },
    "ESP401": {
        "sections": [
            {
                "section": "241_D1",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K112"
                    },
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H103"
                    }
                ],
                "teachers": null
            },
            {
                "section": "241_D2",
                "schedule": [
                    {
                        "day": "TUE",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K105"
                    },
                    {
                        "day": "WED",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "H105"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "ESP401",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241",
        "title": "Professional English",
        "credits": 2
    },
    "CSE400A": {
        "sections": [],
        "formalCode": "CSE400A",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 241",
        "title": "Final Year Project/Thesis",
        "credits": 2
    },
    "CSE400B": {
        "sections": [],
        "formalCode": "CSE400B",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 232",
        "title": "Final Year Project/Thesis",
        "credits": 2
    },
    "GED407": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K103"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B206"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "K104"
                    },
                    {
                        "day": "WED",
                        "time": "01:30:PM - 03:00:PM",
                        "room": "B207"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A603"
                    },
                    {
                        "day": "WED",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K112"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "GED407",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 232",
        "title": "Professional Ethics and Environmental Protection",
        "credits": 2
    },
    "CSE435": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K108"
                    },
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K108"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K108"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE435",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 232",
        "title": "Data Mining",
        "credits": 3
    },
    "CSE453": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A603"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "CSE453",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 232",
        "title": "Software Testing and Quality Assurance",
        "credits": 3
    },
    "GED403": {
        "sections": [
            {
                "section": "232_D1",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K105"
                    },
                    {
                        "day": "TUE",
                        "time": "11:30:AM - 01:00:PM",
                        "room": "K105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D2",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K105"
                    },
                    {
                        "day": "TUE",
                        "time": "10:00:AM - 11:30:AM",
                        "room": "K105"
                    }
                ],
                "teachers": null
            },
            {
                "section": "232_D3",
                "schedule": [
                    {
                        "day": "SAT",
                        "time": "03:00:PM - 04:30:PM",
                        "room": "K103"
                    },
                    {
                        "day": "TUE",
                        "time": "08:30:AM - 10:00:AM",
                        "room": "A603"
                    }
                ],
                "teachers": null
            }
        ],
        "formalCode": "GED403",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - 232",
        "title": "Industrial and Operational Management",
        "credits": 3
    },
    "CSE400C": {
        "sections": [],
        "formalCode": "CSE400C",
        "program": "CSE(Regular)",
        "batch": "2027, Spring - OLD",
        "title": "Final Year Project/Thesis",
        "credits": 2
    }
}
