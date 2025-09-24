import CustomInput from "./CustomInput";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import CustomButton from "./CustomButton";
import { useEffect, useState } from "react";

const schema = z
  .object({
    userName: z.coerce
      .string()
      .regex(/.$/, "Imię jest wymagane!")
      .regex(/[a-zA-Z]$/, "Imię nie może zawierać cyfr i znaków specjalnych!")
      .min(3, "Imię jest zbyt krótkie!"),
    userSurname: z.coerce
      .string()
      .regex(/.$/, "Nazwisko jest wymagane!")
      .regex(
        /[a-zA-Z]$/,
        "Nazwisko nie może zawierać cyfr i znaków specjalnych!"
      )
      .min(3, "Nazwisko jest zbyt krótkie!"),
    email: z.email("Not a valid email!"),
    phone: z.coerce
      .string()
      .regex(/.$/, "Numer telefonu jest wymagany!")
      .regex(/[0-9]$/, "Telefon może zawierać tylko cyfry")
      .min(9, "Podany numer jest zbyt krótki!")
      .max(9, "Podany numer jest zbyt długi!"),
    coursMode: z.coerce.string().regex(/[^null]$/, "Podaj typ kursu!"),
    cours: z.object({
      react: z.any(),
      node: z.any(),
      html: z.any(),
      css: z.any(),
      next: z.any(),
    }),
    userExperienced: z.boolean(),
    experience: z.array(
      z.object({
        tehnology: z.string().min(3, "Wybierz technologię!"),
        level: z.string().min(3, "Wybierz poziom znajomości!"),
      }),
      "Wymagane dodanie przynajmniej jednej umiejętności!"
    ),
    cv: z.any(),
  })
  .refine((data) => Object.values(data.cours).some((value) => value === true), {
    path: ["cours"],
    message: "Wybierz przynajmniej jeden modół!",
  })
  .refine(
    (data) => (data.userExperienced ? data.experience?.length > 0 : true),
    {
      path: ["userExperienced"],
      message: "Dodaj conajmniej jedną umiejętność!",
    }
  )
  .refine((data) => data.cv?.length === 1, {
    path: ["cv"],
    message: "Wybierz jeden plik do przesłania!",
  })
  .refine((data) => ["image/png", "image/jpeg"].includes(data.cv[0]?.type), {
    path: ["cv"],
    message: "Wybrany plik musi mieć format .png lub .jpeg",
  });

