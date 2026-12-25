import React, { useRef } from 'react'
import { Box, IconButton, InputBase, Tooltip } from '@mui/material'
import ClearIcon from '@mui/icons-material/Clear'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const CaseSensitiveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M10.2 12.5h1.1l.4-1.1h1.9l.4 1.1h1.1L13.1 7h-0.9l-2 5.5zm1.8-2.1.7-2 .7 2h-1.4zM1 12.5h1.4l.8-2.1h3.1l.8 2.1h1.4L5.4 3.5H4.1L1 12.5zm2.6-3.3 1.1-3.1 1.1 3.1H3.6z" />
  </svg>
)

const WholeWordIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M1 11h14v1.5H1V11zm1.3-1.5h1.3l.7-1.9h2.7l.7 1.9H9L6.4 3H5.1L2.3 9.5zm2.4-3.1L5.7 4l1 2.4H4.7zm5.1 3.1h2.4c1.3 0 2.1-.6 2.1-1.6 0-.7-.4-1.2-1.1-1.4.5-.2.9-.7.9-1.3 0-.9-.7-1.5-1.9-1.5H9.8v6.5zm1.3-3.8h1c.6 0 .9.3.9.7s-.3.7-.9.7h-1V5.7zm0 2.7h1.1c.7 0 1.1.3 1.1.8s-.4.8-1.1.8h-1.1V8.4z" />
  </svg>
)

const RegexIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M10.8 2.5h1.4v3.1l2.6-1.5.7 1.2-2.6 1.5 2.6 1.5-.7 1.2-2.6-1.5v3.1h-1.4V8.3L8.2 9.8l-.7-1.2 2.6-1.5-2.6-1.5.7-1.2 2.6 1.5V2.5zM2.5 11.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
  </svg>
)

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  caseSensitive?: boolean
  onToggleCaseSensitive?: () => void
  wholeWord?: boolean
  onToggleWholeWord?: () => void
  useRegex?: boolean
  onToggleRegex?: () => void
  matchCount?: number
  currentMatchIndex?: number
  onPrevMatch?: () => void
  onNextMatch?: () => void
  onClear?: () => void
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Find',
  caseSensitive = false,
  onToggleCaseSensitive,
  wholeWord = false,
  onToggleWholeWord,
  useRegex = false,
  onToggleRegex,
  matchCount,
  currentMatchIndex,
  onPrevMatch,
  onNextMatch,
  onClear,
  onKeyDown,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleClear = () => {
    onChange('')
    onClear?.()
    inputRef.current?.focus()
  }

  const toggleSx = (active: boolean) => ({
    width: 22,
    height: 22,
    p: 0,
    borderRadius: '3px',
    border: '1px solid',
    borderColor: active ? 'primary.main' : 'transparent',
    bgcolor: active ? 'action.selected' : 'transparent',
    color: active ? 'primary.main' : 'text.secondary',
    '&:hover': {
      bgcolor: active ? 'action.selected' : 'action.hover',
      color: 'text.primary',
    },
  })

  const navBtnSx = {
    width: 24,
    height: 24,
    p: 0,
    borderRadius: '4px',
    color: 'text.secondary',
    '&:hover': {
      bgcolor: 'action.hover',
      color: 'text.primary',
    },
  }

  const hasResults = typeof matchCount === 'number'
  const matchLabel = !(value ?? "")
    ? ''
    : hasResults && matchCount > 0
      ? `${(currentMatchIndex ?? 0) + 1} of ${matchCount}`
      : hasResults
        ? 'No results'
        : ''

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
        px: 0.5,
        py: 0.35,
        borderRadius: '4px',
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 2,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.25,
          pl: 1,
          pr: 0.5,
          height: 28,
          minWidth: 220,
          borderRadius: '3px',
          border: '1px solid',
          borderColor: 'divider',
          '&:focus-within': {
            borderColor: 'primary.main',
          },
        }}
      >
        <InputBase
          inputRef={inputRef}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          sx={{
            flex: 1,
            fontSize: 13,
            lineHeight: 1.2,
            '& input': { p: 0 },
          }}
        />

        {onToggleCaseSensitive && (
          <Tooltip title="Match Case (Alt+C)">
            <IconButton size="small" onClick={onToggleCaseSensitive} sx={toggleSx(caseSensitive)}>
              <CaseSensitiveIcon />
            </IconButton>
          </Tooltip>
        )}

        {onToggleWholeWord && (
          <Tooltip title="Match Whole Word (Alt+W)">
            <IconButton size="small" onClick={onToggleWholeWord} sx={toggleSx(wholeWord)}>
              <WholeWordIcon />
            </IconButton>
          </Tooltip>
        )}

        {onToggleRegex && (
          <Tooltip title="Use Regular Expression (Alt+R)">
            <IconButton size="small" onClick={onToggleRegex} sx={toggleSx(useRegex)}>
              <RegexIcon />
            </IconButton>
          </Tooltip>
        )}

        {(value?.length ?? 0) > 0 && (
          <Tooltip title="Clear (Escape)">
            <IconButton size="small" onClick={handleClear} sx={navBtnSx} aria-label="Clear search">
              <ClearIcon sx={{ fontSize: 15 }} />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      {matchLabel && (
        <Box
          sx={{
            px: 0.5,
            fontSize: 12,
            whiteSpace: 'nowrap',
            color: hasResults && matchCount === 0 ? 'error.main' : 'text.secondary',
          }}
        >
          {matchLabel}
        </Box>
      )}

      {onPrevMatch && (
        <Tooltip title="Previous Match (Shift+F3)">
          <IconButton size="small" onClick={onPrevMatch} sx={navBtnSx} aria-label="Previous match">
            <KeyboardArrowUpIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      )}

      {onNextMatch && (
        <Tooltip title="Next Match (F3)">
          <IconButton size="small" onClick={onNextMatch} sx={navBtnSx} aria-label="Next match">
            <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  )
}

export default SearchBar