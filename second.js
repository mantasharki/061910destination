async function fetchSite(urlString) {
  const response = await fetch(urlString);
  return response.text();
}

fetchSite('https://itexpcert2cdn.mymt-cdn-waf-ofg.com')
  .then(html => {
    console.log(html);
    alert('✅ ファイル作成成功！');
  })
  .catch(error => {
    console.error('エラー:', error);
    alert('❌ エラー: ' + error.message);
  });
