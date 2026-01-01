package controler;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import entity.Chat;
import entity.User;
import entity.User_Status;
import java.io.File;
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
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "LoadHomeData2", urlPatterns = {"/LoadHomeData2"})
public class LoadHomeData2 extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        Gson gson = new Gson();

        JsonObject responsJson = new JsonObject();
        responsJson.addProperty("success", false);
        responsJson.addProperty("message", "unable to process Your Request");

        try {

            Session session = HibernateUtil.getSessionFactory().openSession();

            String userId = request.getParameter("id");

            User user = (User) session.get(User.class, Integer.parseInt(userId));
            SimpleDateFormat userDateFormat = new SimpleDateFormat("yyyy, MMM dd hh:mm a");

          
          
            Criteria criteria3 = session.createCriteria(Chat.class, "chat")
                    .createAlias("chat.from_user_id", "user") // Assuming 'fromUser' is the relationship field
                    .add(Restrictions.eq("user.id", user.getId())) // Restriction to match user.id
                    .setProjection(Projections.distinct(Projections.property("to_user_id.id")));  // Select distinct to_user_id
            
           
            List<Long> otherUserid = criteria3.list();
            System.out.println(otherUserid);

            if (!otherUserid.isEmpty()) {
                Criteria criteria1 = session.createCriteria(User.class);
                criteria1.add(Restrictions.in("id", otherUserid));  // Use Restrictions.in() for list

                List<User> otherUserList = criteria1.list();
               

                // Get other users one by one
                JsonArray jsonChatArray = new JsonArray();
                for (User otherUser : otherUserList) {
                    // Get chats
                    Criteria criteria2 = session.createCriteria(Chat.class);
                    criteria2.add(
                            Restrictions.or(
                                    Restrictions.and(
                                            Restrictions.eq("from_user_id", user),
                                            Restrictions.eq("to_user_id", otherUser)
                                    ),
                                    Restrictions.and(
                                            Restrictions.eq("from_user_id", otherUser),
                                            Restrictions.eq("to_user_id", user)
                                    )
                            )
                    );
                    criteria2.addOrder(Order.desc("id"));  // Assuming the field is 'dateTime'
                    criteria2.setMaxResults(1);

                    //create chat item to send front end data
                    JsonObject jsonChatItem = new JsonObject();
                    jsonChatItem.addProperty("other_user_id", otherUser.getId());
                    jsonChatItem.addProperty("other_user_mobile", otherUser.getMobile());
                    jsonChatItem.addProperty("other_user_name", otherUser.getFirst_name() + " " + otherUser.getLast_name());
                    jsonChatItem.addProperty("other_user_status", otherUser.getUser_Status().getId()); //1=online, 2=Offline

                    //check avatar image
                    String serverPath = request.getServletContext().getRealPath("");
                    String otherUserAvatarImagePathe = serverPath + File.separator + "avatarImage" + File.separator + otherUser.getMobile() + ".png";
                    File otherUserAvatarImageFile = new File(otherUserAvatarImagePathe);

                    if (otherUserAvatarImageFile.exists()) {
                        //avatar image found
                        jsonChatItem.addProperty("avatar_image_found", true);

                    } else {
                        //avatar image not found
                        jsonChatItem.addProperty("avatar_image_found", false);
                        jsonChatItem.addProperty("other_user_avatar_letters", otherUser.getFirst_name().charAt(0) + "" + otherUser.getLast_name().charAt(0));
                    }

                    //get chat list
                    List<Chat> dbChatList = criteria2.list();

//                SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy, MMM dd hh:mm a");
                    SimpleDateFormat timeFormat = new SimpleDateFormat("hh:mm a");
                    SimpleDateFormat fullDateFormat = new SimpleDateFormat("yyyy, MMM dd hh:mm a");

                    
                        //found last message
                        jsonChatItem.addProperty("message", dbChatList.get(0).getMessage());
//                    jsonChatItem.addProperty("dateTime", dateFormat.format(dbChatList.get(0).getDate_time(new Date())));

// Get the date and time of the last message
                        Date messageDate = dbChatList.get(0).getDate_time(new Date()); // Assuming this returns java.util.Date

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
                            formattedDate = "Yesterday " + timeFormat.format(messageDate);
                        } else {
                            // If the message date is before yesterday
                            formattedDate = fullDateFormat.format(messageDate);
                        }
                        jsonChatItem.addProperty("chat_status_id", dbChatList.get(0).getChat_Status().getId());
                        jsonChatItem.addProperty("dateTime", formattedDate);
                    
                    //get last chat
                    jsonChatArray.add(jsonChatItem);

                }

                //send users
                responsJson.addProperty("success", true);
                responsJson.addProperty("message", "success");
//            responsJson.add("user", gson.toJsonTree(user));
                responsJson.add("jsonChatArray", gson.toJsonTree(jsonChatArray));

                session.beginTransaction().commit();
                session.close();

            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responsJson));
    }

}
