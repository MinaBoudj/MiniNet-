//Composant: UserManager
package com.mininet.service;

import com.mininet.dto.LoginRequest;
import com.mininet.dto.RegisterRequest;
import com.mininet.dto.UserDTO;
import com.mininet.entity.User;
import com.mininet.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserManager {

    @Autowired
    private UserRepository userRepository;

    // Port: receive_login
    public Optional<UserDTO> receiveLogin(LoginRequest loginRequest) {
        return send_queryLogin(loginRequest.getEmail(), loginRequest.getPassword());
    }

    // Port: receive_register
    public UserDTO receiveRegister(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }
        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setUsername(registerRequest.getUsername());
        user.setPassword(registerRequest.getPassword());
        User savedUser = userRepository.save(user);
        return convertToDTO(savedUser);
    }
    
    // Port : send_queryLogin
    private Optional<UserDTO> send_queryLogin(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return Optional.of(convertToDTO(user.get()));
        }
        return Optional.empty();
    }

    // Port: send_queryFindUser
    public Optional<UserDTO> send_queryFindUserById(Long userId) {
        return userRepository.findById(userId).map(this::convertToDTO);
    }

    // Port: send_searchUsers
    public List<UserDTO> send_searchUsers(String term) {
        return userRepository.findByUsernameContainingIgnoreCase(term)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    private UserDTO convertToDTO(User user) {
        return new UserDTO(user.getId(), user.getEmail(), user.getUsername(),
                user.getBio(), user.getCreatedAt());
    }

}
