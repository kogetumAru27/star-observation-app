import { z }  from "zod";
export const loginSchema = z.object({
    email:z.email("正しいメールアドレスを入力してください"),
    password:z.string().min(1,"パスワードを入力してください")
});

export const signupSchema = z.object({
    name:z.string().min(1,"ユーザー名を入力してください"),
    email:z.email("正しいメールアドレスを入力してください"),
    password:z.string()
    .max(16,"パスワードは16文字以内にしてください")
    .min(8,"パスワードは8文字以上にしてください") ,
    confirmpassword:z.string()
}).superRefine((data,ctx) => {
    if(data.password !== data.confirmpassword){
        ctx.addIssue({
            path:["confirmpassword"],
            message:"パスワードが一致しません",
            code:"custom"
        })
    }
})

export const locationSchema = z.object({
    name: z.string().trim().min(1, "観測地の名前を入力してください").max(50, "50文字以内で入力してください"),
    lat: z.string().trim().min(1,"緯度を入力してください").transform(Number).pipe(z.number("緯度は数値で入力してください").min(-90,"緯度は-90〜90で入力してください").max(90,"緯度は-90〜90で入力してください")),
    lng: z.string().trim().min(1,"経度を入力してください").transform(Number).pipe(z.number("経度は数値で入力してください").min(-180,"経度は-180〜180で入力してください").max(180,"経度は-180〜180で入力してください")),
  });

export const observationSchema = z.object({
    locationId:z.string("観測地を選んでください").min(1,"観測地を選んでください"),
    observedAt: z.string().min(1,"日付を選んでください").transform((v) => new Date(v)).pipe(z.date("日付の形式が正しくありません")),
    target:z.string().trim().min(1,"星の名前を入力してください"),
    cloudCover:z.enum(["MANY","LITTLE","NONE"],"雲量を選んでください"),
    temp:z.string().trim()
         .transform((t) => (t === ""?null:Number(t)))
         .pipe(
             z.number("気温は数値で入力してください")
              .int("気温は整数で入力してください")
              .min(-100,"気温は-100〜60で入力してください")
              .max(60,"気温は-100〜60で入力してください")
              .nullable()
         ),
    memo:z.string().trim().transform((m) => (m === "" ? null:m))
})
// optional() は undefined(項目なし)を許すだけ。フォームの空欄 "" はそのまま通る。
// Prisma の ? は DB に null を入れてよいという許可。
// だから空欄 → null は、Zod の transform で変える。
// Zod は検証だけでなく変換もできる(string → Date、string → number など)。
//入力の時に入ってくる文字がinpu lat,lngは文字列で入ってきて数字で出される
//outputは出されるものになっている
export type LocationInput = z.input<typeof locationSchema>;
export type LocationOutput = z.output<typeof locationSchema>;
export type ObservationInput = z.input<typeof observationSchema>
export type ObservationOutput = z.output<typeof observationSchema>