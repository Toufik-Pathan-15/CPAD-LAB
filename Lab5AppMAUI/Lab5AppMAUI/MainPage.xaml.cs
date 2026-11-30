
using System;
using Microsoft.Maui.Controls;

namespace Lab5AppMAUI
{
    public partial class MainPage : ContentPage
    {
        public MainPage()
        {
            InitializeComponent();
        }

        // Event handler for name input
        private void NameChanged(
            object sender,
            TextChangedEventArgs e)
        {
            NamePreview.Text = "Name: " + e.NewTextValue;
        }

        // Event handler for notification switch
        private void NotificationToggled(
            object sender,
            ToggledEventArgs e)
        {
            NotificationLabel.Text =
                "Notifications: " +
                (e.Value ? "ON" : "OFF");
        }

        // Event handler for volume slider
        private void VolumeChanged(
            object sender,
            ValueChangedEventArgs e)
        {
            VolumeLabel.Text =
                "Volume: " + Math.Round(e.NewValue) + "%";
        }

        // Event handler for Submit button
        private async void SubmitClicked(
            object sender,
            EventArgs e)
        {
            if (string.IsNullOrWhiteSpace(NameEntry.Text))
            {
                await DisplayAlert(
                    "Validation Error",
                    "Please enter your name.",
                    "OK");

                return;
            }

            if (!ConfirmBox.IsChecked)
            {
                await DisplayAlert(
                    "Validation Error",
                    "Please confirm your information.",
                    "OK");

                return;
            }

            string message =
                "Name: " + NameEntry.Text +
                "\nFeedback: " +
                (string.IsNullOrWhiteSpace(FeedbackEditor.Text)
                    ? "Not provided"
                    : FeedbackEditor.Text) +
                "\nNotifications: " +
                (NotificationSwitch.IsToggled
                    ? "Enabled"
                    : "Disabled") +
                "\nVolume: " +
                Math.Round(VolumeSlider.Value) + "%";

            await DisplayAlert(
                "Profile Submitted",
                message,
                "OK");
        }

        // Event handler for Reset button
        private async void ResetClicked(
            object sender,
            EventArgs e)
        {
            NameEntry.Text = "";
            FeedbackEditor.Text = "";
            NotificationSwitch.IsToggled = false;
            VolumeSlider.Value = 50;
            ConfirmBox.IsChecked = false;

            await DisplayAlert(
                "Reset",
                "All fields have been reset.",
                "OK");
        }
    }
}
