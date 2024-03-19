class Http {
  constructor () {
    this.accept = "application/json"
  }
  getToken() {//每次请求都带上token
 let Token =  uni.getStorageSync('kdm_qyb_token');
 
 // let Token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiIsImp0aSI6IjQxMjAifQ.eyJpc3MiOiJ4bUBsaXV0b25nYmFvIiwiYXVkIjoieG1AbGl1dG9uZ2Jhb19jdXN0b21lciIsImp0aSI6IjQxMjAiLCJpYXQiOjE3MTA0ODg1MTksImV4cCI6MTcxMDc0NzcxOSwidWlkIjoiNDEyMCIsInNoYXJlIjowfQ.sdZ7SlF9RnnloHH2zJjuLmOZiUG11GUOy-445oyJcFI'
	
    return Token || undefined;
  }
  request(type,uri,para) {
    let root = this;
    let url = uni.getStorageSync('domain') + '/xapi/' + uri;
    let promise = new Promise(function(resolve, reject){
      uni.request({
        url: url,
        data: para,
        header: {
		  'Access-Control-Allow-Origin': '*',
          'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'accept': 'application/json',
          'Authorization': root.getToken() ? ('Bearer '+ root.getToken()) : undefined
        },
        dataType: 'json',
        method: type, 
        success: function(res){//每次请求得到的token都刷新storage
          resolve(res);
        },	
        fail: function(res) {
          reject(res);
        }
      })
    })
    return promise;
  }
  get(url,para) {
    return this.request('get',url,para);
  }
  put(url, para) {
    return this.request('put', url, para);
  }
  post(url,para) {
    return this.request('post',url,para);
  }
  delete(url,para) {
    return this.request('delete',url,para);
  }
}
export default new Http();
