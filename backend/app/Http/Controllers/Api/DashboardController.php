<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function stats()
    {
        // For demo purposes, we'll return mock data
        // In a real application, you would query your actual tables
        $totalUsers = User::count();
        
        // Mock data for other stats - replace with actual queries to your tables
        $totalTeam = 5; // This would come from a teams table
        $totalContacts = 12; // This would come from a contacts table
        $totalInvoices = 8; // This would come from an invoices table

        return response()->json([
            'message' => 'Dashboard stats retrieved successfully',
            'data' => [
                'totalUsers' => $totalUsers,
                'totalTeam' => $totalTeam,
                'totalContacts' => $totalContacts,
                'totalInvoices' => $totalInvoices,
            ]
        ], 200);
    }
}