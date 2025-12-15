package com.Souza.PadariaMongo.business;

import com.Souza.PadariaMongo.infrastructure.entitys.Padaria;
import com.Souza.PadariaMongo.infrastructure.repository.PadariaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PadariaService {

    private final PadariaRepository padariaRepository;

    public void salvarPadaria(Padaria padaria) {
        padariaRepository.save(padaria);
    }

    public Padaria buscarPorId(String id) {
        return padariaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item de padaria não encontrado com Id: " + id));
    }

    public List<Padaria> listarTodos() {
        return padariaRepository.findAll();
    }

    public void atualizarPadaria(String id, Padaria novaPadaria) {
        Padaria existente = padariaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item de padaria não encontrado com Id: " + id));
        existente.setNome(novaPadaria.getNome());
        existente.setPreco(novaPadaria.getPreco());
        existente.setQuantidade(novaPadaria.getQuantidade());

        padariaRepository.save(existente);
    }

    public void deletarPorId(String id) {
        padariaRepository.deleteById(id);
    }
}