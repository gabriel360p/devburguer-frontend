import { useEffect, useState } from 'react';
import { Controller, Form, useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import { api } from '../../../services/axios'
import { ImageIcon } from '@phosphor-icons/react';
import { ErrorMessage, SubmitButton, Formulario, Container, Input, InputGroup, Label, LabelUpload, Select } from './styles'
import { toast } from 'react-toastify';
export function NewProduct() {
    const [categories, setCategories] = useState([])
    const [fileName, setFileName] = useState(null)


    const schema = yup.object({
        name: yup.string().required('Digite o nome do produto'),
        price: yup.number().required('Digite o preço do produto').positive().typeError('Digite o preço do pedido'),
        category: yup.object().required('Informe uma categoria'),
        file: yup.mixed()
            .test('fileSize', 'Carregue arquivos de até 4mb', value => {
                return value && value.length > 0 && value[0].size <= 4194304
            })
            .test('required', 'Escolha um arquivo para continuar', value => {
                return value && value.length > 0
            })
        ,
    })

    useEffect(() => {
        async function loadCategories() {
            try {
                const { data } = await api.get('categories')
                setCategories(data.categories)
            } catch (error) {
                console.log(error)
            }

        } loadCategories()
    }, [])




    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const onSubmit = async (data) => {
        console.log(data)
        const productFormData = new FormData();
        productFormData.append('name', data.name)
        productFormData.append('price', data.price * 100)
        productFormData.append('categorie_id', data.category.id)
        productFormData.append('file', data.file[0])

        await toast.promise(
            api.post('products', productFormData), {
            pending: 'Adicionando produto',
            success: 'Produto salvo com sucesso',
            error: 'Falha ao salvar produto, tente novamente',
        }
        )
    }

    return (
        <Container>
            <Formulario onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome</Label>
                    <Input {...register('name')} type='text' />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input {...register('price')} type='number' />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <ImageIcon />
                        <input
                            type='file'
                            {...register('file')}
                            accept='image/png, image/jpeg'

                            onChange={(value) => {
                                setFileName(value.target.files[0]?.name);
                                register('file').onChange(value)//informando ao react hook forms que estamos passando um arquivo
                            }}

                        />

                        {fileName || 'Upload de produto'}

                    </LabelUpload>

                    <ErrorMessage>{errors?.file?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria</Label>

                    <Controller
                        name='category'
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                placeholder="Categorias"
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                menuPortalTarget={document.body}
                            />
                        )} />



                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </InputGroup>
                <SubmitButton>Adicionar produto</SubmitButton>
            </Formulario>
        </Container>
    )
}