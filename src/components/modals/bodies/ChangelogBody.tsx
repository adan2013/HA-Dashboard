import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined'
import ComputerOutlinedIcon from '@mui/icons-material/ComputerOutlined'
import StorageOutlinedIcon from '@mui/icons-material/StorageOutlined'
import Markdown from 'markdown-to-jsx'
import { useEffect, useRef, useState } from 'react'
import frontendChangelog from '../../../../CHANGELOG.md?raw'
import { useBackend } from '../../../contexts/BackendContext'
import { useModalContext } from '../../../contexts/ModalContext'
import { ChangelogModalParams } from '../../../contexts/modalUtils'
import Spinner from '../../basic/Spinner'
import { ModalBody, ModalButton, ModalFooter } from '../ModalElements'

const ChangelogBody = () => {
  const modal = useModalContext()
  const { source } = modal.state.params as ChangelogModalParams
  const [active, setActive] = useState(source)
  const backend = useBackend()
  const requested = useRef(false)
  const [markdown, setMarkdown] = useState<string>()
  const [failed, setFailed] = useState(false)
  const showBackend = active === 'backend'

  useEffect(() => {
    if (!showBackend || requested.current || failed) return
    requested.current = true
    backend.getBackendChangelog().then(
      data => {
        if (typeof data === 'string' && data.trim()) setMarkdown(data)
        else setFailed(true)
      },
      () => setFailed(true)
    )
  }, [backend, showBackend, failed])

  const retry = () => {
    requested.current = false
    setFailed(false)
  }

  const content = showBackend ? markdown : frontendChangelog
  return (
    <ModalBody>
      <div
        key={active}
        className="h-[calc(85vh-4rem)] overflow-y-auto overscroll-contain px-5 sm:px-10"
      >
        {content && (
          <Markdown
            className="mx-auto max-w-3xl break-words py-6 leading-relaxed text-gray-100"
            options={{
              disableParsingRawHTML: true,
              overrides: {
                h1: { props: { className: 'text-2xl font-bold' } },
                h2: {
                  props: {
                    className: 'mb-2 mt-6 text-xl font-semibold text-blue-300'
                  }
                },
                ul: { props: { className: 'list-disc space-y-1 pl-5' } },
                p: {
                  props: {
                    className:
                      'mt-2 border-b border-gray-600 pb-5 text-sm text-gray-400 last:border-0'
                  }
                },
                code: {
                  props: { className: 'rounded bg-gray-900 px-1 text-sm' }
                }
              }
            }}
          >
            {content}
          </Markdown>
        )}
        {!content && !failed && <Spinner />}
        {!content && failed && (
          <div className="flex-center h-full flex-col gap-4 text-center">
            <p role="alert">Unable to load the backend changelog.</p>
            <button
              type="button"
              className="rounded bg-blue-700 px-6 py-3 hover:bg-blue-600"
              onClick={retry}
            >
              Retry
            </button>
          </div>
        )}
      </div>
      <ModalFooter>
        <ModalButton
          name={showBackend ? 'Show frontend' : 'Show backend'}
          icon={
            showBackend ? <ComputerOutlinedIcon /> : <StorageOutlinedIcon />
          }
          onClick={() => setActive(showBackend ? 'frontend' : 'backend')}
        />
        <ModalButton
          name="Close"
          icon={<CloseOutlinedIcon />}
          onClick={modal.closeModal}
        />
      </ModalFooter>
    </ModalBody>
  )
}

export default ChangelogBody
