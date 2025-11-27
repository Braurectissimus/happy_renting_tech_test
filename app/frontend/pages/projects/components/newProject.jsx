import { useFormik } from 'formik'
import { Drawer } from '@components'
import { createProject } from '@actions/projectActions'
import ProjectForm from './projectForm'

const NewProject = () => {
  const formik = onClose => useFormik({
    initialValues: {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      role: 'member'
    },
    onSubmit: values => createProject(values).then(() => onClose())
  })

  return (
    <Drawer title="Create User" reload>
      {onClose => <ProjectForm formik={formik(onClose)} />}
    </Drawer>
  )
}

export default NewProject
