package controler;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import entity.Chat;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.HibernateUtil;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "DeleteChat", urlPatterns = {"/DeleteChat"})
public class DeleteChat extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();

        JsonObject responsJson = new JsonObject();
        responsJson.addProperty("success", false);
        responsJson.addProperty("message", "unable to process Your Request");
        try {

            String chatIdStr = request.getParameter("id");
            Integer chatId = Integer.parseInt(chatIdStr);

            // Open a Hibernate session
            Session session = HibernateUtil.getSessionFactory().openSession();

            // Begin a transaction
            Transaction transaction = session.beginTransaction();

            // Create criteria to fetch the Chat object
            Criteria criteria = session.createCriteria(Chat.class);
            criteria.add(Restrictions.eq("id", chatId));

            // Fetch the Chat object
            Chat chat = (Chat) criteria.uniqueResult();

            // Check if the object exists
            // Delete the object
            session.delete(chat);

            //send users
            responsJson.addProperty("success", true);
            responsJson.addProperty("message", "success");
//       

            transaction.commit();

            // Close the session
            session.close();

        } catch (Exception e) {

            e.printStackTrace();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responsJson));
    }

}
