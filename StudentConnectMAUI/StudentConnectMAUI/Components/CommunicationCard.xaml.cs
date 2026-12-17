namespace StudentConnectMAUI.Components;

public partial class CommunicationCard : ContentView
{
    public event EventHandler<string>? MessageSent;

    public CommunicationCard()
    {
        InitializeComponent();
    }

    private void OnSendMessageClicked(
        object sender,
        EventArgs e)
    {
        string message =
            "Hello Parent! Message received from Child Component.";

        MessageSent?.Invoke(this, message);
    }
}