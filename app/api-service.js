// Kadjot Fitness API Service
// Handles all backend communication

const API_BASE_URL = 'http://localhost:3000/api';
const CURRENT_USER_ID = 1; // Demo user

class KadjotAPI {
    constructor() {
        this.userId = CURRENT_USER_ID;
    }

    // Helper for API requests
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status} ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    }

    // ======================
    // PROGRAM METHODS
    // ======================

    async getActiveProgram() {
        const data = await this.request(`/programs/${this.userId}/active`);
        return data.program;
    }

    async createProgram(startDate, dayStartTime = '05:00:00') {
        return await this.request('/programs', {
            method: 'POST',
            body: JSON.stringify({
                user_id: this.userId,
                start_date: startDate,
                day_start_time: dayStartTime
            })
        });
    }

    async updateProgram(programId, data) {
        return await this.request(`/programs/${programId}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    // ======================
    // DAY PLAN METHODS
    // ======================

    async getDayPlans(programId) {
        const data = await this.request(`/programs/${programId}/day-plans`);
        return data.day_plans;
    }

    async getDayPlan(programId, date) {
        const data = await this.request(`/programs/${programId}/day-plans/${date}`);
        return data.day_plan;
    }

    async createDayPlan(programId, planData) {
        return await this.request(`/programs/${programId}/day-plans`, {
            method: 'POST',
            body: JSON.stringify(planData)
        });
    }

    // ======================
    // ACTIVITY METHODS
    // ======================

    async getAllActivities() {
        const data = await this.request('/activities');
        return data.activities;
    }

    async getActivitiesByDay(dayOfCycle) {
        const data = await this.request(`/activities/day/${dayOfCycle}`);
        return data.activities;
    }

    // ======================
    // PROGRESS METHODS
    // ======================

    async getDayProgress(dayPlanId) {
        const data = await this.request(`/day-plans/${dayPlanId}/progress`);
        return data.progress;
    }

    async updateActivityProgress(progressId, status, notes = null) {
        return await this.request(`/activity-progress/${progressId}`, {
            method: 'PUT',
            body: JSON.stringify({ status, notes })
        });
    }

    async toggleActivityCompletion(dayPlanId, activityId, completed) {
        return await this.request('/activity-progress/toggle', {
            method: 'POST',
            body: JSON.stringify({
                day_plan_id: dayPlanId,
                activity_id: activityId,
                completed: completed
            })
        });
    }

    // ======================
    // STATISTICS METHODS
    // ======================

    async getProgramStats(programId) {
        const data = await this.request(`/programs/${programId}/stats`);
        return data;
    }

    // ======================
    // UTILITY METHODS
    // ======================

    async healthCheck() {
        return await this.request('/health');
    }

    // Calculate program day from start date
    calculateProgramDay(startDate, targetDate = new Date()) {
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const target = new Date(targetDate);
        target.setHours(0, 0, 0, 0);
        
        const diffTime = target - start;
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        return {
            programDay: diffDays,
            dayOfCycle: diffDays % 7,
            programWeek: Math.floor(diffDays / 7) + 1
        };
    }

    // Format date for API
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }
}

// Create global instance
const kadjotAPI = new KadjotAPI();
