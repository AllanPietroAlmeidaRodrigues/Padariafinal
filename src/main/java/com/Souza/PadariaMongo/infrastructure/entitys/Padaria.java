package com.Souza.PadariaMongo.infrastructure.entitys;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "padaria")
public class Padaria {

    @Id
    private String id;

    private String nome;

    private Double preco;

    private Integer quantidade;
}