import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import customParse from "dayjs/plugin/customParseFormat"

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(customParse)

const HOTEL_TZ = "Asia/Kolkata"

// ✅ ISO → DD-MM-YYYY (DISPLAY)
export const displayDate = (iso) => {
  return dayjs.tz(iso, HOTEL_TZ).format("DD-MM-YYYY")
}

// ✅ UI → ISO for backend
export const toISODate = (uiDate) => {
  return dayjs(uiDate, "DD-MM-YYYY").format("YYYY-MM-DD")
}

// ✅ Current hotel date
export const todayISO = () => {
  return dayjs().tz(HOTEL_TZ).format("YYYY-MM-DD")
}
