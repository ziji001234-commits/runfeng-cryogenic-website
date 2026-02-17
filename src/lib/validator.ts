export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: string[];
}

export function validateRequired<T>(value: T, fieldName: string): ValidationResult<T> {
  if (value === null || value === undefined || value === '') {
    return {
      success: false,
      errors: [`${fieldName} is required`]
    };
  }
  return { success: true, data: value };
}

export function validateString(value: unknown, fieldName: string): ValidationResult<string> {
  if (typeof value !== 'string') {
    return {
      success: false,
      errors: [`${fieldName} must be a string`]
    };
  }
  return { success: true, data: value };
}

export function validateNumber(value: unknown, fieldName: string): ValidationResult<number> {
  if (typeof value !== 'number' || isNaN(value)) {
    return {
      success: false,
      errors: [`${fieldName} must be a number`]
    };
  }
  return { success: true, data: value };
}

export function validateArray<T>(value: unknown, fieldName: string): ValidationResult<T[]> {
  if (!Array.isArray(value)) {
    return {
      success: false,
      errors: [`${fieldName} must be an array`]
    };
  }
  return { success: true, data: value };
}

export function validateObject(value: unknown, fieldName: string): ValidationResult<Record<string, unknown>> {
  if (typeof value !== 'object' || value === null) {
    return {
      success: false,
      errors: [`${fieldName} must be an object`]
    };
  }
  return { success: true, data: value as Record<string, unknown> };
}

export function validateWordPressProduct(data: unknown): ValidationResult<any> {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return {
      success: false,
      errors: ['Product data must be an object']
    };
  }

  const product = data as Record<string, unknown>;

  if (!product.id || typeof product.id !== 'number') {
    errors.push('Product must have a valid id');
  }

  if (!product.title || typeof product.title !== 'object') {
    errors.push('Product must have a title object');
  } else {
    const title = product.title as Record<string, unknown>;
    if (!title.rendered || typeof title.rendered !== 'string') {
      errors.push('Product title must have a rendered string');
    }
  }

  if (!product.slug || typeof product.slug !== 'string') {
    errors.push('Product must have a valid slug');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: product };
}

export function validateWordPressPost(data: unknown): ValidationResult<any> {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return {
      success: false,
      errors: ['Post data must be an object']
    };
  }

  const post = data as Record<string, unknown>;

  if (!post.id || typeof post.id !== 'number') {
    errors.push('Post must have a valid id');
  }

  if (!post.title || typeof post.title !== 'object') {
    errors.push('Post must have a title object');
  } else {
    const title = post.title as Record<string, unknown>;
    if (!title.rendered || typeof title.rendered !== 'string') {
      errors.push('Post title must have a rendered string');
    }
  }

  if (!post.slug || typeof post.slug !== 'string') {
    errors.push('Post must have a valid slug');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: post };
}

export function validateWordPressProject(data: unknown): ValidationResult<any> {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return {
      success: false,
      errors: ['Project data must be an object']
    };
  }

  const project = data as Record<string, unknown>;

  if (!project.id || typeof project.id !== 'number') {
    errors.push('Project must have a valid id');
  }

  if (!project.title || typeof project.title !== 'object') {
    errors.push('Project must have a title object');
  } else {
    const title = project.title as Record<string, unknown>;
    if (!title.rendered || typeof title.rendered !== 'string') {
      errors.push('Project title must have a rendered string');
    }
  }

  if (!project.slug || typeof project.slug !== 'string') {
    errors.push('Project must have a valid slug');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: project };
}

export function validateWordPressPartner(data: unknown): ValidationResult<any> {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return {
      success: false,
      errors: ['Partner data must be an object']
    };
  }

  const partner = data as Record<string, unknown>;

  if (!partner.id || typeof partner.id !== 'number') {
    errors.push('Partner must have a valid id');
  }

  if (!partner.title || typeof partner.title !== 'object') {
    errors.push('Partner must have a title object');
  } else {
    const title = partner.title as Record<string, unknown>;
    if (!title.rendered || typeof title.rendered !== 'string') {
      errors.push('Partner title must have a rendered string');
    }
  }

  if (!partner.slug || typeof partner.slug !== 'string') {
    errors.push('Partner must have a valid slug');
  }

  if (errors.length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: partner };
}
