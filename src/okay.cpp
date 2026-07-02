#include <iostream>
using namespace std;

class Distance {
private:
    int feet;
    int inches;

public:
    // Constructor
    Distance(int f = 0, int i = 0) {
        feet = f;
        inches = i;
    }

    // Overload + operator
    Distance operator+(Distance d) {
        Distance temp;

        temp.feet = feet + d.feet;
        temp.inches = inches + d.inches;

        // Convert extra inches to feet
        if (temp.inches >= 12) {
            temp.feet += temp.inches / 12;
            temp.inches = temp.inches % 12;
        }

        return temp;
    }

    // Display function
    void display() {
        cout << feet << " feet " << inches << " inches" << endl;
    }
};

int main() {
    Distance d1(5, 8);   // 5 feet 8 inches
    Distance d2(4, 10);  // 4 feet 10 inches

    Distance d3;
    d3 = d1 + d2;

    cout << "First Distance: ";
    d1.display();

    cout << "Second Distance: ";
    d2.display();

    cout << "Total Distance: ";
    d3.display();

    return 0;
}