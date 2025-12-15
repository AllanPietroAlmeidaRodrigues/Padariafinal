package com.Souza.PadariaMongo.Controller;

import com.Souza.PadariaMongo.dto.CompraRequestDTO;
import com.Souza.PadariaMongo.business.CompraService;
import com.Souza.PadariaMongo.infrastructure.entitys.Compra;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/compras")
@RequiredArgsConstructor
public class CompraController {

    private final CompraService compraService;

    @PostMapping
    public ResponseEntity<Compra> criarCompra(@RequestBody CompraRequestDTO dto) {
        Compra novaCompra = compraService.criarCompraComDTO(dto);
        return ResponseEntity.ok(novaCompra);
    }
}