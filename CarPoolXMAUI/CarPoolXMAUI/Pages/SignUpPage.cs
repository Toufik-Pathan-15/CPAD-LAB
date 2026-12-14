
namespace CarPoolXMAUI.Pages;

public class SignUpPage : ContentPage
{
    private Entry nameEntry;
    private Entry emailEntry;
    private Entry passwordEntry;
    private Entry confirmPasswordEntry;

    public SignUpPage()
    {
        Title = "Sign-Up";
        BackgroundColor = Colors.White;

        nameEntry = new Entry
        {
            Placeholder = "Full Name"
        };

        emailEntry = new Entry
        {
            Placeholder = "Email or Phone Number",
            Keyboard = Keyboard.Email
        };

        passwordEntry = new Entry
        {
            Placeholder = "Password",
            IsPassword = true
        };

        confirmPasswordEntry = new Entry
        {
            Placeholder = "Confirm Password",
            IsPassword = true
        };

        var signupButton = new Button
        {
            Text = "Sign-Up"
        };

        signupButton.Clicked += SignupButton_Clicked;

        var loginButton = new Button
        {
            Text = "Already have an account? Login",
            BackgroundColor = Colors.Transparent,
            TextColor = Color.FromArgb("#1555ED")
        };

        loginButton.Clicked += async (s, e) =>
        {
            await Navigation.PushAsync(new LoginPage());
        };

        Content = new ScrollView
        {
            Content = new VerticalStackLayout
            {
                Padding = 25,
                Spacing = 16,
                VerticalOptions = LayoutOptions.Center,

                Children =
                {
                    LogoView.Create(110),

                    new Label
                    {
                        Text = "CarPoolX",
                        FontSize = 30,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#123B85"),
                        HorizontalTextAlignment = TextAlignment.Center
                    },

                    new Label
                    {
                        Text = "Create Account",
                        FontSize = 24,
                        FontAttributes = FontAttributes.Bold,
                        TextColor = Color.FromArgb("#17233D")
                    },

                    new Label
                    {
                        Text = "Join our carpooling community",
                        TextColor = Colors.Gray,
                        FontSize = 13
                    },

                    nameEntry,
                    emailEntry,
                    passwordEntry,
                    confirmPasswordEntry,
                    signupButton,
                    loginButton
                }
            }
        };
    }

    private async void SignupButton_Clicked(
        object? sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(nameEntry.Text) ||
            string.IsNullOrWhiteSpace(emailEntry.Text) ||
            string.IsNullOrWhiteSpace(passwordEntry.Text) ||
            string.IsNullOrWhiteSpace(confirmPasswordEntry.Text))
        {
            await DisplayAlert(
                "Validation",
                "Please complete all fields.",
                "OK");

            return;
        }

        if (passwordEntry.Text.Length < 6)
        {
            await DisplayAlert(
                "Invalid Password",
                "Password must contain at least 6 characters.",
                "OK");

            return;
        }

        if (passwordEntry.Text != confirmPasswordEntry.Text)
        {
            await DisplayAlert(
                "Password Mismatch",
                "Passwords do not match.",
                "OK");

            return;
        }

        await DisplayAlert(
            "Success",
            "Account created successfully!",
            "Continue");

        App.OpenMainApp();
    }
}
