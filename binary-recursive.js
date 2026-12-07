export const recursiveBinary = {
  cpp: `#include <iostream>
#include <vector>
using namespace std;
int search(const vector<int>& a, int key, int low, int high) {
    if (low > high) return -1;
    int mid = low + (high - low) / 2;
    if (a[mid] == key) return mid;
    if (key < a[mid]) return search(a, key, low, mid - 1);
    return search(a, key, mid + 1, high);
}
int main() {
    vector<int> a = {2,5,8,12,16,23,38,56,72,91};
    cout << search(a, 23, 0, (int)a.size()-1) << "\\n";
    return 0;
}`,
  python: `def search(a, key, low, high):
    if low > high:
        return -1
    mid = low + (high - low) // 2
    if a[mid] == key:
        return mid
    if key < a[mid]:
        return search(a, key, low, mid - 1)
    return search(a, key, mid + 1, high)

if __name__ == "__main__":
    a = [2,5,8,12,16,23,38,56,72,91]
    print(search(a, 23, 0, len(a)-1))`,
  java: `public class Main {
    static int search(int[] a, int key, int low, int high) {
        if (low > high) return -1;
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        if (key < a[mid]) return search(a, key, low, mid - 1);
        return search(a, key, mid + 1, high);
    }
    public static void main(String[] args) {
        int[] a = {2,5,8,12,16,23,38,56,72,91};
        System.out.println(search(a, 23, 0, a.length - 1));
    }
}`,
  js: `function search(a, key, low, high) {
    if (low > high) return -1;
    const mid = low + Math.floor((high - low) / 2);
    if (a[mid] === key) return mid;
    if (key < a[mid]) return search(a, key, low, mid - 1);
    return search(a, key, mid + 1, high);
}
const a = [2,5,8,12,16,23,38,56,72,91];
console.log(search(a, 23, 0, a.length - 1));`,
};
