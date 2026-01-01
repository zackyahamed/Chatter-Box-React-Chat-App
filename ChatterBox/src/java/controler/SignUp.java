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
@MultipartConfig
@WebServlet(name = "SignUp", urlPatterns = {"/SignUp"})
public class SignUp extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();
        JsonObject responseJson = new JsonObject();
        responseJson.addProperty("success", false);

//        JsonObject requestJsonObject = gson.fromJson(request.getReader(), JsonObject.class);
        String mobile = request.getParameter("mobile");
        String firstName = request.getParameter("firstName");
        String lastName = request.getParameter("lastName");
        String password = request.getParameter("password");
        Part avatarImage = request.getPart("avatarImage");
        
        

        if (mobile.isEmpty()) {
            //mobile is blank
            responseJson.addProperty("message", "Pleas enter Your Mobile Number");
        } else if (!Validation.isMobileNumberValid(mobile)) {
            // invalid mobile number
            responseJson.addProperty("message", "Pleas Add a valid Mobile Number");
        } else if (firstName.isEmpty()) {
            //first name is blank
            responseJson.addProperty("message", "Pleas enter Your First Name");
        } else if (lastName.isEmpty()) {
            //last name is blank
            responseJson.addProperty("message", "Pleas enter Your Last Name");
        } else if (password.isEmpty()) {
            //password is blank
            responseJson.addProperty("message", "Pleas enter Your Password");
        } else if (!Validation.isPassworValid(password)) {
            //password is invalid
            responseJson.addProperty("message", "Password mus include at least one uppercaseletter,"
                    + " number, special character and be at least 8 charecter");
        } else {

            Session session = HibernateUtil.getSessionFactory().openSession();

            // search mobilenumber
            Criteria criteria1 = session.createCriteria(User.class);
            criteria1.add(Restrictions.eq("mobile", mobile));

            if (!criteria1.list().isEmpty()) {
                //mobile Number Already used

                responseJson.addProperty("message", "Mobile Number Already Used");
            } else {

                User user = new User();
                user.setFirst_name(firstName);
                user.setLast_name(lastName);
                user.setPassword(password);
                user.setMobile(mobile);

                Date currentDate = new Date();
                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
                String formattedDate = dateFormat.format(currentDate);
                user.setRegistered_date_time(formattedDate);

                //get user status 2 = offline
                User_Status user_Status = (User_Status) session.get(User_Status.class, 2);
                System.out.println("userss" + user_Status);
                user.setUser_Status(user_Status);

                session.save(user);
                session.beginTransaction().commit();

                //check uploaded image
                if (avatarImage != null) {
                    // image selected
                    String serverPath = request.getServletContext().getRealPath("");
                    String avatarImagePath = serverPath + File.separator + "avatarImage" + File.separator + mobile + ".png";
                    File file = new File(avatarImagePath);
                    Files.copy(avatarImage.getInputStream(), file.toPath(), StandardCopyOption.REPLACE_EXISTING);
                }

                responseJson.addProperty("success", true);
                responseJson.addProperty("message", "Registeration Complete");

            }

            session.close();

        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseJson));
    }

}
