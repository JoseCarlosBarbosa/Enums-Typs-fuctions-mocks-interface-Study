"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cargo = exports.OrderStatus = void 0;
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["PENDING"] = "PENDENTE";
    OrderStatus["PAID"] = "PAGO";
    OrderStatus["CANCELLED"] = "CANCELADO";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
var Cargo;
(function (Cargo) {
    Cargo["DEV"] = "DEV";
    Cargo["DESIGNER"] = "DESIGNER";
    Cargo["GARENTE"] = "GERENTE";
})(Cargo || (exports.Cargo = Cargo = {}));
