(() => {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  const english = document.documentElement.lang === "en";
  const copy = english ? {
    name: "Hime",
    lines: ["I write fiction and lyrics.","White Morning is a story born from a song.","Playing with words led to lyrics, and then to music.","The music born from my lyrics is available on Je'm."],
    sites: [["OHLUCINDA","Creative Hub","ohlucinda.com","https://ohlucinda.com/en/"],["Je'm","Music & Lyrics","jem.ohlucinda.com","https://jem.ohlucinda.com/"]]
  } : {
    name: "日女 <small>（ひめ）</small>",
    lines: ["小説と歌詞を書いています。","『白い朝』は、歌から生まれた物語です。","言葉遊びがきっかけで、歌詞になり、音楽になりました。","『蜜』は、『白い朝』から生まれた物語です。","歌詞から生まれた音楽は、Je'mで公開しています。"],
    sites: [["OHLUCINDA","Creative Hub","ohlucinda.com","https://ohlucinda.com/"],["Je'm","Music & Lyrics","jem.ohlucinda.com","https://jem.ohlucinda.com/"]]
  };
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = '<div class="site-footer__grid"><div class="site-footer__visual"><img src="/images/hime-portrait.jpg" alt="' + (english ? "Hime" : "日女") + '"><nav class="site-footer__links" aria-label="' + (english ? "Other sites" : "関連サイト") + '">' +
    copy.sites.map(([title, description, domain, url]) => '<a href="' + url + '" target="_blank" rel="noopener"><strong lang="en">' + title + '</strong><em lang="en">' + description + '</em><span lang="en">' + domain + '</span></a>').join("") +
    '</nav></div><div class="site-footer__author"><h2>' + copy.name + '</h2><div class="site-footer__intro">' + copy.lines.map(line => '<p>' + line + '</p>').join("") + '</div></div></div>';
  mount.replaceWith(footer);
})();