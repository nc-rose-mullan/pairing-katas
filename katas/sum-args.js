function sumArgs(...nums) {
    if (nums.length === 1) return nums[0];

    if (nums.length < 1) return 0;

    let total = 0;
    
    for (const num of nums) {
        total += num
    }
    return total
}

module.exports = sumArgs;
