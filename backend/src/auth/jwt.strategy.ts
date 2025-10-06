import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'your_super_secret_key_that_is_long', // Պետք է լինի նույնը, ինչ auth.module.ts-ում
    });
  }

  // Այս ֆունկցիան ավտոմատ կաշխատի, երբ օգտատերը դիմի պաշտպանված հասցեի
  // payload-ը JWT token-ի վերծանված տարբերակն է
  async validate(payload: any) {
    return { 
      userId: payload.sub, 
      email: payload.email, 
      role: payload.role,
      clinicId: payload.clinicId 
    };
  }
}

