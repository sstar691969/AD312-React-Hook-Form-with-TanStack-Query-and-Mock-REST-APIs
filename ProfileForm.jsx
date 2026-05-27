
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import axios from "axios";

const fetchProfile = async () => {
  const response = await axios.get("http://localhost:3001/profile");
  return response.data;
};

const updateProfile = async (data) => {
  if (data.email === "conflict@example.com") {
    throw {
      response: {
        data: {
          message: "Email already exists",
        },
      },
    };
  }

  const response = await axios.put(
    "http://localhost:3001/profile",
    data
  );

  return response.data;
};

function ProfileForm() {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isDirty },
  } = useForm();

  const { data, isLoading } = useQuery({
    queryKey: ["userProfile"],
    queryFn: fetchProfile,
  });

  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  const mutation = useMutation({
    mutationFn: updateProfile,

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["userProfile"],
      });

      reset(data);
    },

    onError: (error) => {
      setError("email", {
        type: "server",
        message: error.response.data.message,
      });
    },
  });

  const onSubmit = (formData) => {
    mutation.mutate(formData);
  };

  if (isLoading) {
    return <h2>Loading profile...</h2>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="profile-form">
      <label>Username</label>

      <input
        {...register("username", {
          required: "Username is required",
        })}
      />

      {errors.username && (
        <p className="error">{errors.username.message}</p>
      )}

      <label>Email</label>

      <input
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email",
          },
        })}
      />

      {errors.email && (
        <p className="error">{errors.email.message}</p>
      )}

      <label>Bio</label>

      <textarea {...register("bio")} />

      <label className="checkbox">
        <input type="checkbox" {...register("notifications")} />
        Enable Notifications
      </label>

      <button
        type="submit"
        disabled={!isDirty || mutation.isPending}
      >
        {mutation.isPending ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}

export default ProfileForm;