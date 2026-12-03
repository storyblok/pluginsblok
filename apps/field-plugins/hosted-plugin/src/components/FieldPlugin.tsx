import { FunctionComponent, useEffect, useRef } from 'react'

const FieldPlugin: FunctionComponent<{ hostUrl: string }> = ({ hostUrl }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  // hostUrl: http://localhost:8081/hi
  // childOrigin: http://localhost:8081
  const childOrigin = new URL(hostUrl).origin

  const iframeSrc = hostUrl.includes('?')
    ? hostUrl + '&' + window.location.search.slice(1)
    : hostUrl + window.location.search

  useEffect(() => {
    window.addEventListener('message', (e) => {
      if (e.origin === childOrigin) {
        // from child
        window.parent.postMessage(e.data, '*')
      } else {
        // from parent
        iframeRef.current?.contentWindow?.postMessage(e.data, '*')
      }
    })
  }, [])

  return (
    <iframe
      ref={iframeRef}
      src={iframeSrc}
    />
  )
}

export default FieldPlugin
