import { useState, useEffect } from 'react'
import InstitutionalBackdrop from '../components/atoms/layout/InstitutionalBackdrop'
import AcademicCalendarSection from '../components/organisms/pregrado/AcademicCalendarSection'
import {
  curriculumCalendarMeta as defaultCalendarMeta,
  loadCalendarPageData,
} from '../services/pregradoCurriculumData'

function PregradoAcademicCalendarPage() {
  const [calendarMeta, setCalendarMeta] = useState(defaultCalendarMeta)

  useEffect(() => {
    let isMounted = true
    loadCalendarPageData().then((data) => {
      if (!isMounted) return
      if (data.calendarMeta) setCalendarMeta(data.calendarMeta)
    })
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="pregrado-page relative min-h-screen overflow-x-hidden bg-[#f1f5f9] text-slate-900 selection:bg-[#00447e] selection:text-white">
      <InstitutionalBackdrop />

      <div className="relative z-10 pb-24 pt-16">
        <AcademicCalendarSection calendarMeta={calendarMeta} />
      </div>
    </div>
  )
}

export default PregradoAcademicCalendarPage
