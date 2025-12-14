// ======================================================================
//                         VANSH MAAN'S CP TEMPLATE
// ======================================================================
#include <iostream>
#include <iomanip>
#include <string>
#include <cstring>
#include <vector>
#include <array>
#include <deque>
#include <list>
#include <set>
#include <map>
#include <unordered_set>
#include <unordered_map>
#include <queue>
#include <stack>
#include <algorithm>
#include <cmath>
#include <cstdlib>
#include <ctime>
#include <climits>
#include <limits>
#include <numeric>
#include <functional>
#include <iterator>
#include <tuple>
#include <sstream>
#include <fstream>
#include <bitset>
#include <chrono>
#include <random>

using namespace std;

#define ll long long
#define pb push_back
#define ppb pop_back
#define ff first
#define ss second
#define all(x) (x).begin(), (x).end()
#define rall(x) (x).rbegin(), (x).rend()
#define sz(x) (long long)(x.size())

// --------------------- Looping Shortcuts ---------------------
#define rep(i,n) for(long long i=0;i<(n);i++)
#define rep1(i,a,b) for(long long i=(a);i<=(b);i++)
#define FOR(i,a,b) for(long long i=(a);i<(b);i++)
#define repr(i,n) for(long long i=(n)-1;i>=0;i--)
#define ROF(i,a,b) for(long long i=(a);i>=(b);i--)

// --------------------- Container Shortcuts ------------------
#define each(x,a) for(auto &x: (a))
#define trav(x,a) for(auto &x: (a))
#define uniq(v) v.erase(unique(all(v)), v.end())

// --------------------- Min/Max shortcuts ---------------------
#define amin(a,b) a = min((a),(b))
#define amax(a,b) a = max((a),(b))

// --------------------- I/O Speed -----------------------------
#define fastio() ios::sync_with_stdio(false); cin.tie(NULL); cout.tie(NULL);

// --------------------- Pair / Vector aliases ----------------
#define pii pair<int,int>
#define pll pair<ll,ll>
#define vi vector<int>
#define vll vector<ll>
#define vpi vector<pii>
#define vpl vector<pll>

const int MAXN = 1000000;
bool isPrime[MAXN+1];
vector<int> primes;

void sieve(){
    fill(isPrime, isPrime + MAXN + 1, true);
    isPrime[0] = isPrime[1] = false;

    for(ll i=2;i*i<=MAXN;i++){
        if(isPrime[i]){
            for(ll j=i*i;j<=MAXN;j+=i)
                isPrime[j] = false;
        }
    }
    rep(i, MAXN+1) if(isPrime[i]) primes.pb(i);
}
bool check(string s){
    rep(i,s.size()){
        if(s[i]!=s[s.size()-1-i]) return false;
    }
    if(s.size()&1){
        if(s[s.size()/2] =='1') return false;
    }
    return true;
}

string bits(int n){
    string ans;
    while(n){
        if(n&1){
            ans += '1';
        }
        else{
            ans += '0';
        }
        n >>= 1;
    }
    return ans;
}
void solve() {
    int n;
    cin >> n;
    string s = bits(n);
    if(check(s)){
        cout << "YES\n";
        return;
    }
    rep(i,35){
        s += '0';
        if(check(s)){
            cout << "YES\n";
            return;
        }
    }
    cout << "NO\n";
    
}

int main(){
    fastio();
    int t = 1;
    cin >> t;
    while(t--) solve();
    return 0;
}