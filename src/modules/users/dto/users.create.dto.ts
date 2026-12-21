import { ApiProperty } from "@nestjs/swagger"

export class CreateUserDto {
    @ApiProperty()
    fullname! : string

    @ApiProperty()
    age! : number

    @ApiProperty()
    password! : string
}