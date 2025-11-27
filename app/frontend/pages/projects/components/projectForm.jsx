import PropTypes from 'prop-types'
import { Form, Input } from '@components'

const ProjectForm = ({ formik }) => (
  <Form onSubmit={formik.handleSubmit}>
    <Input formik={formik} field="title" placeholder="test_technique" />
    <Input formik={formik} field="description" placeholder="ruby & vite & react" />
    <Input formik={formik} field="user_id" placeholder="1" />
  </Form>
)

ProjectForm.propTypes = {
  formik: PropTypes.shape({
    handleSubmit: PropTypes.func.isRequired
  }).isRequired
}

export default ProjectForm
