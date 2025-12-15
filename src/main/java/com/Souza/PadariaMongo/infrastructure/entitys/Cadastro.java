
package com.Souza.PadariaMongo.infrastructure.entitys;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@AllArgsConstructor
@NoArgsConstructor
@Builder
@Getter
@Setter
@Document(collection = "cadastro")
public class Cadastro {

    @Id
    private String id;

    private String nome;

    private Integer idade;
}