package com.Souza.PadariaMongo.infrastructure.entitys;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "usuarios")
public class Usuario {

    @Id
    private String id; // ObjectId padrão do MongoDB

    private int idUsuario; // <-- Campo para ID sequencial

    private String nome;

    private String cpf;

    private LocalDate dataNascimento;

    private String email;

    private String telefone;
}