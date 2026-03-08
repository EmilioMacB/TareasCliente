import { User, UserRole, PublicUser, UserUpdate } from './models/User';
import { Product, ProductReview } from './models/Product';
import { createApiResponse, ExtraerTipo } from './utils/helpers';


const currentUser: User = {
    id: 1,
    name: "Usuario de Prueba",
    email: "usuario@plataforma.com",
    role: UserRole.Admin,
    isActive: true
  };
  
  const newProduct: Product = {
    id: 101,
    name: "Suscripción Premium",
    price: "99.99",
    stock: 1000,
    createdAt: new Date()
  };


  const publicProfile: PublicUser = {
    id: 1,
    name: "Usuario de Prueba",
    role: UserRole.Admin,
    isActive: true
  };


  const updateRequest: UserUpdate = {
    isActive: false 
  };


  const reviewContext: ProductReview = {
    id: 101,
    name: "Suscripción Premium"
  };


  const userResponse = createApiResponse<User>(currentUser);
console.log("Respuesta de Usuario:", userResponse);

// se simula una respuesta que devuelve un arreglo de productos.
const productListResponse = createApiResponse<Product[]>([newProduct]);
console.log("Respuesta de Arreglo de Productos:", productListResponse);


type TipoArreglo = string[];
// TypeScript infiere que "ExtraidoDeArreglo" es de tipo "string"
type ExtraidoDeArreglo = ExtraerTipo<TipoArreglo>; 

type TipoSimple = number;
// TypeScript deduce que "ExtraidoDeSimple" se queda como "number"
type ExtraidoDeSimple = ExtraerTipo<TipoSimple>; 

const mensaje: ExtraidoDeArreglo = "El tipo inferido fue string";
const cantidad: ExtraidoDeSimple = 42;