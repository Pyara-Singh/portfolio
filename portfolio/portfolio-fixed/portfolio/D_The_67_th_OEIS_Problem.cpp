#include <bits/stdc++.h>
using namespace std;

#define ll long long
#define ull unsigned long long
#define ld long double

#define pb push_back
#define ff first
#define ss second
#define all(x) (x).begin(), (x).end()
#define rall(x) (x).rbegin(), (x).rend()

#define vi vector<int>
#define vll vector<ll>
#define pii pair<int,int>
#define pll pair<ll,ll>

#define yes cout << "YES" << endl
#define no cout << "NO" << endl

#define vin(v,n) vector<int> v(n); for(auto &x : v) cin >> x
#define vllin(v,n) vector<ll> v(n); for(auto &x : v) cin >> x
#define fastio() ios::sync_with_stdio(false); cin.tie(nullptr)

const ll INF = 1e18;
const int MOD = 1e9 + 7;
const int MOD2 = 998244353;
vector<ll> sieve(ll n) {
    vector<bool> isPrime(n + 1, true);
    vector<ll> primes;

    isPrime[0] = isPrime[1] = false;

    for (ll i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
            for (ll j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }

    for (ll i = 2; i <= n; i++) {
        if (isPrime[i]) {
            primes.push_back(i);
        }
    }

    return primes;
}
void solve() {
    ll n;
    cin >> n;

    vector<ll> p = sieve(10021);
    vector<ll> vec(n);

    for(int i = 0; i < n; i++) {
        vec[i] = p[i] * p[i+1];
    }
    for(ll x : vec) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    fastio();
    
    int t;
    cin >> t;
    
    while(t--) {
        solve();
    }
    
    return 0;
}