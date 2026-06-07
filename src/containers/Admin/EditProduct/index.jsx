import { useEffect, useState } from 'react';
import { Controller, Form, useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import { api } from '../../../services/axios'
import { ImageIcon } from '@phosphor-icons/react';
import { ErrorMessage, DivCheckBox, ImgContainer, ImgProduct, SubmitButton, Formulario, Container, Input, InputGroup, Label, LabelUpload, Select } from './styles'
import { toast } from 'react-toastify';

//pegando os dados que enviamos via state no useNavigate
import { useLocation, useNavigate } from 'react-router-dom';

export function EditProduct() {
    const [categories, setCategories] = useState([])
    const [fileName, setFileName] = useState(null)

    const { state: { product } } = useLocation();

    const navigate = useNavigate();
    const schema = yup.object({
        name: yup.string(),
        price: yup.number().positive().typeError('Digite o preço do pedido'),
        category: yup.object(),
        offer: yup.bool(),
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
        productFormData.append('offer', data.offer)
        productFormData.append('price', data.price * 100)
        productFormData.append('categorie_id', data.category.id)
        productFormData.append('file', data.file[0])

        await toast.promise(
            api.put(`products/${product.id}`, productFormData), {
            pending: 'Salvando produto...',
            success: 'Produto salvo com sucesso',
            error: 'Falha ao salvar produto, tente novamente',
        },
            setTimeout(() => {
                navigate('/admin/produtos')
            }, 2000)
        )
    }

    return (
        <Container>
            <Formulario onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome</Label>
                    <Input defaultValue={product.name} {...register('name')} type='text' />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input defaultValue={product.price / 100} {...register('price')} type='number' />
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

                <ImgContainer>
                    <ImgProduct src={product.url} alt={product.name} />
                </ImgContainer>

                <InputGroup>
                    <Label>Categoria</Label>

                    <Controller
                        name='category'
                        control={control}
                        defaultValue={product.categorie}
                        render={({ field }) => (
                            < Select
                                {...field}
                                placeholder="Categorias"
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                menuPortalTarget={document.body}
                                defaultValue={product.categorie}
                            />
                        )} />



                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </InputGroup>


                <InputGroup>
                    <DivCheckBox>
                        <Label for='checkOffer'>Produto em oferta</Label>
                        <input {...register('offer')} id='checkOffer' type='checkbox' defaultChecked={product.offer} />
                    </DivCheckBox>
                </InputGroup>

                <SubmitButton>Salvar Alterações</SubmitButton>
            </Formulario>
        </Container>
    )
}