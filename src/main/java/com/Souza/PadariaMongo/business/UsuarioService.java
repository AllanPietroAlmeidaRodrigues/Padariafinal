package com.Souza.PadariaMongo.business;

import com.Souza.PadariaMongo.infrastructure.entitys.Usuario;
import com.Souza.PadariaMongo.infrastructure.entitys.Counter;
import com.Souza.PadariaMongo.infrastructure.repository.UsuarioRepository;
import com.Souza.PadariaMongo.infrastructure.repository.CounterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;

    @Autowired
    private CounterRepository counterRepository;

    public UsuarioService(UsuarioRepository repository, CounterRepository counterRepository) {
        this.repository = repository;
        this.counterRepository = counterRepository;
    }

    /**
     * Método para gerar próximo ID sequencial.
     */
    public int getNextSequence(String name) {
        Counter counter = counterRepository.findById(name).orElse(new Counter());
        counter.setId(name);
        counter.setSeq(counter.getSeq() + 1);
        counterRepository.save(counter);
        return counter.getSeq();
    }

    /**
     * Salva um novo usuário no banco de dados com ID sequencial.
     */
    public void salvarUsuario(Usuario usuario) {
        int idUsuario = getNextSequence("usuarioId");
        usuario.setIdUsuario(idUsuario); // Certifique-se de ter este campo na classe Usuario
        repository.save(usuario);
    }

    /**
     * Busca um usuário pelo CPF.
     */
    public Usuario buscarUsuarioPorCpf(String cpf) {
        return repository.findByCpf(cpf)
                .orElseThrow(() -> new RuntimeException("CPF não encontrado."));
    }

    /**
     * Deleta um usuário com base no CPF.
     */
    public void deletarUsuarioPorCpf(String cpf) {
        repository.deleteByCpf(cpf);
    }

    /**
     * Atualiza os dados de um usuário com base no CPF.
     */
    public void atualizarUsuarioPorCpf(String cpf, Usuario usuario) {
        Usuario usuarioEntity = repository.findByCpf(cpf)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado."));

        if (usuario.getNome() != null) {
            usuarioEntity.setNome(usuario.getNome());
        }
        if (usuario.getEmail() != null) {
            usuarioEntity.setEmail(usuario.getEmail());
        }
        if (usuario.getTelefone() != null) {
            usuarioEntity.setTelefone(usuario.getTelefone());
        }
        if (usuario.getDataNascimento() != null) {
            usuarioEntity.setDataNascimento(usuario.getDataNascimento());
        }

        repository.save(usuarioEntity);
    }

    /**
     * Lista todos os usuários cadastrados.
     */
    public List<Usuario> listarTodos() {
        return repository.findAll();
    }
}