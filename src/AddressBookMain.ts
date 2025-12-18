import * as readlineSync from 'readline-sync';
import * as fs from 'fs';

class Contact {
    constructor(
        public firstName: string,
        public lastName: string,
        public address: string,
        public city: string,
        public state: string,
        public zip: string,
        public phoneNumber: string
    ) {}

    toString(): string {
        return `${this.firstName} ${this.lastName} | ${this.city} | ${this.phoneNumber} | ${this.state} | ${this.zip}`;
    }
}

class AddressBook {
    private contacts: Contact[] = [];

    findContact(firstName: string, lastName: string, silent: boolean = false): Contact | null {
        for (const c of this.contacts) {
            if (c.firstName.toLowerCase() === firstName.toLowerCase() && 
                c.lastName.toLowerCase() === lastName.toLowerCase()) {
                return c;
            }
        }
        if (!silent) {
            console.log("Contact Not Found");
        }
        return null;
    }

    addContact(contact: Contact): void {
        if (this.findContact(contact.firstName, contact.lastName, true)) {
            console.log("Contact already exists");
            return;
        }
        this.contacts.push(contact);
        console.log("Contact added successfully");
    }

    displayContact(): void {
        if (this.contacts.length === 0) {
            console.log("Enter contacts first");
            return;
        }

        for (let i = 0; i < this.contacts.length; i++) {
            const contact = this.contacts[i];
            console.log(`\nContact Number ${i + 1}`);
            console.log(`Name: ${contact.firstName} ${contact.lastName}`);
            console.log(`Address: ${contact.address}`);
            console.log(`City: ${contact.city}`);
            console.log(`State: ${contact.state}`);
            console.log(`Zip: ${contact.zip}`);
            console.log(`Phone Number: ${contact.phoneNumber}`);
        }
    }

    editContact(firstName: string, lastName: string): void {
        const contact = this.findContact(firstName, lastName);
        if (!contact) {
            return;
        }

        contact.firstName = readlineSync.question("Enter First Name: ");
        contact.lastName = readlineSync.question("Enter Last Name: ");
        contact.address = readlineSync.question("Enter Address: ");
        contact.city = readlineSync.question("Enter City: ");
        contact.state = readlineSync.question("Enter State: ");
        contact.zip = readlineSync.question("Enter Zip: ");
        contact.phoneNumber = readlineSync.question("Enter Phone Number: ");
        console.log("Contact updated successfully");
    }

    deleteContact(firstName: string, lastName: string): void {
        const contact = this.findContact(firstName, lastName);
        if (!contact) {
            return;
        }
        const index = this.contacts.indexOf(contact);
        this.contacts.splice(index, 1);
        console.log("Contact removed successfully");
    }

    sortByName(): Contact[] {
        return [...this.contacts].sort((a, b) => a.firstName.toLowerCase().localeCompare(b.firstName.toLowerCase()));
    }

    sortByCity(): Contact[] {
        return [...this.contacts].sort((a, b) => a.city.toLowerCase().localeCompare(b.city.toLowerCase()));
    }

    sortByState(): Contact[] {
        return [...this.contacts].sort((a, b) => a.state.toLowerCase().localeCompare(b.state.toLowerCase()));
    }

    sortByZip(): Contact[] {
        return [...this.contacts].sort((a, b) => a.zip.toLowerCase().localeCompare(b.zip.toLowerCase()));
    }

    saveToFile(filename: string): void {
        let content = '';
        for (const c of this.contacts) {
            content += `${c.firstName},${c.lastName},${c.address},${c.city},${c.state},${c.zip},${c.phoneNumber}\n`;
        }
        fs.writeFileSync(filename, content);
    }

    saveToCsv(filename: string): void {
        let content = "first_name,last_name,address,city,state,zip,phone\n";
        for (const c of this.contacts) {
            content += `${c.firstName},${c.lastName},${c.address},${c.city},${c.state},${c.zip},${c.phoneNumber}\n`;
        }
        fs.writeFileSync(filename, content);
        console.log("Contacts saved to CSV file");
    }

    saveToJson(filename: string): void {
        const data = [];
        for (const c of this.contacts) {
            data.push({
                first_name: c.firstName,
                last_name: c.lastName,
                address: c.address,
                city: c.city,
                state: c.state,
                zip: c.zip,
                phone: c.phoneNumber
            });
        }
        fs.writeFileSync(filename, JSON.stringify(data, null, 4));
        console.log("Contacts saved to JSON file");
    }
}

