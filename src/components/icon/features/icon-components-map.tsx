import type { FC } from "react"
import type { IconName } from '../icon'
import { ArrowLeft } from '../assets/arrow-left'
import { ChevronDown } from '../assets/chevron-down'
import { ChevronLeft } from '../assets/chevron-left'
import { ChevronRight } from '../assets/chevron-right'
import { Dismiss } from '../assets/dismiss'
import { Error } from '../assets/error'
import { EyeClosed } from '../assets/eye-closed'
import { EyeOpen } from '../assets/eye-open'
import { House } from '../assets/house'
import { Info } from '../assets/info'
import { Invoice } from '../assets/invoice'
import { Success } from '../assets/success'
import { Trash } from '../assets/trash'
import { UsersThree } from '../assets/users-three'
import { Warning } from '../assets/warning'

export const iconComponentsMap: Record<IconName, FC> = {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dismiss,
  Error,
  EyeClosed,
  EyeOpen,
  House,
  Info,
  Invoice,
  Success,
  Trash,
  UsersThree,
  Warning,
}
