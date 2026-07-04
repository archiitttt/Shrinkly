package com.shrinkly.shrinklybackend.Repository;

import com.shrinkly.shrinklybackend.Models.Url;
import com.shrinkly.shrinklybackend.Models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UrlRepo extends JpaRepository<Url, UUID> {
    Optional<List<Url>> findAllByUser(User user);
    Optional<Url> findByShortCode(String shortCode);
    Optional<Url> findByShortCodeAndUserId(String shortCode, UUID userId);
    Optional<Url> findByOriginalUrlAndUserId(String originalUrl, UUID userId);
    boolean existsByShortCode(String shortCode);
}
