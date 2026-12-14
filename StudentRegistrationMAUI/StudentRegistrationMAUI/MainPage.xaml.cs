
using System.Text.RegularExpressions;
using CommunityToolkit.Maui.Alerts;
using CommunityToolkit.Maui.Core;

namespace StudentRegistrationMAUI;

public partial class MainPage : ContentPage
{
    private string registeredName = "";
    private string registeredEmail = "";
    private string registeredPhone = "";
    private string registeredGender = "";
    private string registeredCourse = "";

    public MainPage()
    {
        InitializeComponent();
    }

    private async void OnRegisterClicked(
        object sender, EventArgs e)
    {
        string name = NameEntry.Text?.Trim() ?? "";
        string email = EmailEntry.Text?.Trim() ?? "";
        string phone = PhoneEntry.Text?.Trim() ?? "";

        string gender = "";

        if (MaleRadio.IsChecked)
            gender = "Male";
        else if (FemaleRadio.IsChecked)
            gender = "Female";
        else if (OtherRadio.IsChecked)
            gender = "Other";

        string course = CoursePicker.SelectedItem?.ToString() ?? "";

        // Name validation
        if (string.IsNullOrWhiteSpace(name))
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please enter your full name.",
                "OK");
            return;
        }

        // Email validation
        if (!Regex.IsMatch(
            email,
            @"^[^@\s]+@[^@\s]+\.[^@\s]+$"))
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please enter a valid email address.",
                "OK");
            return;
        }

        // Phone validation
        if (!Regex.IsMatch(phone, @"^[0-9]{10}$"))
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please enter a valid 10-digit phone number.",
                "OK");
            return;
        }

        // Gender validation
        if (string.IsNullOrEmpty(gender))
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please select your gender.",
                "OK");
            return;
        }

        // Course validation
        if (string.IsNullOrEmpty(course))
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please select a course.",
                "OK");
            return;
        }

        // Terms validation
        if (!TermsCheckbox.IsChecked)
        {
            await DisplayAlertAsync(
                "Validation Error",
                "Please accept the terms and conditions.",
                "OK");
            return;
        }

        // Display loading indicator
        RegisterButton.IsEnabled = false;
        LoadingIndicator.IsVisible = true;
        LoadingIndicator.IsRunning = true;

        await Task.Delay(700);

        // Store registered details in memory
        registeredName = name;
        registeredEmail = email;
        registeredPhone = phone;
        registeredGender = gender;
        registeredCourse = course;

        ResultLabel.Text =
            $"Name: {registeredName}\n" +
            $"Email: {registeredEmail}\n" +
            $"Phone: {registeredPhone}\n" +
            $"Gender: {registeredGender}\n" +
            $"Course: {registeredCourse}";

        LoadingIndicator.IsRunning = false;
        LoadingIndicator.IsVisible = false;
        RegisterButton.IsEnabled = true;

        // CommunityToolkit Snackbar
        var snackbar = Snackbar.Make(
            "Student registered successfully!",
            duration: TimeSpan.FromSeconds(3));

        await snackbar.Show();

        // CommunityToolkit Toast
        var toast = Toast.Make(
            "Registration completed",
            ToastDuration.Short);

        await toast.Show();
    }

    private void OnResetClicked(
        object sender, EventArgs e)
    {
        NameEntry.Text = "";
        EmailEntry.Text = "";
        PhoneEntry.Text = "";

        MaleRadio.IsChecked = false;
        FemaleRadio.IsChecked = false;
        OtherRadio.IsChecked = false;

        CoursePicker.SelectedIndex = -1;
        TermsCheckbox.IsChecked = false;

        ResultLabel.Text = "No student registered yet.";

        registeredName = "";
        registeredEmail = "";
        registeredPhone = "";
        registeredGender = "";
        registeredCourse = "";
    }

    private async void OnProfileClicked(
        object sender, EventArgs e)
    {
        if (string.IsNullOrWhiteSpace(registeredName))
        {
            await DisplayAlertAsync(
                "Information",
                "Please register a student first.",
                "OK");
            return;
        }

        await Navigation.PushAsync(
            new ProfilePage(
                registeredName,
                registeredEmail,
                registeredPhone,
                registeredGender,
                registeredCourse));
    }
}
