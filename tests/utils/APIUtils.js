class APIUtils {

    constructor(apiContext, loginPayLoad) {
        this.apiContext = apiContext;
        this.loginPayLoad = loginPayLoad;
    }
    async getToken() {

        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayLoad
            }
        )

        const LoginResponseJson = await loginResponse.json();
        const token = LoginResponseJson.token;
        //console.log(token);
        return token;
    }

    async createOrder(oderPayload) {
        //Create order
        let response = {};
        //console.log("order " + oderPayload.orders[0].productOrderedId);
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: oderPayload,
                headers: {
                    "Authorization": response.token,
                    "Content-Type": "application/json"
                }
            }
        );
        const orderResponseJson = await orderResponse.json();
        const orderId = orderResponseJson.orders[0];
        response.orderId = orderId;
        console.log("########RT " + response.token);
        console.log("########RO " + response.orderId);
        return response;
    }

}
module.exports = { APIUtils };
