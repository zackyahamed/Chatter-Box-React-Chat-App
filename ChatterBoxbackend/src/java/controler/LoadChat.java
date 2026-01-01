package controler;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import entity.Chat;
import entity.Chat_Status;
import entity.User;
import java.io.IOException;
import java.io.PrintWriter;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import model.HibernateUtil;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadChat", urlPatterns = {"/LoadChat"})
public class LoadChat extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
//http://localhost:8080/ChatterBox/LoadChat?logged_user_id=9&other_user_id=13
        Gson gson = new Gson();

        Session session = HibernateUtil.getSessionFactory().openSession();

        String logged_user_id = request.getParameter("logged_user_id");
        String other_user_id = request.getParameter("other_user_id");

        //get user
        User logged_user = (User) session.get(User.class, Integer.parseInt(logged_user_id));

        //get other user
        User other_user = (User) session.get(User.class, Integer.parseInt(other_user_id));

        Criteria criteria1 = session.createCriteria(Chat.class);
        criteria1.add(
                Restrictions.or(
                        Restrictions.and(Restrictions.eq("from_user_id", logged_user), Restrictions.eq("to_user_id", other_user)),
                        Restrictions.and(Restrictions.eq("from_user_id", other_user), Restrictions.eq("to_user_id", logged_user))
                )
        );

        //sort chats
        criteria1.addOrder(Order.asc("date_time"));

        //get  chat list
        List<Chat> chats_list = criteria1.list();

        //get chat status = 1 (Seen)
        Chat_Status chat_Status = (Chat_Status) session.get(Chat_Status.class, 1);

        //create chat array
        JsonArray chatArray = new JsonArray();

        //create date time format
//          SimpleDateFormat dateFormat = new SimpleDateFormat("MMM dd, hh:mm a")
        SimpleDateFormat timeFormat = new SimpleDateFormat("hh:mm a");
        SimpleDateFormat fullDateFormat = new SimpleDateFormat("yyyy, MMM dd hh:mm a");

        for (Chat chat : chats_list) {

            //create chat object
            JsonObject chatObject = new JsonObject();
            chatObject.addProperty("message", chat.getMessage());
//            chatObject.addProperty("dateTime", dateFormat.format(chat.getDate_time(new Date())));



// Get the date and time of the last message
                    Date messageDate = chat.getDate_time(new Date()); // Assuming this returns java.util.Date

                    // Get current date and time
                    Date currentDate = new Date();

                    // Create Calendar instances for comparison
                    Calendar messageCalendar = Calendar.getInstance();
                    messageCalendar.setTime(messageDate);

                    Calendar currentCalendar = Calendar.getInstance();
                    currentCalendar.setTime(currentDate);

                    String formattedDate;

                    // Check if the message date is today
                    if (messageCalendar.get(Calendar.YEAR) == currentCalendar.get(Calendar.YEAR)
                            && messageCalendar.get(Calendar.DAY_OF_YEAR) == currentCalendar.get(Calendar.DAY_OF_YEAR)) {
                        // If the message date is today
                        formattedDate = timeFormat.format(messageDate);
                    } else if (messageCalendar.get(Calendar.YEAR) == currentCalendar.get(Calendar.YEAR)
                            && messageCalendar.get(Calendar.DAY_OF_YEAR) == currentCalendar.get(Calendar.DAY_OF_YEAR) - 1) {
                        // If the message date is yesterday
                        formattedDate = "Yesterday";
                    } else {
                        // If the message date is before yesterday
                        formattedDate = fullDateFormat.format(messageDate);
                    }
                    chatObject.addProperty("dateTime", formattedDate);


            //get chat only from other user
            if (chat.getFrom_user_id().getId() == other_user.getId()) {

                //add side to chat object
                chatObject.addProperty("side", "left");

                //get onlu unseen chats (chat_status_id = 2)
                if (chat.getChat_Status().getId() == 2) {

                    //update chat status --> seen
                    chat.setChat_Status(chat_Status);
                    session.update(chat);

                }

            } else {
                //get chat from logged user

                //add side to chat object
                chatObject.addProperty("side", "right");
                chatObject.addProperty("chat_id",String.valueOf( chat.getId()));
                chatObject.addProperty("status", chat.getChat_Status().getId());//1 =seen, 2= unseen

            }
            //add chat object into chat array
            chatArray.add(chatObject);

        }

        //update db
        session.beginTransaction().commit();

        //send message
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(chatArray));

    }

}
