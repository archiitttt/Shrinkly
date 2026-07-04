package com.shrinkly.shrinklybackend.Service;

import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.ShortenOriginalUrlRequestDto;
import com.shrinkly.shrinklybackend.DTOs.RequestDTOs.UrlUpdateRequestDto;
import com.shrinkly.shrinklybackend.DTOs.ResponseDTOs.UrlUpdateResponseDto;
import com.shrinkly.shrinklybackend.Exceptions.ShortCodeAlreadyExistsException;
import com.shrinkly.shrinklybackend.Exceptions.ShortCodeNotFoundException;
import com.shrinkly.shrinklybackend.Exceptions.UserDoesNotExistException;
import com.shrinkly.shrinklybackend.Mapper.UrlMapper;
import com.shrinkly.shrinklybackend.Models.Url;
import com.shrinkly.shrinklybackend.Models.User;
import com.shrinkly.shrinklybackend.Repository.UrlRepo;
import com.shrinkly.shrinklybackend.Repository.UserRepo;
import com.shrinkly.shrinklybackend.Util.Base62;
import com.shrinkly.shrinklybackend.Util.SnowflakeGenerator;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UrlService {

    private final SnowflakeGenerator generator;
    private final UrlRepo urlRepo;
    private final UserRepo userRepo;

    @Transactional
    public String shorten(ShortenOriginalUrlRequestDto requestDto, UserDetails userDetails){
        if(userDetails==null){
            throw new UserDoesNotExistException("You need to login or sign in to shorten URLs");
        }
        User user = userRepo.findByUsername(userDetails.getUsername()).orElseThrow(()->new UsernameNotFoundException("Username not found"));

        Optional<Url> existingUrl = urlRepo.findByOriginalUrlAndUserId(requestDto.getOriginalUrl(), user.getId());

        if(existingUrl.isPresent()){
            return existingUrl.get().getShortCode();
        }

        long id = generator.nextId();
        String shortCode = "";
        if(requestDto.getAlias()!=null && !requestDto.getAlias().isBlank()){
            if(urlRepo.existsByShortCode(requestDto.getAlias())){
                throw new ShortCodeAlreadyExistsException("The alias " + requestDto.getAlias() + " is already in use");
            }
            shortCode = requestDto.getAlias();
        }
        else{
            shortCode = Base62.encode(id);
        }

        Url url = UrlMapper.ShortenOriginalUrlDtoToUrlEntity(requestDto, shortCode, user);
        urlRepo.save(url);
        return shortCode;
    }

    public String redirectToOriginalUrl(String shortCode){
        Url url = urlRepo.findByShortCode(shortCode).orElseThrow(()-> new ShortCodeNotFoundException("Invalid short code"));
        return url.getOriginalUrl();
    }

    @Transactional
    public void deleteShortCode(String shortCode, UserDetails userDetails){
        if(userDetails==null){
            throw new UserDoesNotExistException("Login to delete short url");
        }
        User user = userRepo.findByUsername(userDetails.getUsername()).orElseThrow(()->new UsernameNotFoundException("User with this username does not exist"));
        Url url = urlRepo.findByShortCodeAndUserId(shortCode, user.getId()).orElseThrow(()->new ShortCodeNotFoundException("Short code by this user not found"));

        urlRepo.delete(url);
    }

    @Transactional
    public UrlUpdateResponseDto updateUrl(UrlUpdateRequestDto requestDto, UserDetails userDetails){
        if(userDetails==null){
            throw new UserDoesNotExistException("Log in or sign up to update url");
        }
        User user = userRepo.findByUsername(userDetails.getUsername()).orElseThrow(()->new UsernameNotFoundException("User with this username does not exist"));
        Url url = urlRepo.findByShortCodeAndUserId(requestDto.getExistingShortCode(), user.getId()).orElseThrow(()->new ShortCodeNotFoundException("This short code does not exist"));

        if(url.getOriginalUrl().equals(requestDto.getOriginalUrl()) && url.getShortCode().equals(requestDto.getNewAlias())){
            return UrlMapper.UrlToUrlUpdateResponseDto(url);
        }

        if (!url.getShortCode().equals(requestDto.getNewAlias())) {
            if (urlRepo.existsByShortCode(requestDto.getNewAlias())) {
                throw new ShortCodeAlreadyExistsException("The new alias is already in use.");
            }
        }

        UrlMapper.UrlUpdateRequestDtoToUrlEntity(requestDto, url);
        return UrlMapper.UrlToUrlUpdateResponseDto(url);
    }

}
