const fs=require('fs');
fs.writeFile('example1.txt','this is paragraph\n',(err)=>{
    if(err)throw err;
    console.log('file created and data written');

fs.readFile('example1.txt','utf8',(err,data)=>{
    if(err)throw err;
    console.log("file created after writing");
    console.log('data appended to file');
fs.readFile('example1.txt','utf8',(err,updatedData)=>{
    if(err) throw err;
    console.log('file content after appending');
    console.log('updated file');
fs.unlink('example1.txt',(err)=>{
    if(err) throw err;
    console.log('file deleted successfully')
});
});
});
});
