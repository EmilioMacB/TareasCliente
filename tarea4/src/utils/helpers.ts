export function createApiResponse<T>(data: T) {
    return {
      success: true,
      data: data,
      timestamp: new Date()
    };
  }

export type ExtraerTipo<T> = T extends Array<infer U> ? U : T;


