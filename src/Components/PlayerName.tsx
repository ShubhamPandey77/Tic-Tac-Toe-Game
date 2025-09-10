import toast, { Toaster } from "react-hot-toast";
import nameSchema from "../schemas/playerNameSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

type PlayerFormValues = z.infer<typeof nameSchema>;

function Player() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PlayerFormValues>({
    resolver: zodResolver(nameSchema),
    defaultValues: {
      player1: "",
      player2: "",
    },
  });

  const onSubmit = (data: PlayerFormValues) => {
    toast.success(`Players saved: ${data.player1} vs ${data.player2}`);
    navigate("/board"); // ✅ Go to board after save
  };

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#10b981",
            color: "#fff",
            fontWeight: "600",
            borderRadius: "12px",
            padding: "16px",
          },
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 p-10 w-full max-w-2xl">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 tracking-tight">
              Tic-Tac-Toe Game
            </h1>
            <p className="text-2xl font-bold text-gray-700 mb-2">
              Challenge Your Friends!!
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mx-auto"></div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label
                  htmlFor="player1"
                  className="block text-lg font-semibold text-gray-800 mb-2"
                >
                  Player 1
                </label>
                <input
                  type="text"
                  id="player1"
                  {...register("player1")}
                  className="w-full px-6 py-4 text-lg border-3 border-gray-200 rounded-2xl bg-white/50 backdrop-blur-sm transition-all duration-300 focus:border-purple-400 focus:bg-white focus:shadow-lg focus:scale-105 placeholder-gray-400"
                  placeholder="Enter player 1 name"
                />
                {errors.player1 && (
                  <p className="text-red-500 text-sm font-medium flex items-center gap-1">
                    <span className="text-xs">⚠️</span>
                    {errors.player1.message}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <label
                  htmlFor="player2"
                  className="block text-lg font-semibold text-gray-800 mb-2"
                >
                  Player 2
                </label>
                <input
                  type="text"
                  id="player2"
                  {...register("player2")}
                  className="w-full px-6 py-4 text-lg border-3 border-gray-200 rounded-2xl bg-white/50 backdrop-blur-sm transition-all duration-300 focus:border-blue-400 focus:bg-white focus:shadow-lg focus:scale-105 placeholder-gray-400"
                  placeholder="Enter player 2 name"
                />
                {errors.player2 && (
                  <p className="text-red-500 text-sm font-medium flex items-center gap-1">
                    <span className="text-xs">⚠️</span>
                    {errors.player2.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button
                type="submit"
                className="px-10 py-4 text-xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 border-0 hover:from-green-600 hover:to-emerald-700 active:scale-95"
              >
                Save Players ✅
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Player;
