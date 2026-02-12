package com.myapp.retail.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.myapp.retail.io.CatagoryRequest;
import com.myapp.retail.io.CatagoryResponse;
import com.myapp.retail.service.CatagoryService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;


@RestController
//@RequestMapping("/categories")
//@RequiredArgsConstructor
public class CatagoryController {
//    private final CatagoryService catagoryService;
    private  final CatagoryService catagoryService;
    public CatagoryController(CatagoryService catagoryService) {
        this.catagoryService=catagoryService;
    }
    @PostMapping("/admin/catagories")
    @ResponseStatus(HttpStatus.CREATED)
        public CatagoryResponse addCatagory(@RequestPart("catagory") String catagoryString,
                                            @RequestPart("file") MultipartFile file){
        ObjectMapper mapper=new ObjectMapper();
        CatagoryRequest request=null;
        try{
            request=mapper.readValue(catagoryString,CatagoryRequest.class);
            return catagoryService.add(request,file);
        }
        catch(Exception e){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,e.getMessage());
        }

    }
    @GetMapping("/catagories")
    public List<CatagoryResponse> fetchCatagories(){
        return catagoryService.read();
    }
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @DeleteMapping("/admin/catagories/{catagoryId}")
    public void remove(@PathVariable String catagoryId){
        try{
            catagoryService.delete(catagoryId);
        }
        catch(Exception e){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,e.getMessage());
        }
    }
    @GetMapping("/ip")
    public String getClient(HttpServletRequest request){
        return request.getRemoteAddr();
    }
}
