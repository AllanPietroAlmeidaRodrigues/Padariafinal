package com.Souza.PadariaMongo.dto;

import lombok.Data;
import java.util.List;

@Data
public class CompraRequestDTO {
    private String usuarioId;           // Alterado para String, compatível com ObjectId do MongoDB
    private List<String> produtosIds;   // Alterado para List<String> para IDs de documentos MongoDB
    private Integer quantidade;
}