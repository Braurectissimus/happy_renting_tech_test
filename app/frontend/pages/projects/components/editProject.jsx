import { useFormik } from 'formik'
import { useLoaderData } from 'react-router-dom'
import { updateProject } from '@actions/projectActions'
import { Drawer } from '@components'
import ProjectForm from './projectForm'

const EditProject = () => {
  const data = useLoaderData()

  const formik = onClose => useFormik({
    initialValues: { ...data },
    onSubmit: values => updateProject(data.id, values).then(() => onClose())
  })

  return (
    <Drawer title={`Edit ${data.full_name}`}>
      {onClose => <ProjectForm formik={formik(onClose)} />}
    </Drawer>
  )
}

export default EditProject
