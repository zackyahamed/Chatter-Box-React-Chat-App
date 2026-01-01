package controler;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import entity.User;
import entity.User_Status;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.text.Format;
import java.text.SimpleDateFormat;
import java.util.Date;

import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import model.HibernateUtil;
import model.Validation;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

/**
 *
 * @author Zacky Ahamed
 */
@WebServlet(name = "SignIn", urlPatterns = {"/SignIn"})
public class SignIn extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
    
        Gson gson = new Gson();
        JsonObject responseJson = new JsonObject();
        responseJson.addProperty("success", false);

        JsonObject requestJsonObject = gson.fromJson(request.getReader(), JsonObject.class);
        String mobile = requestJsonObject.get("mobile").getAsString();
        String password = requestJsonObject.get("password").getAsString();
//        System.out.println(mobile);
        if (mobile.isEmpty()) {
            //mobile is blank
            responseJson.addProperty("message", "Pleas enter Your Mobile Number");
        } else if (password.isEmpty()) {
            //password is blank
            responseJson.addProperty("message", "Pleas enter Your Password");
        } else {

            Session session = HibernateUtil.getSessionFactory().openSession();

            // search mobilenumber and password
            Criteria criteria1 = session.createCriteria(User.class);
            criteria1.add(Restrictions.eq("mobile", mobile));
            criteria1.add(Restrictions.eq("password", password));

            if (!criteria1.list().isEmpty()) {
                //user Found
               User user =(User)  criteria1.uniqueResult();
                
                responseJson.addProperty("success", true);
                 responseJson.addProperty("message", "Sign In Succcess");
                responseJson.add("user", gson.toJsonTree(user));
                
               

            } else {
                //user nOT Found
                responseJson.addProperty("message", "Invalid User Name or Password");
            }

            session.close();

        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseJson));
    }

}
