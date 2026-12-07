import '../../css/accessibility-tags.css'

const accessibilityLabels = {
  fisica: { label: 'Acessibilidade Física', icon: '♿' },
  auditiva: { label: 'Acessibilidade Auditiva', icon: '🤟' },
  visual: { label: 'Acessibilidade Visual', icon: '👁' },
  neurodivergente: { label: 'Apoio a pessoas neurodivergentes', icon: '🧩' },
}

export default function AccessibilityTags({ groups = [] }) {
  if (!Array.isArray(groups) || groups.length === 0) return null

  return (
    <ul className="accessibility-tags" aria-label="Recursos de acessibilidade">
      {groups.map((group) => {
        const accessibility = accessibilityLabels[group]
        if (!accessibility) return null

        return (
          <li className="accessibility-tags__item" key={group}>
            <span aria-hidden="true">{accessibility.icon}</span>
            {accessibility.label}
          </li>
        )
      })}
    </ul>
  )
}
