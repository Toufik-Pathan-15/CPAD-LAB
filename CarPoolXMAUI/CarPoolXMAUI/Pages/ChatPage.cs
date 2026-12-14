
namespace CarPoolXMAUI.Pages;

public class ChatPage : ContentPage
{
    public ChatPage()
    {
        Title = "Chat";

        var chats = new VerticalStackLayout
        {
            Spacing = 12
        };

        AddChat(chats, "Rahul S.",
            "Hello! Are you joining the trip?", "8:30 AM");

        AddChat(chats, "Neha K.",
            "I will reach the pickup point.", "Yesterday");

        AddChat(chats, "Amit P.",
            "Thank you for sharing the ride.", "Monday");

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 18,
                Spacing = 18,

                Children =
                {
                    new Label
                    {
                        Text = "Messages",
                        FontSize = 24,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    chats
                }
            }
        };
    }

    private void AddChat(
        VerticalStackLayout parent,
        string name,
        string message,
        string time)
    {
        var chatButton = new Button
        {
            Text = $"👤  {name}\n      {message}\n      {time}",
            BackgroundColor = Colors.White,
            TextColor = Color.FromArgb("#26344D"),
            BorderColor = Color.FromArgb("#E0E5ED"),
            BorderWidth = 1,
            CornerRadius = 12,
            HeightRequest = 90,
            HorizontalOptions = LayoutOptions.Fill
        };

        chatButton.Clicked += async (s, e) =>
        {
            await DisplayAlert(
                "Chat",
                $"Messaging with {name} will be implemented later.",
                "OK");
        };

        parent.Children.Add(chatButton);
    }
}
