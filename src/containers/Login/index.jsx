import logo from './../../assets/logo.svg'
import { Button } from '../../components/index';
import { Container, Form, Link, InputContainer, LeftContainer, RightContainer, Title } from "./styles";
import { api } from '../../services/axios.js'

import { useForm } from "react-hook-form";
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from "yup";
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom';
import { useUser } from '../../hooks/UserContext.jsx';
import { use } from 'react';

export function Login() {
    //objeto de yup de validação comum
    const schema = yup.object({
        email: yup.string().required().email(),
        senha: yup.string().required().min(8),
    }).required();

    const navigate = useNavigate();
    //isso é uma desestruturação, la dentro de useForm isso tudo existe já, mas estou desestruturando
    //A validação é feita pelo Yup isso aqui meio que só captura o state do form
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    const { putUserData } = useUser();

    const onSubmit = async data => {
        try {
            //crianda uma alias userData
            const { data: userData } = await toast.promise(
                api.post('/session', {
                    email: data.email,
                    password_hash: data.senha,
                }),
                {
                    pending: 'Carregando',
                    success: {
                        render() {
                            setTimeout(() => {
                                userData?.admin ? navigate('/admin/pedidos') :
                                    navigate('/')
                            }, 2000)

                            //jeito antigo de salvar token, o novo é salvando no useContext
                            // if (resposta.data.token)
                            //salvando meu token de acesso
                            // localStorage.setItem('tokenDevburguer', resposta.data.token)
                            return `${'Bem vindo de volta!'}`
                        },
                        // other options
                        icon: "🟢",
                    },

                    error: 'Email ou senha errados'
                }
            )
            console.log(userData)

            //mandando os dados lá para o UserContext, aonde vou guardar eles no LocalStorage
            putUserData(userData)

        } catch (error) {
            console.log(data)
            console.log(error.errors)
        }
    }

    return (
        <Container>
            <LeftContainer>
                <img src={logo} alt='logo-devburguer' />
            </LeftContainer>
            <RightContainer>
                <Title>
                    Olá, seja bem vindo ao <span>Dev Burguer!</span>
                    <br />
                    Acesse com seu <span>Login e senha.</span>
                </Title>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label for="email">Email</label>
                        {/* {..register(email)} ->registrando campo que deve ser validado */}
                        <input {...register("email")} id="email" type="email" />
                        {/* mensagem de error */}
                    </InputContainer>
                    <InputContainer>
                        <label for="password">Senha</label>
                        <input {...register("senha")} id="password" type="password" />
                        <p>{errors.senha?.message}</p>
                    </InputContainer>
                    <Button typeButton="submit">Entrar</Button>
                </Form>
                <p> <Link to={'/cadastro'}>Não possui conta? Clique aqui.</Link></p>
            </RightContainer>
        </Container>
    );
}
