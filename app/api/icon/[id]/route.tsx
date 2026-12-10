import { createIconRoute } from '@schleegleixner/react-statamic-api/routes/icon'
import ReactIcons from '@schleegleixner/react-adobe-icons-package'
import iconMap from '@/mapping/IconMapping'
import Placeholder from '@/components/Icons/Placeholder'

export const GET = createIconRoute({ ...iconMap, ...ReactIcons }, Placeholder)
