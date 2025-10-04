import api from '../utils/api';

export interface Program {
  _id: string;
  title: string;
  description?: string;
  bannerImage?: string;
  presenters?: Array<{
    _id: string;
    firstName?: string;
    lastName?: string;
    fullName?: string;
    role?: string;
  }>;
  schedule: {
    days: string[];
    time: string;
  };
  category: string;
  isActive: boolean;
  isLive: boolean;
}

export interface RadioStatus {
  currentProgram: Program | null;
  nextProgram: Program | null;
  timeUntilNext: string;
  isStreamAvailable: boolean;
}

class RadioService {
  private cache: {
    data: RadioStatus | null;
    timestamp: number;
    ttl: number;
  } = {
    data: null,
    timestamp: 0,
    ttl: 30000, // 30 seconds cache for more frequent updates
  };

  private async fetchWithCache<T>(endpoint: string): Promise<T> {
    const now = Date.now();
    
    // Return cached data if still valid
    if (this.cache.data && (now - this.cache.timestamp) < this.cache.ttl) {
      return this.cache.data as T;
    }

    try {
      // Add cache-busting parameter to force fresh data
      const cacheBuster = `?t=${now}`;
      const response = await api.get(`${endpoint}${cacheBuster}`);
      return response.data;
    } catch (error) {
      console.warn(`Failed to fetch ${endpoint}:`, error);
      throw error;
    }
  }

  async getRadioStatus(): Promise<RadioStatus> {
    try {
      // Fetch current and next programs
      const [currentRes, nextRes] = await Promise.all([
        this.fetchWithCache<{ success: boolean; data: Program }>('/programs/current'),
        this.fetchWithCache<{ success: boolean; data: Program }>('/programs/next')
      ]);


      const currentProgram = currentRes.success ? currentRes.data : null;
      const nextProgram = nextRes.success ? nextRes.data : null;

      // Calculate time until next program
      const timeUntilNext = this.calculateTimeUntilNext(nextProgram);

      // Check if stream is available (you can implement this based on your needs)
      const isStreamAvailable = true; // Default to true, implement actual check if needed

      const status: RadioStatus = {
        currentProgram,
        nextProgram,
        timeUntilNext,
        isStreamAvailable,
      };

      // Update cache
      this.cache.data = status;
      this.cache.timestamp = Date.now();

      return status;
    } catch {
      // Return fallback data if API fails
      return {
        currentProgram: null,
        nextProgram: null,
        timeUntilNext: "0min",
        isStreamAvailable: false,
      };
    }
  }

  private calculateTimeUntilNext(nextProgram: Program | null): string {
    if (!nextProgram) return "0min";

    try {
      const now = new Date();
      const rwandaTime = new Date(now.toLocaleString("en-US", { timeZone: "Africa/Kigali" }));
      
      // Parse the next program's start time
      const timeRange = nextProgram.schedule.time;
      const [startTime] = timeRange.split(' - ');
      
      // Convert start time to minutes
      const startMinutes = this.convertTimeToMinutes(startTime);
      const currentMinutes = rwandaTime.getHours() * 60 + rwandaTime.getMinutes();
      
      let timeDiff = startMinutes - currentMinutes;
      
      // Handle overnight programs
      if (timeDiff < 0) {
        timeDiff += 24 * 60; // Add 24 hours
      }
      
      const hours = Math.floor(timeDiff / 60);
      const minutes = timeDiff % 60;
      
      if (hours > 0) {
        return `${hours}hrs ${minutes}min`;
      } else {
        return `${minutes}min`;
      }
         } catch {
       return "0min";
     }
  }

  private convertTimeToMinutes(timeStr: string): number {
    const [time, period] = timeStr.trim().split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    
    let totalMinutes = hours * 60 + minutes;
    
    if (period === 'PM' && hours !== 12) {
      totalMinutes += 12 * 60;
    } else if (period === 'AM' && hours === 12) {
      totalMinutes = minutes;
    }
    
    return totalMinutes;
  }

  // Method to manually refresh cache
  clearCache(): void {
    this.cache.data = null;
    this.cache.timestamp = 0;
  }

  // Method to force refresh data (bypass cache)
  async getRadioStatusFresh(): Promise<RadioStatus> {
    this.clearCache();
    return this.getRadioStatus();
  }
}

export const radioService = new RadioService();