const addressBooks: { [key: string]: AddressBook } = {};

while (true) {
    console.log("\n--- Address Book System ---");
    console.log("1. Create Address Book");
    console.log("2. Add Contact");
    console.log("3. View Contacts");
    console.log("4. Edit Contact");
    console.log("5. Delete Contact");
    console.log("6. search by City");
    console.log("7. sort by name");
    console.log("8. sort by city");
    console.log("9. sort by state");
    console.log("10. sort by zip");
    console.log("11. Write to file");
    console.log("12. Write to CSV file");
    console.log("13. Write to json file");
    console.log("14. Exit");

    const choice = readlineSync.question("Enter your choice: ");

    if (choice === "1") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (name in addressBooks) {
            console.log("Address Book already exists");
        } else {
            addressBooks[name] = new AddressBook();
            console.log(`Address Book '${name}' created`);
        }
    } else if (choice === "2") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }

        const firstName = readlineSync.question("Enter First Name: ");
        const lastName = readlineSync.question("Enter Last Name: ");
        const address = readlineSync.question("Enter Address: ");
        const city = readlineSync.question("Enter City: ");
        const state = readlineSync.question("Enter State: ");
        const zip = readlineSync.question("Enter Zip: ");
        const phoneNumber = readlineSync.question("Enter Phone Number: ");

        const contact = new Contact(firstName, lastName, address, city, state, zip, phoneNumber);
        addressBooks[name].addContact(contact);
    } else if (choice === "3") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }
        addressBooks[name].displayContact();
    } else if (choice === "4") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }

        const firstName = readlineSync.question("Enter First Name: ");
        const lastName = readlineSync.question("Enter Last Name: ");
        addressBooks[name].editContact(firstName, lastName);
    } else if (choice === "5") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }

        const firstName = readlineSync.question("Enter First Name: ");
        const lastName = readlineSync.question("Enter Last Name: ");
        addressBooks[name].deleteContact(firstName, lastName);
    } else if (choice === "6") {
        let found = false;
        let count = 0;

        const city = readlineSync.question("Enter the City name:");
        for (const [bkName, addressBook] of Object.entries(addressBooks)) {
            for (const contact of addressBook['contacts']) {
                if (contact.city.toLowerCase() === city.toLowerCase()) {
                    console.log(`[${bkName}] ${contact}`);
                    count += 1;
                    found = true;
                }
            }
        }
        console.log(`Total Count by City:${count}`);
        if (!found) {
            console.log("No Contacts");
        }
    } else if (choice === "7") {
        const name = readlineSync.question("Enter the Address Book:");
        if (!(name in addressBooks)) {
            console.log("Address Book Not present");
            continue;
        }
        const sortedList = addressBooks[name].sortByName();
        for (const contact of sortedList) {
            console.log(contact.toString());
        }
    } else if (choice === "8") {
        const name = readlineSync.question("Enter the Address Book:");
        if (!(name in addressBooks)) {
            console.log("Address Book Not present");
            continue;
        }
        const sortedList = addressBooks[name].sortByCity();
        for (const contact of sortedList) {
            console.log(contact.toString());
        }
    } else if (choice === "9") {
        const name = readlineSync.question("Enter the Address Book:");
        if (!(name in addressBooks)) {
            console.log("Address Book Not present");
            continue;
        }
        const sortedList = addressBooks[name].sortByState();
        for (const contact of sortedList) {
            console.log(contact.toString());
        }
    } else if (choice === "10") {
        const name = readlineSync.question("Enter the Address Book:");
        if (!(name in addressBooks)) {
            console.log("Address Book Not present");
            continue;
        }
        const sortedList = addressBooks[name].sortByZip();
        for (const contact of sortedList) {
            console.log(contact.toString());
        }
    } else if (choice === "11") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }
        const filename = readlineSync.question("Enter file name (e.g., book.txt): ");
        addressBooks[name].saveToFile(filename);
    } else if (choice === "12") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }
        const filename = readlineSync.question("Enter file name (e.g., book.csv): ");
        addressBooks[name].saveToCsv(filename);
    } else if (choice === "13") {
        const name = readlineSync.question("Enter Address Book Name: ");
        if (!(name in addressBooks)) {
            console.log("Address Book not found");
            continue;
        }
        const filename = readlineSync.question("Enter file name (e.g., book.json): ");
        addressBooks[name].saveToJson(filename);
    } else if (choice === "14") {
        console.log("Exiting...");
        break;
    } else {
        console.log("Invalid choice");
    }
}