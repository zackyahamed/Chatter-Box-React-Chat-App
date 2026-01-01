
package controler;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import entity.Chat_Status;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.HibernateUtil;
import org.hibernate.Session;


@WebServlet(name = "Test", urlPatterns = {"/Test"})
public class Test extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
       
        System.out.println("Sending response: " + gson.toJson(responseJson));


        Gson gson = new Gson();
        JsonObject responseJson = new JsonObject();
        responseJson.addProperty("letters", "123");
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseJson));
    }
    

    
  
}
