
namespace CarPoolXMAUI.Pages;

public class SplashPage : ContentPage
{
    public SplashPage()
    {
        BackgroundColor = Colors.White;

        Content = new Grid
        {
            Children =
            {
                new VerticalStackLayout
                {
                    Spacing = 18,
                    HorizontalOptions = LayoutOptions.Center,
                    VerticalOptions = LayoutOptions.Center,

                    Children =
                    {
                        LogoView.Create(130),

                        new Label
                        {
                            Text = "Your Route. Your People.",
                            FontSize = 17,
                            FontAttributes = FontAttributes.Bold,
                            TextColor = Color.FromArgb("#333333"),
                            HorizontalTextAlignment = TextAlignment.Center
                        },

                        new Label
                        {
                            Text = "Your Ride.",
                            FontSize = 17,
                            FontAttributes = FontAttributes.Bold,
                            TextColor = Color.FromArgb("#333333"),
                            HorizontalTextAlignment = TextAlignment.Center
                        },

                        new Button
                        {
                            Text = "Continue",
                            WidthRequest = 200,
                            Margin = new Thickness(0, 20, 0, 0),

                            Command = new Command(async () =>
                            {
                                await Navigation.PushAsync(
                                    new WelcomePage());
                            })
                        }
                    }
                }
            }
        };
    }
}
