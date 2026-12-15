<?php

namespace LegacyLibrary;

interface ILibraryUser // not used properly
{
    public function borrow(): void;
    public function returnBook(): void;
    public function payFine(): void;
    public function reserve(): void;
    public function cancelReservation(): void;
    public function exportCsv(): void;
    public function importCsv(): void;
    public function requestExtension(): void;
    public function approveExtension(): void;
    public function banUser(): void;
}
