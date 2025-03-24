import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
	constructor(private jwtService: JwtService) { }

	async validateUser(email: string, password: string) {
		// Replace with actual user lookup (e.g., database query)
		const user = { id: 1, email: 'test@example.com', password: await bcrypt.hash('password', 10) };

		if (!user || !(await bcrypt.compare(password, user.password))) {
			throw new UnauthorizedException('Invalid credentials');
		}

		return user;
	}

	async login(user: any) {
		const payload = { sub: user.id, email: user.email };
		return {
			access_token: this.jwtService.sign(payload),
		};
	}
}
