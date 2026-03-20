const fs = require('fs');

// 读取文件内容
const data = fs.readFileSync('./data.generated.js', 'utf8');

// 移除const data = 和可能的分号后缀
const jsonString = data.replace('const data = ', '').replace(/;$/, '');

// 解析JSON
const jsonArray = JSON.parse(jsonString);

// 过滤数据：保留所有非c6a.4xlarge的条目，以及c6a.4xlarge中system为DuckDB (data lake, partitioned)、ClickHouse、SelectDB2的条目
const filteredArray = jsonArray.filter(item => {
  if (item.machine !== 'c6a.4xlarge') {
    return true;
  } else {
    return ['DuckDB (data lake, partitioned)', 'ClickHouse', 'SelectDB2'].includes(item.system);
  }
});

// 生成新的文件内容
const newContent = `const data = ${JSON.stringify(filteredArray, null, 2)};`;

// 写入文件
fs.writeFileSync('./data.generated.js', newContent, 'utf8');

console.log('数据过滤完成，已更新data.generated.js文件');
console.log(`过滤前条目数: ${jsonArray.length}`);
console.log(`过滤后条目数: ${filteredArray.length}`);