export default function Form({ setData }) {
  const [isExperienced, setIsExperienced] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors },
    getFieldState,
  } = useForm({ mode: "onChange", resolver: zodResolver(schema) });

  const cours = useWatch({
    control,
    name: "cours",
  });

  const coursIsDirty = getFieldState("cours").isDirty;

  useEffect(() => {
    if (cours && Object.values(cours).some((value) => value === true)) {
      return clearErrors("cours");
    }
    if (coursIsDirty) {
      return setError("cours", {
        type: "custom",
        message: "Wybierz przynajmniej jeden modół!",
      });
    }
  }, [cours]);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  const onChangeExperienceHandler = () => {
    setIsExperienced((prevState) => {
      return !prevState;
    });
  };

  const moduleFilds = [
    { label: "React", id: "react" },
    { label: "Node", id: "node" },
    { label: "HTML", id: "html" },
    { label: "CSS", id: "css" },
    { label: "Next", id: "next" },
  ];

  console.log(errors);

  return (
    <form
      onSubmit={handleSubmit((data) => {
        console.log(data);
        setData(data);
      })}
    >
      <div className="">
        <legend>Dane osobowe</legend>
        <CustomInput
          inputStyle="imput-style"
          errorStyle="error"
          placeholder={"Imię"}
          id={"userName"}
          type="text"
          error={errors.userName?.message}
          {...register("userName")}
        />
        <CustomInput
          inputStyle="imput-style"
          errorStyle="error"
          placeholder={"Nazwisko"}
          id={"userSurname"}
          type="text"
          error={errors.userSurname?.message}
          {...register("userSurname")}
        />
        <CustomInput
          inputStyle="imput-style"
          errorStyle="error"
          placeholder={"E-mail"}
          id={"email"}
          type="text"
          error={errors.email?.message}
          {...register("email")}
        />
        <CustomInput
          inputStyle="imput-style"
          errorStyle="error"
          placeholder={"Numer Telefonu"}
          type="text"
          id={"phone"}
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <div>
        <legend>Preferencje kursu: </legend>
        <div className="mode-container">
          <p>Wybierz formę nauki:</p>
          <CustomInput
            containerStyle="radio-container-style"
            inputStyle="radio-style"
            errorStyle="radiomark"
            label={"Stacjonarnie"}
            id={"stationary"}
            value="stationary"
            type="radio"
            {...register("coursMode", { required: "Mode is required" })}
          />
          <CustomInput
            containerStyle="radio-container-style"
            inputStyle="radio-style"
            errorStyle="radiomark"
            label={"On-line"}
            id={"online"}
            value="online"
            type="radio"
            {...register("coursMode", { required: "Mode is required" })}
          />
        </div>
        <p className="error">{errors.coursMode?.message}</p>
        <div className="technology-container">
          {moduleFilds.map((item, index) => {
            return (
              <CustomInput
                containerStyle="check-container-style"
                inputStyle="check-style"
                labelStyle="check-label-style"
                errorStyle=""
                label={item.label}
                id={item.id}
                type="checkbox"
                key={item.id}
                {...register(`cours.${item.id}`)}
              />
            );
          })}
        </div>
        <p className="error">{errors.cours?.message}</p>
      </div>
      <div>
        <legend>Dodaj swoje CV</legend>

        <CustomInput
          inputStyle="file-input"
          type="file"
          accept="image/jpeg, image/png"
          {...register("cv")}
        />
        <p className="error">{errors.cv?.message}</p>
      </div>
      <div>
        <legend>Doświadczenie w programowaniu</legend>
        <CustomInput
          containerStyle="radio-container-style"
          inputStyle="radio-style"
          errorStyle="radiomark"
          label={"Czy masz doświadczenie w programowaniu?"}
          id={"experienced"}
          type="checkbox"
          defaultChecked={isExperienced}
          onClick={onChangeExperienceHandler}
          {...register("userExperienced")}
        />

        {isExperienced && (
          <CustomButton
            className="add-btn"
            type="button"
            label={"Dodaj doświadczenie"}
            onClick={() => {
              append();
              clearErrors("userExperienced");
            }}
          />
        )}
        <p className="error">
          {isExperienced && errors.userExperienced?.message}
        </p>
        {isExperienced &&
          fields.map((item, index) => {
            return (
              <div className="experience-container" key={item.id}>
                <div className="experience">
                  <select
                    {...register(`experience.${index}.tehnology`, {
                      required: true,
                    })}
                  >
                    <option value="">Wybierz technologię...</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="react">React</option>
                    <option value="node">Node.js</option>
                    <option value="next">Next.js</option>
                  </select>
                  <select
                    {...register(`experience.${index}.level`, {
                      required: true,
                    })}
                  >
                    <option value="">Wybierz poziom...</option>
                    <option value="Początkujący">Początkujący</option>
                    <option value="Średnio Zaawansowan">
                      Średnio Zaawansowany
                    </option>
                    <option value="Zawansowany">Zawansowany</option>
                  </select>
                  <button
                    className="delete-btn"
                    type="button"
                    onClick={() => remove(index)}
                  >
                    Delete
                  </button>
                </div>
                <div className="experience-error-container">
                  <p className="experience-error">
                    {errors.experience?.[index]?.tehnology?.message}
                  </p>
                  <p className="experience-error">
                    {errors.experience?.[index]?.level?.message}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
      <CustomButton
        className="submit-btn"
        type="submit"
        label={"Wyślij zgłoszenie"}
      />
    </form>
  );
}
