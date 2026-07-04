package com.shrinkly.shrinklybackend.Repository;

import com.shrinkly.shrinklybackend.Models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepo extends JpaRepository<User, UUID> {
    boolean existsByEmailOrUsername(String email, String username);
    Optional<User> findByUsername(String username);
    void deleteUserByUsername(String username);
}
