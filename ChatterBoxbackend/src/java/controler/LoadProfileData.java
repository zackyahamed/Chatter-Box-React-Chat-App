package controler;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import entity.User;
import entity.User_Status;
import java.io.File;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.HibernateUtil;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadProfileData", urlPatterns = {"/LoadProfileData"})
public class LoadProfileData extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();

        JsonObject responsJson = new JsonObject();
        responsJson.addProperty("success", false);
        responsJson.addProperty("message", "unable to process Your Request");

        try {
            JsonArray jsonUserArray = new JsonArray();
            Session session = HibernateUtil.getSessionFactory().openSession();

            String userId = request.getParameter("id");

            User user = (User) session.get(User.class, Integer.parseInt(userId));

            //get other user
            Criteria criteria1 = session.createCriteria(User.class);
            criteria1.add(Restrictions.eq("id", user.getId()));
            User userDetails = (User) criteria1.uniqueResult();

            

            JsonObject userObject = new JsonObject();
            userObject.addProperty("mobile", userDetails.getMobile());
            userObject.addProperty("first_name", userDetails.getFirst_name());
            userObject.addProperty("last_name", userDetails.getLast_name());
            userObject.addProperty("password", userDetails.getPassword());

            //check avatar image
            String serverPath = request.getServletContext().getRealPath("");
            String otherUserAvatarImagePathe = serverPath + File.separator + "avatarImage" + File.separator + userDetails.getMobile() + ".png";
            File otherUserAvatarImageFile = new File(otherUserAvatarImagePathe);

            if (otherUserAvatarImageFile.exists()) {
                //avatar image found
                userObject.addProperty("avatar_image_found", true);

            } else {
                //avatar image not found
                userObject.addProperty("avatar_image_found", false);
                userObject.addProperty("other_user_avatar_letters", userDetails.getFirst_name().charAt(0) + "" + userDetails.getLast_name().charAt(0));
            }

            jsonUserArray.add(userObject);
            System.out.println(jsonUserArray);
            responsJson.addProperty("success", true);
            responsJson.addProperty("message", "success");

            responsJson.add("jsonUserArray", gson.toJsonTree(jsonUserArray));

            session.beginTransaction().commit();
            session.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
        
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responsJson));
    }

}
