"use client";

import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { Search, Phone, Mail, Hospital, Loader2, Filter } from "lucide-react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { apiFetch } from "@/lib/api";

interface Doctor {
    _id: string;
    name: string;
    specialization: string;
    hospital: string;
    phone: string;
    email: string;
    image: string;
}

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    // Search & Filter States
    const [searchTerm, setSearchTerm] = useState("");
    const [specialization, setSpecialization] = useState("all");
    
    // Pagination States
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 8;

    // Fetch Doctors Function
    const fetchDoctors = useCallback(async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams({
                page: page.toString(),
                limit: limit.toString(),
                search: searchTerm,
            });
            
            if (specialization !== "all") {
                query.append("specialization", specialization);
            }

            const res = await apiFetch(`/doctors/all?${query.toString()}`);
            setDoctors(res.data);
            setTotalPages(res.meta.totalPages);
        } catch (error: any) {
            toast.error(error.message || "Failed to fetch doctors");
        } finally {
            setLoading(false);
        }
    }, [page, searchTerm, specialization]);

    // Debounce Search (500ms)
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchDoctors();
        }, 500);
        return () => clearTimeout(timer);
    }, [fetchDoctors]);

    // Reset page when search/filter changes
    useEffect(() => {
        setPage(1);
    }, [searchTerm, specialization]);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        Doctors
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Manage and view all registered doctors.
                    </p>
                </div>
                <Button className="w-full sm:w-auto">+ Add New Doctor</Button>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Search by name, specialization or hospital..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="h-11 pl-10"
                    />
                </div>
                
                <Select value={specialization} onValueChange={setSpecialization}>
                    <SelectTrigger className="w-full sm:w-[200px] h-11">
                        <Filter className="mr-2 h-4 w-4 text-gray-400" />
                        <SelectValue placeholder="Specialization" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Specializations</SelectItem>
                        <SelectItem value="Cardiology">Cardiology</SelectItem>
                        <SelectItem value="Neurology">Neurology</SelectItem>
                        <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                        <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                        <SelectItem value="Dermatology">Dermatology</SelectItem>
                        <SelectItem value="Gastroenterology">Gastroenterology</SelectItem>
                        <SelectItem value="Gynecology">Gynecology</SelectItem>
                        <SelectItem value="ENT">ENT</SelectItem>
                        <SelectItem value="Endocrinology">Endocrinology</SelectItem>
                        <SelectItem value="Pulmonology">Pulmonology</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Loading State */}
            {loading ? (
                <div className="flex h-60 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : doctors.length === 0 ? (
                /* Empty State */
                <div className="flex h-40 items-center justify-center rounded-xl border border-dashed">
                    <p className="text-muted-foreground">No doctors found matching your criteria.</p>
                </div>
            ) : (
                /* Doctors Grid */
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {doctors.map((doctor) => (
                        <Card
                            key={doctor._id}
                            className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 duration-300"
                        >
                            {/* Image */}
                            <div className="relative h-48 w-full bg-gray-100">
                                {doctor.image ? (
                                    <Image
                                        src={doctor.image}
                                        alt={doctor.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                        className="object-cover object-top"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-gray-400">
                                        No Image
                                    </div>
                                )}
                            </div>

                            <CardContent className="p-5">
                                {/* Name & Specialization */}
                                <div className="mb-3">
                                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                                        {doctor.name}
                                    </h3>
                                    <Badge variant="secondary" className="mt-1">
                                        {doctor.specialization}
                                    </Badge>
                                </div>

                                {/* Details */}
                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-start gap-2">
                                        <Hospital className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                                        <span className="line-clamp-2">{doctor.hospital}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-primary shrink-0" />
                                        <span>{doctor.phone}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-primary shrink-0" />
                                        <span className="truncate">{doctor.email}</span>
                                    </div>
                                </div>

                                {/* View Details Button (Future) */}
                                <Button variant="outline" className="w-full mt-4" size="sm">
                                    View Patients
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                    >
                        Previous
                    </Button>
                    <span className="text-sm text-gray-600">
                        Page {page} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        disabled={page === totalPages}
                    >
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
}