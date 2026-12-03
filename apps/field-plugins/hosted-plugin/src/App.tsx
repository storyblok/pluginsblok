import FieldPlugin from './components/FieldPlugin'
import { FunctionComponent } from 'react'
import { useFieldPlugin } from '@storyblok/field-plugin/react'

const App: FunctionComponent = () => {
  const plugin = useFieldPlugin()

  if (plugin.type === 'loading') {
    return <Loading />
  } else if (plugin.type === 'error') {
    return <Error error={plugin.error} />
  } else if (!plugin.data.options.HOST_URL) {
    return <p>Set the HOST_URL option to the URL of the hosted plugin.</p>
  } else {
    return <FieldPlugin hostUrl={plugin.data.options.HOST_URL} />
  }
}

const Loading: FunctionComponent = () => <p>Loading...</p>
const Error: FunctionComponent<{ error: Error }> = (props) => {
  console.error(props.error)
  return <p>An error occured, please see the console for more details.</p>
}
export default App
