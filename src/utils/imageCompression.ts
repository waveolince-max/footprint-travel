export async function compressImage(file:File):Promise<string> {
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('仅支持 JPG、PNG、WebP 照片');
 if(file.size>10*1024*1024)throw Error('原始照片不能超过 10MB');
 const url=URL.createObjectURL(file);
 try {const img=new Image();img.src=url;await img.decode();const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');if(!ctx)throw Error();
 for(const side of [1200,1000,800,600,400]){const scale=Math.min(1,side/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);for(const quality of [.82,.65,.45]){const result=canvas.toDataURL('image/jpeg',quality);if(result.length<=250*1024)return result;}}throw Error('图片过大，请换一张');
 } catch(e) {throw Error(e instanceof Error&&e.message==='图片过大，请换一张'?e.message:'图片读取或压缩失败，请换一张');}finally{URL.revokeObjectURL(url);}
}
