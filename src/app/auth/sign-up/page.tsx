"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Controller, useForm } from "react-hook-form";
import { signup } from "@/app/schemas/signup";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export default function SignUp() {
    const form = useForm({
        resolver: zodResolver(signup),
        defaultValues: {
            name: "",
            email: '',
            password: ''
        }
    })

    const onSubmit=()=>{
        console.log("yooo")
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create an account and Get Started</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Full Name
                                    </FieldLabel>
                                    <Input
                                       aria-invalid={fieldState.invalid}
                                        placeholder="Jhon doe"
                                        {...field}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Email
                                    </FieldLabel>
                                    <Input
                                     aria-invalid={fieldState.invalid}
                                        placeholder="abc@gmail.com"
                                        {...field}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                                                <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel>
                                        Password
                                    </FieldLabel>
                                    <Input
                                     aria-invalid={fieldState.invalid}
                                        placeholder="Jhon doe"
                                        {...field}
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                         <Button>Submit</Button>
                    </FieldGroup>

                   
                </form>
            </CardContent>
        </Card>
    )
}