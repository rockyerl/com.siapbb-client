import {zodResolver} from "@hookform/resolvers/zod";
import {useEffect} from "react";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {Button} from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {mockDPC} from "@/lib/mock-data/dpc.mock";
import {mockMembers} from "@/lib/mock-data/members.mock";

const createSchema = z.object({
  memberId: z.string().nullable().default(null),
  dpcId:    z.string().nullable().default(null),
  name:     z.string().min(1, "Nama harus diisi").max(255, "Nama terlalu panjang"),
  email:    z.string().email("Format email tidak valid").min(1, "Email harus diisi").max(255, "Email terlalu panjang"),
  username: z.string().min(1, "Username harus diisi").max(255, "Username terlalu panjang"),
  password: z.string().min(1, "Password harus diisi").max(255, "Password terlalu panjang"),
});

const updateSchema = z.object({
  memberId: z.string().nullable().default(null),
  dpcId:    z.string().nullable().default(null),
  name:     z.string().min(1, "Nama harus diisi"),
});

type CreateFormValues = z.infer<typeof createSchema>;
type UpdateFormValues = z.infer<typeof updateSchema>;
type FormValues = CreateFormValues | UpdateFormValues;

interface UserFormDialogProps {
  defaultValues?: Partial<FormValues>;
  onSubmit: (values: FormValues) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerLabel?: string;
}

const NONE_VALUE = "__none__";

export const UserFormDialog = ({
                                 defaultValues,
                                 onSubmit,
                                 open,
                                 setOpen,
                                 triggerLabel,
                               }: UserFormDialogProps) => {
  const isEdit = !!defaultValues;

  const form = useForm<FormValues>({
    resolver: zodResolver(isEdit ? updateSchema : createSchema) as import("react-hook-form").Resolver<FormValues>,
    defaultValues: isEdit ? {
      memberId: defaultValues.memberId ?? null,
      dpcId:    defaultValues.dpcId    ?? null,
      name:     defaultValues.name     ?? "",
    } : {
      memberId: null,
      dpcId:    null,
      name:     "",
      email:    "",
      username: "",
      password: "",
    },
  });

  useEffect(() => {
    if (defaultValues) form.reset({
      memberId: defaultValues.memberId ?? null,
      dpcId:    defaultValues.dpcId    ?? null,
      name:     defaultValues.name     ?? "",
    });
  }, [defaultValues, form]);

  const handleSubmit = (values: FormValues) => {
    onSubmit(values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {triggerLabel && (
        <DialogTrigger asChild>
          <Button variant="default" size="sm">{triggerLabel}</Button>
        </DialogTrigger>
      )}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Sunting Staf" : "Buat Staf"}</DialogTitle>
          <DialogDescription>
            {isEdit ? "Sunting staf yang sudah ada." : "Tambah staf baru ke daftar."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>

            {/* Nama */}
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Nama</FormLabel>
                <FormControl><Input placeholder="Nama lengkap" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* DPC */}
            <FormField control={form.control} name="dpcId" render={({ field }) => (
              <FormItem>
                <FormLabel>DPC yang Dikelola</FormLabel>
                <Select
                  onValueChange={(v) => field.onChange(v === NONE_VALUE ? null : v)}
                  value={field.value ?? NONE_VALUE}
                >
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Pilih DPC (opsional)" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={NONE_VALUE}>— Tidak ada —</SelectItem>
                    {mockDPC.map((dpc) => (
                      <SelectItem key={dpc.id} value={dpc.id}>
                        {dpc.nama}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />

            {/* Member */}
            <FormField control={form.control} name="memberId" render={({ field }) => (
              <FormItem>
                <FormLabel>Akun Anggota</FormLabel>
                <Select
                  onValueChange={(v) => field.onChange(v === NONE_VALUE ? null : v)}
                  value={field.value ?? NONE_VALUE}
                >
                  <FormControl>
                    <SelectTrigger><SelectValue placeholder="Pilih anggota (opsional)" /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={NONE_VALUE}>— Tidak ada —</SelectItem>
                    {mockMembers.map((m) => (
                      <SelectItem key={m.id} value={m.id}>
                        {m.namaLengkap}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />

            {/* Field create-only */}
            {!isEdit && (
              <>
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input type="email" placeholder="Email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="username" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl><Input placeholder="Username" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="password" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl><Input type="password" placeholder="Password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </>
            )}

            <div className="flex justify-end">
              <Button type="submit">{isEdit ? "Update" : "Kirim"}</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};