def get_response(message):
    message = message.lower()

    if "pm kisan" in message:
        return "PM Kisan Samman Nidhi provides ₹6000 per year to eligible farmers."

    elif "pm awas" in message:
        return "PM Awas Yojana provides affordable housing assistance."

    elif "ayushman" in message:
        return "Ayushman Bharat Scheme provides health insurance up to ₹5 lakh."

    elif "ujjwala" in message:
        return "PM Ujjwala Yojana provides LPG connections to women from poor households."

    else:
        return "Sorry, information related to this scheme is not available."