import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import YouTube from "react-youtube";
import { extractYouTubeId } from "../../utils/VideoHelpers";
import { useAuth } from "../../context/AuthContext";
import { useAppConfig } from "../../context/AppContext";

export default function VideoPlayer({
  lecture,
  courseId,
  onClose,
  showMarkComplete = true,
  isCompleted = false,
  onMarkComplete,
  onMarkedComplete,
}) {
  const { backendUrl } = useAppConfig();
  const { getToken } = useAuth();

  const videoRef = useRef(null);
  const watchedSecondsRef = useRef(0);
  const lastTimeRef = useRef(0);

  const [duration, setDuration] = useState(0);
  const [watchedPercent, setWatchedPercent] = useState(0);
  const [saving, setSaving] = useState(false);

  const unlockPercent = 90;
  const videoSource = lecture?.videoSource || "youtube";

  const shouldTrackProgress = useMemo(() => {
    return videoSource === "cloudinary" || videoSource === "direct";
  }, [videoSource]);

  const canMarkWatched = useMemo(() => {
    return !shouldTrackProgress || watchedPercent >= unlockPercent || isCompleted;
  }, [isCompleted, shouldTrackProgress, watchedPercent]);

  const updateWatchedPercent = () => {
    const video = videoRef.current;
    if (!video) return;

    const videoDuration = video.duration || 0;
    if (!videoDuration || !isFinite(videoDuration)) return;

    const currentTime = video.currentTime || 0;
    const delta = currentTime - lastTimeRef.current;

    if (delta > 0 && delta < 1.5) {
      watchedSecondsRef.current += delta;
    }

    lastTimeRef.current = currentTime;
    setDuration(videoDuration);
    setWatchedPercent(
      Math.min(100, (watchedSecondsRef.current / videoDuration) * 100),
    );
  };

  useEffect(() => {
    watchedSecondsRef.current = 0;
    lastTimeRef.current = 0;
    setDuration(0);
    setWatchedPercent(0);
  }, [lecture?.lectureId]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    if (!shouldTrackProgress) return;

    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => updateWatchedPercent();
    const handleLoadedMetadata = () => setDuration(video.duration || 0);

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [lecture?.lectureId, shouldTrackProgress]);

  const markAsWatched = async () => {
    try {
      if (!courseId) {
        return toast.error("Course ID is missing.");
      }

      if (!lecture?.lectureId) {
        return toast.error("Lecture ID is missing.");
      }

      if (shouldTrackProgress && watchedPercent < unlockPercent) {
        return toast.warn(
          `Watch at least ${unlockPercent}% to complete this lecture.`,
        );
      }

      setSaving(true);

      const token = await getToken();
      const { data } = await axios.post(
        `${backendUrl}/api/user/update-course-progress`,
        {
          courseId,
          lectureId: lecture.lectureId,
          watchedPercent: shouldTrackProgress ? watchedPercent : 100,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (data.status === "success") {
        toast.success("Lecture added to watched list.");
        onMarkComplete?.(lecture.lectureId);
        onMarkedComplete?.(lecture.lectureId);
      } else {
        toast.error(data.message || "Failed to save progress");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setSaving(false);
    }
  };

  const renderVideoPlayer = () => {
    if (!lecture?.lectureUrl) {
      return (
        <div className="flex aspect-video w-full items-center justify-center bg-gray-100">
          <p className="text-sm font-medium text-gray-500">No video available</p>
        </div>
      );
    }

    if (videoSource === "youtube") {
      const videoId = extractYouTubeId(lecture.lectureUrl);

      if (!videoId) {
        return (
          <div className="flex aspect-video w-full items-center justify-center bg-gray-100">
            <p className="text-sm font-medium text-gray-500">
              Invalid YouTube URL
            </p>
          </div>
        );
      }

      return (
        <YouTube
          videoId={videoId}
          className="aspect-video w-full"
          iframeClassName="aspect-video w-full"
          opts={{
            width: "100%",
            height: "100%",
            playerVars: {
              autoplay: 1,
              rel: 0,
              modestbranding: 1,
            },
          }}
        />
      );
    }

    if (videoSource === "cloudinary" || videoSource === "direct") {
      return (
        <video
          ref={videoRef}
          className="aspect-video w-full bg-black"
          controls
          preload="metadata"
          controlsList="nodownload"
          src={lecture.lectureUrl}
        >
          <source src={lecture.lectureUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      );
    }

    return (
      <div className="flex aspect-video w-full items-center justify-center bg-gray-100">
        <p className="text-sm font-medium text-gray-500">
          Unsupported video format
        </p>
      </div>
    );
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose?.();
  };

  if (!lecture) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-4 py-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-gray-900 md:text-lg">
              {lecture.lectureTitle}
            </h3>
            <p className="text-sm text-gray-500">
              {lecture.lectureDuration || Math.round(duration / 60) || 0} min
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            aria-label="Close video"
          >
            X
          </button>
        </div>

        <div className="bg-black">{renderVideoPlayer()}</div>

        {showMarkComplete && (
          <div className="flex flex-col gap-3 border-t border-gray-200 bg-gray-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            {shouldTrackProgress ? (
              <p className="text-sm text-gray-600">
                Watched {Math.round(watchedPercent)}% of this lecture
              </p>
            ) : (
              <p className="text-sm text-gray-600">
                You can mark YouTube lessons complete after opening them.
              </p>
            )}

            {isCompleted ? (
              <span className="rounded bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                Completed
              </span>
            ) : (
              <button
                type="button"
                onClick={markAsWatched}
                disabled={saving || !canMarkWatched}
                className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Mark as Complete"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
