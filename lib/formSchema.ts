import {z} from 'zod'

export const formSchema = z.object({
    firstname:z.string().min(1,'First name is required'),
    lastname:z.string().min(1,'Last name is required.'),
    companyName:z.string().optional(),
    country: z.enum(["IN", "US", "CA", "UK", "AU"], {
        errorMap: () => ({ message: "Please select a valid country" }),
    }),
    streetAddress:z.string().min(1,"Street Address is required."),
    postcode:z.string().min(1,'Postcode is required.'),
    town:z.string().min(1,'Town is required.'),
    phone:z.string().min(10,'Phone number must be at least 10 digits.'),
    email:z.string().email('Invalid email'),
    orderNotes:z.string().optional()
})

export type FormData = z.infer<typeof formSchema>