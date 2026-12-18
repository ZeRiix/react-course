import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DCommon from "@duplojs/lang/common";
declare const findManyProduct: import("@duplojs/http").Route<{
  readonly method: "POST";
  readonly paths: readonly ["/find-many-product"];
  readonly preflightSteps: readonly [];
  readonly hooks: readonly [];
  readonly metadata: readonly [];
  readonly bodyController: null;
  readonly steps: readonly [import("@duplojs/http").ExtractStep<{
    readonly shape: {
      body: NoInfer<DDataStructure.ObjectStructure<{
        readonly page: number;
      }, readonly []>>;
    };
    readonly otherwise: undefined;
    readonly metadata: readonly [];
  }>, import("@duplojs/http").HandlerStep<{
    theFunction(floor: {
      body: {
        readonly page: number;
      };
    }, params: import("@duplojs/http").HandlerStepFunctionParams): import("@duplojs/lang").MaybePromise<import("@duplojs/http").PredictedResponse<"200", "product.findMany", {
      readonly id: number;
      readonly name: string;
      readonly description: string;
      readonly price: number;
      readonly stock: number;
    }[]> | import("@duplojs/http").PredictedResponse<"400", "product.invalidPage", undefined>>;
    readonly metadata: readonly [];
  }>];
}>;
type findManyProduct = import("@duplojs/http").RouteDeclarationToContract<typeof findManyProduct>;
declare const findProductPageDetails: import("@duplojs/http").Route<{
  readonly method: "POST";
  readonly paths: readonly ["/find-product-page-details"];
  readonly preflightSteps: readonly [];
  readonly hooks: readonly [];
  readonly metadata: readonly [];
  readonly bodyController: null;
  readonly steps: readonly [import("@duplojs/http").HandlerStep<{
    theFunction(floor: {}, params: import("@duplojs/http").HandlerStepFunctionParams): import("@duplojs/lang").MaybePromise<import("@duplojs/http").PredictedResponse<"200", "product.pageDetails", {
      readonly productCount: number;
      readonly pageCount: number;
      readonly productsPerPage: 3;
    }>>;
    readonly metadata: readonly [];
  }>];
}>;
type findProductPageDetails = import("@duplojs/http").RouteDeclarationToContract<typeof findProductPageDetails>;
declare const findProduct: import("@duplojs/http").Route<{
  readonly method: "POST";
  readonly paths: readonly ["/find-product"];
  readonly preflightSteps: readonly [];
  readonly hooks: readonly [];
  readonly metadata: readonly [];
  readonly bodyController: null;
  readonly steps: readonly [import("@duplojs/http").ExtractStep<{
    readonly shape: {
      body: NoInfer<DDataStructure.ObjectStructure<{
        readonly productId: number;
      }, readonly []>>;
    };
    readonly otherwise: undefined;
    readonly metadata: readonly [];
  }>, import("@duplojs/http").HandlerStep<{
    theFunction(floor: {
      body: {
        readonly productId: number;
      };
    }, params: import("@duplojs/http").HandlerStepFunctionParams): DCommon.MaybePromise<import("@duplojs/http").PredictedResponse<"200", "product.found", {
      readonly id: number;
      readonly name: string;
      readonly description: string;
      readonly price: number;
      readonly stock: number;
    }> | import("@duplojs/http").PredictedResponse<"404", "product.notFound", undefined>>;
    readonly metadata: readonly [];
  }>];
}>;
type findProduct = import("@duplojs/http").RouteDeclarationToContract<typeof findProduct>;
declare const reserveProduct: import("@duplojs/http").Route<{
  readonly method: "POST";
  readonly paths: readonly ["/reserve-product"];
  readonly preflightSteps: readonly [];
  readonly hooks: readonly [];
  readonly metadata: readonly [];
  readonly bodyController: null;
  readonly steps: readonly [import("@duplojs/http").ExtractStep<{
    readonly shape: {
      body: NoInfer<DDataStructure.ObjectStructure<{
        readonly productId: number;
      }, readonly []>>;
    };
    readonly otherwise: undefined;
    readonly metadata: readonly [];
  }>, import("@duplojs/http").HandlerStep<{
    theFunction(floor: {
      body: {
        readonly productId: number;
      };
    }, params: import("@duplojs/http").HandlerStepFunctionParams): import("@duplojs/lang").MaybePromise<import("@duplojs/http").PredictedResponse<"204", "product.reserved", undefined> | import("@duplojs/http").PredictedResponse<"404", "product.notFound", undefined> | import("@duplojs/http").PredictedResponse<"409", "product.limitReached", undefined> | import("@duplojs/http").PredictedResponse<"409", "product.outOfStock", undefined>>;
    readonly metadata: readonly [];
  }>];
}>;
type reserveProduct = import("@duplojs/http").RouteDeclarationToContract<typeof reserveProduct>;
declare const findManyReservation: import("@duplojs/http").Route<{
  readonly method: "POST";
  readonly paths: readonly ["/find-many-reservation"];
  readonly preflightSteps: readonly [];
  readonly hooks: readonly [];
  readonly metadata: readonly [];
  readonly bodyController: null;
  readonly steps: readonly [import("@duplojs/http").HandlerStep<{
    theFunction(floor: {}, params: import("@duplojs/http").HandlerStepFunctionParams): import("@duplojs/lang").MaybePromise<import("@duplojs/http").PredictedResponse<"200", "reservation.findMany", {
      readonly product: {
        readonly id: number;
        readonly name: string;
        readonly description: string;
        readonly price: number;
        readonly stock: number;
      };
      readonly quantity: number;
    }[]>>;
    readonly metadata: readonly [];
  }>];
}>;
type findManyReservation = import("@duplojs/http").RouteDeclarationToContract<typeof findManyReservation>;
export type Routes = findManyProduct | findProductPageDetails | findProduct | reserveProduct | findManyReservation;
export {};