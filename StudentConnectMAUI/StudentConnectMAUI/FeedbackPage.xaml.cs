namespace StudentConnectMAUI;

public partial class FeedbackPage : ContentPage
{
    public FeedbackPage()
    {
        InitializeComponent();
    }

    protected override void OnAppearing()
    {
        base.OnAppearing();

        // Subscribe to confirmation event.

        FeedbackSummaryPage.ConfirmationSent -= OnConfirmationReceived;
        FeedbackSummaryPage.ConfirmationSent += OnConfirmationReceived;
    }

    protected override void OnDisappearing()
    {
        // Unsubscribe to prevent duplicate event handling.

        FeedbackSummaryPage.ConfirmationSent -= OnConfirmationReceived;

        base.OnDisappearing();
    }

    private async void OnSubmitFeedbackClicked(
        object sender,
        EventArgs e)
    {
        string name = FeedbackNameEntry.Text?.Trim() ?? "";
        string feedback = FeedbackEditor.Text?.Trim() ?? "";

        if (string.IsNullOrWhiteSpace(name) ||
            string.IsNullOrWhiteSpace(feedback))
        {
            await DisplayAlert(
                "Required Fields",
                "Please enter your name and feedback.",
                "OK");

            return;
        }

        var parameters = new Dictionary<string, object>
        {
            { "StudentName", name },
            { "Feedback", feedback }
        };

        await Shell.Current.GoToAsync("summary", parameters);
    }

    private void OnConfirmationReceived(
        object? sender,
        string message)
    {
        MainThread.BeginInvokeOnMainThread(() =>
        {
            ConfirmationLabel.Text = "✓ " + message;
            ConfirmationContainer.IsVisible = true;
        });
    }
}