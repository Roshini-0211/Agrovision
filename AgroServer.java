import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.sql.*;
import java.util.*;
import java.util.concurrent.Executors;
import java.util.regex.*;

/** Minimal JDBC API for the AgroVision browser client. Configure only through environment variables. */
public final class AgroServer {
  private static final String DB_URL = env("AGRO_DB_URL", "jdbc:mysql://localhost:3306/agro_ai?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC");
  private static final String DB_USER = env("AGRO_DB_USER", "agrovision");
  private static final String DB_PASSWORD = env("AGRO_DB_PASSWORD", "");
  public static void main(String[] args) throws Exception {
    if (DB_PASSWORD.isBlank()) throw new IllegalStateException("Set AGRO_DB_PASSWORD before starting AgroServer");
    Class.forName("com.mysql.cj.jdbc.Driver");
    HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
    server.setExecutor(Executors.newVirtualThreadPerTaskExecutor());
    server.createContext("/api/auth/register", AgroServer::register);
    server.createContext("/api/auth/login", AgroServer::login);
    server.createContext("/api/crops", AgroServer::crops);
    server.createContext("/api/users", AgroServer::users);
    server.createContext("/api/scans", AgroServer::scans);
    server.start();
    System.out.println("AgroVision Java API: http://localhost:8080/api");
  }
  private static Connection db() throws SQLException { return DriverManager.getConnection(DB_URL, DB_USER, DB_PASSWORD); }
  private static void register(HttpExchange x) throws IOException {
    if (preflight(x) || !method(x,"POST")) return;
    String b=body(x), id=str(b,"identifier"), pass=str(b,"password");
    if(id.isBlank()||pass.isBlank()){json(x,400,"{\"message\":\"Mobile/Email and password are required\"}");return;}
    String sql="INSERT INTO users(full_name,identifier,state,district,land_area,soil_type,preferred_language,password_hash) VALUES(?,?,?,?,?,?,?,?)";
    try(Connection c=db();PreparedStatement p=c.prepareStatement(sql,Statement.RETURN_GENERATED_KEYS)){
      p.setString(1, def(str(b,"fullName"),"Kisan User"));p.setString(2,id);p.setString(3,def(str(b,"state"),"Maharashtra"));p.setString(4,def(str(b,"district"),"Pune"));p.setDouble(5,num(b,"landArea",2));p.setString(6,def(str(b,"soilType"),"Black Cotton"));p.setString(7,def(str(b,"preferredLanguage"),"en"));p.setString(8,sha(pass));p.executeUpdate();
      try(ResultSet k=p.getGeneratedKeys()){k.next();json(x,201,user(k.getLong(1),str(b,"fullName"),id,str(b,"state"),str(b,"district"),num(b,"landArea",2),str(b,"soilType"),str(b,"preferredLanguage")));}
    }catch(SQLIntegrityConstraintViolationException e){json(x,409,"{\"message\":\"Mobile/Email already registered. Please login.\"}");}catch(SQLException e){json(x,500,"{\"message\":\"Database error during registration\"}");}
  }
  private static void login(HttpExchange x) throws IOException {
    if(preflight(x)||!method(x,"POST"))return; String b=body(x),id=str(b,"identifier"),pass=str(b,"password");
    try(Connection c=db();PreparedStatement p=c.prepareStatement("SELECT * FROM users WHERE identifier=?")){p.setString(1,id);try(ResultSet r=p.executeQuery()){if(r.next()&&r.getString("password_hash").equals(sha(pass))){json(x,200,user(r.getLong("id"),r.getString("full_name"),r.getString("identifier"),r.getString("state"),r.getString("district"),r.getDouble("land_area"),r.getString("soil_type"),r.getString("preferred_language")));}else json(x,401,"{\"message\":\"Invalid mobile/email or password\"}");}}catch(SQLException e){json(x,500,"{\"message\":\"Database error during login\"}");}
  }
  private static void crops(HttpExchange x) throws IOException {
    if(preflight(x))return; if("GET".equals(x.getRequestMethod())){StringBuilder out=new StringBuilder("[");try(Connection c=db();Statement s=c.createStatement();ResultSet r=s.executeQuery("SELECT id,crop_name,category,mandi_name,current_price,msp_price,trend FROM crop_prices ORDER BY id")){boolean first=true;while(r.next()){if(!first)out.append(',');first=false;out.append(String.format(Locale.ROOT,"{\"id\":%d,\"cropName\":\"%s\",\"category\":\"%s\",\"mandiName\":\"%s\",\"currentPrice\":%.2f,\"mspPrice\":%.2f,\"trend\":%d}",r.getLong(1),esc(r.getString(2)),esc(r.getString(3)),esc(r.getString(4)),r.getDouble(5),r.getDouble(6),r.getInt(7)));}json(x,200,out.append(']').toString());}catch(SQLException e){json(x,500,"{\"message\":\"Database error querying crops\"}");}}else json(x,405,"{\"message\":\"Method not allowed\"}");
  }
  private static void users(HttpExchange x) throws IOException { if(preflight(x)||!method(x,"PUT"))return; Matcher m=Pattern.compile("^/api/users/(\\d+)/?").matcher(x.getRequestURI().getPath());if(!m.matches()){json(x,404,"{\"message\":\"Unknown users endpoint\"}");return;}String b=body(x);try(Connection c=db();PreparedStatement p=c.prepareStatement("UPDATE users SET full_name=?,district=?,land_area=?,soil_type=?,preferred_language=COALESCE(NULLIF(?,''),preferred_language) WHERE id=?")){p.setString(1,str(b,"fullName"));p.setString(2,str(b,"district"));p.setDouble(3,num(b,"landArea",0));p.setString(4,str(b,"soilType"));p.setString(5,str(b,"preferredLanguage"));p.setLong(6,Long.parseLong(m.group(1)));json(x,p.executeUpdate()==0?404:200,"{\"status\":\"updated\"}");}catch(SQLException e){json(x,500,"{\"message\":\"Database error updating profile\"}");} }
  private static void scans(HttpExchange x) throws IOException { if(preflight(x))return; if(!"POST".equals(x.getRequestMethod())){json(x,405,"{\"message\":\"Method not allowed\"}");return;}String b=body(x);try(Connection c=db();PreparedStatement p=c.prepareStatement("INSERT INTO disease_scans(user_id,crop_name,disease_name,confidence_percent,severity_percent,district,capture_source) VALUES(?,?,?,?,?,?,?)")){p.setObject(1,num(b,"userId",0)>0?(long)num(b,"userId",0):null);p.setString(2,def(str(b,"cropName"),"Tomato"));p.setString(3,def(str(b,"diseaseName"),"Unknown Leaf Condition"));p.setDouble(4,num(b,"confidence",90));p.setDouble(5,num(b,"severity",25));p.setString(6,def(str(b,"district"),"Pune"));p.setString(7,def(str(b,"captureSource"),"upload"));p.executeUpdate();json(x,201,"{\"status\":\"logged\"}");}catch(SQLException e){json(x,500,"{\"message\":\"Database error saving scan\"}");} }
  private static boolean preflight(HttpExchange x)throws IOException{cors(x);if("OPTIONS".equals(x.getRequestMethod())){x.sendResponseHeaders(204,-1);x.close();return true;}return false;} private static boolean method(HttpExchange x,String wanted)throws IOException{if(wanted.equals(x.getRequestMethod()))return false;json(x,405,"{\"message\":\"Method not allowed\"}");return true;} private static void cors(HttpExchange x){x.getResponseHeaders().set("Access-Control-Allow-Origin","*");x.getResponseHeaders().set("Access-Control-Allow-Methods","GET,POST,PUT,OPTIONS");x.getResponseHeaders().set("Access-Control-Allow-Headers","Content-Type");} private static String body(HttpExchange x)throws IOException{return new String(x.getRequestBody().readAllBytes(),StandardCharsets.UTF_8);} private static void json(HttpExchange x,int code,String s)throws IOException{byte[] b=s.getBytes(StandardCharsets.UTF_8);x.getResponseHeaders().set("Content-Type","application/json; charset=UTF-8");x.sendResponseHeaders(code,b.length);try(OutputStream o=x.getResponseBody()){o.write(b);}} private static String str(String j,String k){Matcher m=Pattern.compile("\\\""+Pattern.quote(k)+"\\\"\\s*:\\s*\\\"([^\\\"]*)\\\"").matcher(j);return m.find()?m.group(1):"";} private static double num(String j,String k,double d){Matcher m=Pattern.compile("\\\""+Pattern.quote(k)+"\\\"\\s*:\\s*(-?[0-9.]+)").matcher(j);try{return m.find()?Double.parseDouble(m.group(1)):d;}catch(NumberFormatException e){return d;}} private static String def(String a,String b){return a==null||a.isBlank()?b:a;} private static String esc(String a){return a==null?"":a.replace("\\\\","\\\\\\\\").replace("\"","\\\\\"");} private static String env(String n,String d){String v=System.getenv(n);return v==null||v.isBlank()?d:v;} private static String sha(String v){try{return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(v.getBytes(StandardCharsets.UTF_8)));}catch(Exception e){throw new IllegalStateException(e);}} private static String user(long id,String name,String identifier,String state,String district,double land,String soil,String lang){return String.format(Locale.ROOT,"{\"id\":%d,\"token\":\"agro-%s\",\"fullName\":\"%s\",\"identifier\":\"%s\",\"state\":\"%s\",\"district\":\"%s\",\"landArea\":%.2f,\"soilType\":\"%s\",\"preferredLanguage\":\"%s\"}",id,UUID.randomUUID(),esc(name),esc(identifier),esc(state),esc(district),land,esc(soil),esc(lang));}
}
