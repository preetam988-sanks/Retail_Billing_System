package com.myapp.retail.service;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface FileUploadService {
    String uploadFile(MultipartFile file) throws IOException;
    boolean deleteFile(String imgUrl);

}
