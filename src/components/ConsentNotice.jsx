import React from 'react'

// ConsentNotice
// Props:
// - confirmed: boolean
// - onChange: (newVal: boolean) => void
// - policyHref?: string (optional link to policy)
export default function ConsentNotice({ confirmed, onChange, policyHref }) {
  return (
    <div className="mt-2 rounded border border-amber-200 bg-amber-50 p-3 text-amber-900">
      <p className="text-sm">
        By cloning a voice, you confirm you have the rights to use this recording.
      </p>
      <div className="mt-2 flex items-start gap-2">
        <input
          id="consent-checkbox"
          type="checkbox"
          checked={!!confirmed}
          onChange={(e) => onChange?.(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
        />
        <label htmlFor="consent-checkbox" className="text-sm text-amber-900 select-none cursor-pointer">
          I confirm
        </label>
      </div>
      <div className="mt-2">
        {policyHref ? (
          <a
            href={policyHref}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-amber-800 underline hover:text-amber-900"
            title="Voice cloning should respect ethical guidelines—only clone voices you own or have consent for."
          >
            Read policy and ethical guidelines
          </a>
        ) : (
          <span
            className="text-xs text-amber-800"
            title="Voice cloning should respect ethical guidelines—only clone voices you own or have consent for."
          >
            Voice cloning should respect ethical guidelines—only clone voices you own or have consent for.
          </span>
        )}
      </div>
    </div>
  )
}
