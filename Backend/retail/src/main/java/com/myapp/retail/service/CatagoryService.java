package com.myapp.retail.service;

import com.myapp.retail.io.CatagoryRequest;
import com.myapp.retail.io.CatagoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface CatagoryService {
    CatagoryResponse add(CatagoryRequest request, MultipartFile file) throws IOException;
     List<CatagoryResponse> read();
     void delete(String catagoryId);

}
