import React, { useState } from "react";
import { teamApi, programApi } from "../utils/api";
import { Loader2, CheckCircle, XCircle } from "lucide-react";

interface TestResult {
  success: boolean;
  message: string;
  data?: unknown;
}

export default function ApiTest() {
  const [testResults, setTestResults] = useState<{
    team: TestResult;
    programs: TestResult;
    teamByCategory: TestResult;
  }>({
    team: { success: false, message: "Not tested" },
    programs: { success: false, message: "Not tested" },
    teamByCategory: { success: false, message: "Not tested" },
  });
  const [loading, setLoading] = useState(false);

  const runTests = async () => {
    setLoading(true);
    
    try {
      // Test team API
      const teamResponse = await teamApi.getAllTeamMembers();
      setTestResults(prev => ({
        ...prev,
        team: {
          success: teamResponse.success,
          message: teamResponse.message || "Team data fetched",
          data: teamResponse.data
        }
      }));

      // Test programs API
      const programsResponse = await programApi.getAllPrograms();
      setTestResults(prev => ({
        ...prev,
        programs: {
          success: programsResponse.success,
          message: programsResponse.message || "Programs data fetched",
          data: programsResponse.data
        }
      }));

      // Test team by category API
      const teamByCategoryResponse = await teamApi.getTeamMembersByCategory('presenter');
      setTestResults(prev => ({
        ...prev,
        teamByCategory: {
          success: teamByCategoryResponse.success,
          message: teamByCategoryResponse.message || "Team by category data fetched",
          data: teamByCategoryResponse.data
        }
      }));

    } catch (error) {
      console.error('Test error:', error);
    } finally {
      setLoading(false);
    }
  };

  const TestResultComponent: React.FC<{ title: string; result: TestResult }> = ({ title, result }) => (
    <div className="border rounded-lg p-4 mb-4">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="font-semibold">{title}</h3>
        {result.success ? (
          <CheckCircle className="w-5 h-5 text-green-500" />
        ) : (
          <XCircle className="w-5 h-5 text-red-500" />
        )}
      </div>
      <p className={`text-sm ${result.success ? 'text-green-700' : 'text-red-700'}`}>
        {result.message}
      </p>
      {result.data ? (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm text-gray-600">View Data</summary>
          <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-auto">
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </details>
      ) : null}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">API Integration Test</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <button
            onClick={runTests}
            disabled={loading}
            className="w-full bg-urban-gold text-white py-3 px-6 rounded-lg font-semibold hover:bg-urban-gold/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Running Tests...
              </div>
            ) : (
              'Run API Tests'
            )}
          </button>
        </div>

        <div className="space-y-4">
          <TestResultComponent title="Team API - GetAllTeamMembers" result={testResults.team} />
          <TestResultComponent title="Programs API - GetAllPrograms" result={testResults.programs} />
          <TestResultComponent title="Team API - GetTeamMembersByCategory" result={testResults.teamByCategory} />
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>This page tests the API integration with your backend.</p>
          <p>Make sure your backend is running on http://localhost:5000</p>
        </div>
      </div>
    </div>
  );
}
