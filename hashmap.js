export class HashMap {
    #capacity = 16
    #threshold = 0.75 * this.#capacity;
    #size = 0;

    #buckets = new Array(this.#capacity).fill(null).map(() => []);

    #hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode %= this.#capacity;
        }

        return hashCode;
    }

    #nodeCreate(key, value) {
        this.#size++;
        return { key, value };
    }

    #resize() {
        this.#capacity *= 2;
        this.#threshold = 0.75 * this.#capacity;
        const oldBuckets = this.#buckets;
        this.#buckets = new Array(this.#capacity).fill(null).map(() => []);
        this.#size = 0;

        for (const bucket of oldBuckets) {
            for (const node of bucket) {
                this.set(node.key, node.value);
            }
        }
    }

    set(key, value) {
        if (this.#size > this.#threshold) this.#resize();

        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        //Node insertion logic
        if (bucket.length === 0) {
            bucket.push(this.#nodeCreate(key, value));
            return;
        } else {
            for (const obj of bucket) {
                if (obj.key === key) {
                    obj.value = value; 
                    return;           
                }
            }
            bucket.push(this.#nodeCreate(key, value));
        
        }

    }

    get(key) {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        if (bucket.length === 0) return null;

        for (const obj of bucket) {
            if (obj.key === key) {
                return obj.value;
            }
        }

        return null;
    }

    has(key) {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        if (bucket.length === 0) return false;

        for (let obj of bucket) {
            if (obj.key === key) {
                return true; 
            }
        }

        return false;
    }

    remove(key) {
        const index = this.#hash(key);
        const bucket = this.#buckets[index];

        if (bucket.length === 0) return false;

        let i = 0;
        for (let obj of bucket) {
            if (obj.key === key) {
                this.#size--
                bucket.splice(i, 1);
                return true; 
            }
            i++;
        }
        return false;
    }

    length() {
        return this.#size;
    }

    clear() {
        this.#capacity = 16;
        this.#threshold = this.#capacity * 0.75;
        this.#size = 0;
        this.#buckets = new Array(this.#capacity).fill(null).map(() => []);
    }

    keys() {
        const keys = [];
        this.#buckets.forEach(bucket => {
            if (bucket.length) {
                bucket.forEach(node => {
                    keys.push(node.key);
                })
            }
        })
        return keys;
    }

    values() {
        const values = [];
        this.#buckets.forEach(bucket => {
            if (bucket.length) {
                bucket.forEach(node => {
                    values.push(node.value);
                })
            }
        })
        return values;
    }

    entries() {
        const entries = [];
        this.#buckets.forEach(bucket => {
            if (bucket.length) {
                bucket.forEach(node => {
                    const entry = [node.key, node.value];
                    entries.push(entry);
                })
            }
        })
        return entries;
    }
}





