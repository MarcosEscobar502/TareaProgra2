package com.umg.sistemaGestionU.security;

public class JwtTokenProvider {
    private final String SECRET = "clave_super_segura_123";
    private final long EXPIRATION = 1000*60*60; // 1 hora

    public String generarToken(String correo, String rol){
        return Jwts.builder()
                .setSubject(correo)
                .claim("rol", rol)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis()+EXPIRATION))
                .signWith(SignatureAlgorithm.HS256, SECRET)
                .compact();
    }

    public boolean validarToken(String token){
        try {
            Jwts.parser().setSigningKey(SECRET).parseClaimsJws(token);
            return true;
        }catch(Exception e){
            return false;
        }
    }

    public String obtenerCorreo(String token){
        return Jwts.parser().setSigningKey(SECRET).parseClaimsJws(token).getBody().getSubject();
    }

    public String obtenerRol(String token){
        return Jwts.parser().setSigningKey(SECRET).parseClaimsJws(token).getBody().get("rol", String.class);
    }
}
