import logo from './../../assets/logo.svg'
import { Button } from '../../components/index';
import { Container, Form, InputContainer, LeftContainer, Link, RightContainer, Title } from "./styles";
import { api } from '../../services/axios.js'
import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';
export function Register() {
    const navigate = useNavigate();

    //objeto de yup de validação comum
    const schema = yup.object({
        name: yup.string().required(),
        email: yup.string().required().email(),
        senha: yup.string().required().min(8),
        confirmedPassword: yup.string().required().oneOf([yup.ref('senha')], 'As senhas devem ser iguais'),
    }).required();

    //isso é uma desestruturação, la dentro de useForm isso tudo existe já, mas estou desestruturando
    //A validação é feita pelo Yup isso aqui meio que só captura o state do form
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });


    const onSubmit = async data => {
        try {
            const { dataRes, status } = await api.post('/users',
                {
                    email: data.email,
                    password_hash: data.senha,
                    name: data.name,
                    admin: false,
                },
                { validateStatus: () => true }
            )
            if (status === 200 || status === 201) {
                toast.success('Usuário cadastrado com sucesso')
                setTimeout(() => {
                    navigate('/login')
                }, 2000)
            } else if (status === 409) {
                toast.error('Usuário já cadastrado, faça login para continuar')
            }
        } catch (error) {
            toast.error('Falha no sistema, tente novamente')
        }
    }




    return (
        <Container>
            <LeftContainer>
                <img src={logo} alt='logo-devburguer' />
            </LeftContainer>
            <RightContainer>
                <Title>
                    <span>Criar Conta</span>
                </Title>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label for="name">Nome</label>
                        {/* {..register(name)} ->registrando campo que deve ser validado */}
                        <input {...register("name")} id="name" type="name" />
                        {/* mensagem de error */}
                        <p>{errors.name?.message}</p>
                    </InputContainer>
                    <InputContainer>
                        <label for="email">Email</label>
                        <input {...register("email")} id="email" type="email" />
                        <p>{errors.email?.message}</p>
                    </InputContainer>

                    <InputContainer>
                        <label for="password">Senha</label>
                        <input {...register("senha")} id="password" type="password" />
                        <p>{errors.senha?.message}</p>
                    </InputContainer>

                    <InputContainer>
                        <label for="confirmedPassword">Confirmar Senha</label>
                        <input {...register("confirmedPassword")} id="confirmedPassword" type="password" />
                        <p>{errors.confirmedPassword?.message}</p>
                    </InputContainer>


                    <Button typeButton="submit">Cadastrar</Button>
                </Form>
                <Link to='/login'>Já possui conta? Clique aqui.</Link>
            </RightContainer>
        </Container>
    );
}

export default Register;